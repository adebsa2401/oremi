// /* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { NextRequest, NextResponse } from 'next/server';
// import formidable from 'formidable';
// import path from 'path';
// import fs from 'fs/promises';
// import vision from '@google-cloud/vision';
// import { fromPath } from 'pdf2pic';
// import { getExtractionPrompt } from '@/hooks/prompt';

// // Configuration du client Google Vision
// const client = new vision.ImageAnnotatorClient();

// const GROQ_API_KEY = process.env.GROQ_API_KEY;

// const SUPPORTED_MIMETYPES = ['image/jpeg', 'image/png', 'application/pdf'];

// // Interface pour la réponse de l'API
// interface ApiResponse {
//     success: boolean;
//     data?: { ocrText: string; structuredData: any };
//     error?: string;
// }

// const parseForm = async (req: NextRequest): Promise<{ filePath: string; mimeType: string }> => {
//     const uploadDir = path.join(process.cwd(), 'uploads');
//     await fs.mkdir(uploadDir, { recursive: true });

//     const form = formidable({
//         uploadDir,
//         keepExtensions: true,
//         maxFiles: 1,
//         maxFileSize: 10 * 1024 * 1024,
//     });

//     return new Promise((resolve, reject) => {
//         form.parse(req as any, (err, _fields, files) => {
//             if (err) return reject(err);
//             const file = Array.isArray(files.file) ? files.file[0] : files.file;
//             if (!file || !file.filepath || !file.mimetype) {
//                 return reject(new Error('Aucun fichier téléversé ou fichier invalide'));
//             }
//             if (!SUPPORTED_MIMETYPES.includes(file.mimetype)) {
//                 fs.unlink(file.filepath).catch(() => { });
//                 return reject(new Error('Format de fichier non supporté. Utilisez JPEG ou PNG.'));
//             }
//             resolve({ filePath: file.filepath, mimeType: file.mimetype });
//         });
//     });
// };

// const runGoogleVisionOCR = async (filePath: string, mimeType: string): Promise<string> => {
//     try {
//         let imagePath = filePath;
//         if (mimeType === 'application/pdf') {
//             const outputDir = path.join(process.cwd(), 'uploads', 'converted');
//             await fs.mkdir(outputDir, { recursive: true });

//             const convert = fromPath(filePath, {
//                 density: 300,
//                 format: 'png',
//                 outputDir,
//                 outputName: 'converted',
//             });

//             const result = await convert.bulk(-1); // Convertir toutes les pages
//             imagePath = result[0].path; // Prendre la première page
//         }

//         const [result] = await client.textDetection(imagePath);
//         const ocrText = result.fullTextAnnotation?.text ?? '';
//         if (!ocrText || ocrText.trim().length < 10) {
//             throw new Error('Texte OCR trop court ou introuvable');
//         }

//         // Nettoyer les fichiers convertis (pour les PDF)
//         if (mimeType === 'application/pdf') {
//             await fs.unlink(imagePath).catch(() => { });
//         }

//         return ocrText;
//     } catch (err) {
//         throw new Error('Erreur lors de l’exécution de l’OCR avec Google Vision');
//     }
// };

// // Fonction pour extraire les données avec Groq
// const runGroqExtraction = async (text: string): Promise<any> => {
//     try {
//         const prompt = getExtractionPrompt(text);
//         const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
//             method: 'POST',
//             headers: {
//                 Authorization: `Bearer ${GROQ_API_KEY}`,
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify({
//                 model: 'mixtral-8x7b-32768',
//                 messages: [
//                     {
//                         role: 'system',
//                         content:
//                             'Tu es un expert en extraction de données de cartes d’identité béninoises. Extrait les informations suivantes en JSON structuré. Corrige les erreurs OCR. Si une info est manquante, mets null.',
//                     },
//                     { role: 'user', content: prompt },
//                 ],
//                 temperature: 0.2,
//             }),
//         });

//         if (!response.ok) {
//             const errorText = await response.text();
//             throw new Error(`Erreur API Groq : ${errorText}`);
//         }

//         const data = await response.json();
//         const content = data.choices?.[0]?.message?.content;
//         if (!content) {
//             throw new Error('Aucune réponse valide de Groq');
//         }
//         return JSON.parse(content);
//     } catch (err) {
//         throw new Error('Erreur lors de l’extraction des données avec Groq');
//     }
// };


// export async function POST(req: NextRequest): Promise<NextResponse> {
//     try {
//         if (!GROQ_API_KEY) {
//             return NextResponse.json(
//                 { success: false, error: 'Clé API Groq manquante' },
//                 { status: 500 }
//             );
//         }

//         const { filePath, mimeType } = await parseForm(req);

//         // Exécuter l'OCR
//         const ocrText = await runGoogleVisionOCR(filePath, mimeType);

//         // Extraire les données avec Groq
//         const structuredData = await runGroqExtraction(ocrText);

//         // Nettoyage du fichier temporaire
//         await fs.unlink(filePath).catch((err) => {
//             console.error('[CLEANUP ERROR]', err);
//         });

//         // Réponse réussie
//         return NextResponse.json({
//             success: true,
//             data: { ocrText, structuredData },
//         });
//     } catch (err: any) {
//         console.error('[EXTRACT API ERROR]', err);
//         return NextResponse.json(
//             { success: false, error: err.message || 'Erreur serveur' },
//             { status: 500 }
//         );
//     }
// }

// // npm install @google-cloud/vision formidable  npm install pdf2pic