import { NextResponse } from 'next/server';
import { supabaseAdmin, isSupabaseConfigured, isMockMode } from '@/lib/supabase';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';
import { generateEmbedding } from '@/lib/ai';
import { mockIdeasStore } from '@/lib/mockStore';

export async function POST(request: Request) {
    try {
        const token = (await cookies()).get('auth_token')?.value;
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized: login required' }, { status: 401 });
        }

        const user = verifyToken(token);
        if (!user) {
            return NextResponse.json({ error: 'Invalid or expired session' }, { status: 401 });
        }

        const { title, description, domain } = await request.json();

        if (!title || !description || !domain) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // 1. Generate Embedding
        const embedding = await generateEmbedding(`${title}\n${description}`);

        if (isMockMode || !isSupabaseConfigured) {
            const similarity = Math.random() * 0.4; // 0 to 40%
            const originalityScore = Math.floor((1 - similarity) * 100);
            
            const idea = {
                id: Math.random().toString(36).substr(2, 9),
                title,
                description,
                domain,
                originality_score: originalityScore,
                created_at: new Date().toISOString()
            };

            const existingIdeas = mockIdeasStore.get(user.email) || [];
            mockIdeasStore.set(user.email, [idea, ...existingIdeas]);

            return NextResponse.json({
                originality_score: originalityScore,
                similarity_percentage: (similarity * 100).toFixed(2),
                verdict: getVerdict(originalityScore),
                similar_ideas: [
                    { title: "Example Idea 1 (Mock)", similarity: (similarity * 100).toFixed(2), description: "Similar mock description." },
                    { title: "Example Idea 2 (Mock)", similarity: (similarity * 0.8 * 100).toFixed(2), description: "Another mock description." }
                ].slice(0, similarity > 0.1 ? 2 : 0)
            }, { status: 200 });
        }

        if (!isSupabaseConfigured) {
            return NextResponse.json({ error: 'Database not configured' }, { status: 503 });
        }

        // 2. Search for similar ideas
        // match_ideas is an RPC call we'll use if we have pgvector
        const { data: matches, error: rpcError } = await supabaseAdmin.rpc('match_ideas', {
            query_embedding: embedding,
            match_threshold: 0.3, // 30% similarity threshold
            match_count: 5
        });

        if (rpcError) {
            console.error('RPC search error:', rpcError);
        }

        const maxSimilarity = matches && matches.length > 0 ? matches[0].similarity : 0;
        const originalityScore = Math.floor((1 - maxSimilarity) * 100);

        // 3. Store Idea
        const { error: insertError } = await supabaseAdmin
            .from('ideas')
            .insert({
                user_id: user.id,
                title,
                description,
                domain,
                originality_score: originalityScore,
                embedding // Store vector
            });

        if (insertError) {
            console.error('Insert idea error:', insertError);
            // Non-blocking but good to know
        }

        return NextResponse.json({
            originality_score: originalityScore,
            similarity_percentage: (maxSimilarity * 100).toFixed(2),
            verdict: getVerdict(originalityScore),
            similar_ideas: matches || []
        }, { status: 200 });

    } catch (error) {
        console.error('Check idea error:', error);
        return NextResponse.json({ error: 'Analysis failed. Please try again later.' }, { status: 500 });
    }
}

function getVerdict(score: number): string {
    if (score >= 80) return "Highly Original";
    if (score >= 50) return "Moderately Original";
    if (score >= 30) return "Needs Improvement";
    return "Already Exists";
}
