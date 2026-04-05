import { NextResponse } from 'next/server';
import { openai, isOpenAIConfigured } from '@/lib/ai';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { title, description, domain, teamSize, timeLimit, techStack } = body;

        if (!title || !description) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        if (!isOpenAIConfigured || !openai) {
            // Mock response if OpenAI is not set up
            return NextResponse.json(generateMockResponse(title, description));
        }

        const prompt = `You are a veteran hackathon judge. Analyze the following hackathon idea and output a structured JSON response.

IDEA:
Title: ${title}
Description: ${description}
Domain: ${domain || 'General'}
Team Size: ${teamSize || 'Unknown'}
Time Limit: ${timeLimit || 'Unknown'}
Tech Stack: ${techStack || 'Unknown'}

Return ONLY a valid JSON object matching this structure:
{
  "overallScore": <number 0-100>,
  "rank": "<S | A | B | C | D>",
  "rankTitle": "<A fun retro video game style rank title, e.g. 'LEGENDARY QUEST'>",
  "summary": "<A very short 1-2 sentence summary of your verdict>",
  "scores": {
    "originality": <number 0-100>,
    "feasibility": <number 0-100>,
    "marketPotential": <number 0-100>,
    "techComplexity": <number 0-100>,
    "wowFactor": <number 0-100>
  },
  "strengths": ["<strength 1>", "<strength 2>"],
  "weaknesses": ["<weakness 1>", "<weakness 2>"],
  "suggestions": ["<suggestion 1>", "<suggestion 2>"],
  "verdict": "<A short retro game style final verdict line>"
}`;

        const response = await openai.chat.completions.create({
            model: "gpt-4-turbo", // gpt-5.2 proxy
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" },
            temperature: 0.7,
        });

        const content = response.choices[0].message.content;
        const data = JSON.parse(content || "{}");

        return NextResponse.json(data);

    } catch (error) {
        console.error('Analyze idea error:', error);
        return NextResponse.json({ error: 'Analysis failed. System malfunction.' }, { status: 500 });
    }
}

function generateMockResponse(title: string, description: string) {
    const score = Math.floor(Math.random() * 40) + 60; // 60-100
    let rank = 'C';
    let rankTitle = 'NOVICE RUNNER';
    if (score > 90) { rank = 'S'; rankTitle = 'LEGENDARY QUEST'; }
    else if (score > 80) { rank = 'A'; rankTitle = 'EPIC ADVENTURE'; }
    else if (score > 70) { rank = 'B'; rankTitle = 'SOLID CAMPAIGN'; }

    return {
        overallScore: score,
        rank,
        rankTitle,
        summary: `The idea "${title}" shows decent potential but needs power-ups.`,
        scores: {
            originality: Math.floor(Math.random() * 30) + 70,
            feasibility: Math.floor(Math.random() * 30) + 70,
            marketPotential: Math.floor(Math.random() * 30) + 70,
            techComplexity: Math.floor(Math.random() * 30) + 70,
            wowFactor: Math.floor(Math.random() * 30) + 70
        },
        strengths: ["Strong base concept", "Clear target audience"],
        weaknesses: ["Scope might be too large for 24h", "Tech stack risks"],
        suggestions: ["Focus on core loop first", "Drop extraneous features"],
        verdict: "GLITCH DETECTED: NEED MORE POLISH"
    };
}
