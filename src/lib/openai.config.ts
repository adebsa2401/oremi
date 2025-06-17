import OpenAI from "openai";

export const openaiConfig = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

