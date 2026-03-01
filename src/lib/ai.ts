import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY;

const isConfigured = !!apiKey && apiKey !== 'your_openai_api_key';

const openai = isConfigured ? new OpenAI({ apiKey }) : null;

export async function generateEmbedding(text: string): Promise<number[]> {
    if (!isConfigured || !openai) {
        console.warn('OpenAI API key missing or placeholder! Generating MOCK embedding.');
        // Return a mock vector of 1536 dimensions
        return Array.from({ length: 1536 }, () => Math.random());
    }

    try {
        const response = await openai.embeddings.create({
            model: "text-embedding-3-small",
            input: text,
            encoding_format: "float",
        });

        return response.data[0].embedding;
    } catch (error) {
        console.error('Error generating embedding:', error);
        // Fallback to mock in case of API error in dev
        return Array.from({ length: 1536 }, () => Math.random());
    }
}

export const isOpenAIConfigured = isConfigured;
export { openai };
