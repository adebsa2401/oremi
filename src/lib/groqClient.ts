import { getExtractionPrompt } from "@/hooks/prompt";

export async function callGroqAPI(textOCR: string) {
    const prompt = getExtractionPrompt(textOCR);

    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: "llama3-8b-8192",
            messages: [
                {
                    role: "system",
                    content: "Tu es un assistant d'extraction de données OCR."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 0.3
        })
    });

    const data = await res.json();
    return data.choices[0]?.message?.content || "";
}
