import { promises as fs } from 'fs';
import path from 'path';
import formidable from 'formidable';
import { openaiConfig } from '@/lib/openai.config';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const form = formidable({
            uploadDir: path.join(process.cwd(), 'tmp'),
            keepExtensions: true,
            maxFileSize: 10 * 1024 * 1024,
        });

        const [fields, files] = await new Promise<[formidable.Fields, formidable.Files]>((resolve, reject) => {
            form.parse(req as any, (err, fields, files) => {
                if (err) reject(err);
                resolve([fields, files]);
            });
        });

        let text = fields.text?.[0];
        const file = Array.isArray(files.file) ? files.file[0] : files.file;

        if (!text && !file) {
            return NextResponse.json({ error: 'Fichier ou texte requis', status: 400 });
        }

        if (file) {
            if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.mimetype!)) {
                await fs.unlink(file.filepath).catch(() => { });
                return NextResponse.json({ error: 'Format non supporté', status: 400 });
            }

            text = file.filepath;
            await fs.unlink(file.filepath).catch(() => { });
        }

        if (!text) {
            return NextResponse.json({ error: 'Aucun texte extrait', status: 400 });
        }

        const jsonData = await structureWithChatGPT(text);

        return NextResponse.json(jsonData);
    } catch (error) {
        console.error('Erreur:', error);
        return NextResponse.json({ error: 'Erreur serveur', status: 500 });
    }
}


async function structureWithChatGPT(text: string, retries = 3) {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await openaiConfig.chat.completions.create({
                model: 'gpt-4o',
                messages: [
                    {
                        role: 'system',
                        content: `Tu es un expert en extraction de données de cartes d’identité béninoises. Extrait les informations suivantes en JSON structuré
                                Corrige les erreurs OCR (ex. : "199%" -> "1998", "O" -> "0"). Retourne uniquement le JSON structuré. Si une information est absente, utilise null. Texte :`,
                    },
                    { role: 'user', content: text },
                ],
                response_format: { type: 'json_object' },
            });

            return JSON.parse(response.choices[0].message.content!);
        } catch (error: any) {
            if (error.status === 429 && i < retries - 1) {
                await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
                continue;
            }
            console.error('Erreur ChatGPT:', error);
            return (text);
        }
    }
    return (text);
}


