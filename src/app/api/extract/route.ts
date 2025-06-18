/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from 'next/server';
import formidable from 'formidable';
import fs from 'fs/promises';
import path from 'path';
import { createWorker } from 'tesseract.js';
import axios from 'axios';
import { getExtractionPrompt } from '@/hooks/prompt';

export const config = {
    api: {
        bodyParser: false,
    },
};

const SUPPORTED_MIMETYPES = ['image/jpeg', 'image/png'];

const parseForm = async (req: NextRequest): Promise<{ filePath: string; mimeType: string }> => {
    const uploadDir = path.join(process.cwd(), 'Uploads');
    await fs.mkdir(uploadDir, { recursive: true });

    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file || !file.size) {
        throw new Error('Aucun fichier téléversé ou fichier invalide');
    }

    if (!SUPPORTED_MIMETYPES.includes(file.type)) {
        throw new Error('Format de fichier non supporté. Utilisez JPEG ou PNG.');
    }

    const filePath = path.join(uploadDir, `${Date.now()}-${file.name}`);
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(filePath, buffer);

    return { filePath, mimeType: file.type };
};

const runTesseractOCR = async (filePath: string): Promise<string> => {
    try {
        console.log('Initializing Tesseract worker for eng+fra');
        const worker = await createWorker({
            langPath: 'https://tessdata.projectnaptha.com/4.0.0',
            logger: (m) => console.log('Tesseract:', m),
        });

        console.log('Loading languages eng+fra');
        await worker.load();
        await worker.loadLanguage('eng+fra');
        await worker.initialize('eng+fra');

        console.log('Recognizing text from:', filePath);
        const {
            data: { text },
        } = await worker.recognize(filePath);

        console.log('OCR text extracted:', text.substring(0, 100) + '...');
        await worker.terminate();

        if (!text || text.trim().length < 10) {
            throw new Error('Texte OCR trop court ou introuvable');
        }

        return text;
    } catch (err: any) {
        console.error('Tesseract error details:', err);
        throw new Error(`Erreur lors de l’exécution de l’OCR: ${err.message || err}`);
    }
};

// Fonction pour extraire les données avec Groq IA
const runGroqExtraction = async (text: string): Promise<any> => {
    try {
        console.log('Sending text to Groq API:', text.substring(0, 100) + '...');
        const prompt = getExtractionPrompt(text);

        const response = await axios.post(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                messages: [
                    {
                        role: 'system',
                        content: 'Tu es un expert en extraction de données de cartes d’identité béninoises. Extrait les informations suivantes en JSON structuré. Corrige les erreurs OCR. Si une info est manquante, mets null.',
                    },
                    {
                        role: 'user',
                        content: prompt,
                    },
                ],
                model: 'llama-3.3-70b-versatile',
                temperature: 0.2,
            },
            {
                headers: {
                    Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
                    'Content-Type': 'application/json',
                },
            }
        );

        const content = response.data.choices?.[0]?.message?.content;
        if (!content) {
            throw new Error('Aucune réponse valide de Groq');
        }

        console.log('Groq response:', content.substring(0, 100) + '...');

        return JSON.parse(content);
    } catch (err) {
        console.error('Groq error details:', err);
        throw new Error('Erreur lors de l’extraction des données avec Groq');
    }
};

export async function POST(req: NextRequest): Promise<NextResponse> {
    try {
        console.log('Entering POST handler');

        if (!process.env.GROQ_API_KEY) {
            return NextResponse.json(
                { success: false, error: 'Clé API Groq manquante' },
                { status: 500 }
            );
        }

        console.log('Parsing form data');
        const { filePath, mimeType } = await parseForm(req);
        console.log('Form parsed:', { filePath, mimeType });

        console.log('Running Tesseract OCR');
        const text = await runTesseractOCR(filePath);
        console.log('OCR completed');

        console.log('Running Groq extraction');
        const structuredData = await runGroqExtraction(text);
        console.log('Extraction completed');

        console.log('Cleaning up file:', filePath);
        await fs.unlink(filePath).catch((err) => {
            console.error('[CLEANUP ERROR]', err);
        });

        await fs.unlink(filePath).catch((err) => {
            console.error('[CLEANUP ERROR]', err);
        });

        return NextResponse.json({ success: true, data: structuredData });
    } catch (err: any) {
        console.error('[ERROR]', err);
        return NextResponse.json(
            { success: false, error: err.message || 'Erreur lors du traitement du fichier' },
            { status: 500 }
        );
    }
}