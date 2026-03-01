import { NextResponse } from 'next/server';
import { supabaseAdmin, isSupabaseConfigured, isMockMode } from '@/lib/supabase';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const token = (await cookies()).get('auth_token')?.value;
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized: login required' }, { status: 401 });
        }

        const user = verifyToken(token);
        if (!user) {
            return NextResponse.json({ error: 'Invalid or expired session' }, { status: 401 });
        }

        if (isMockMode || !isSupabaseConfigured) {
            return NextResponse.json([
                { id: '1', title: 'Smart Waste Tracker', domain: 'IoT', originality_score: 92, created_at: new Date().toISOString() },
                { id: '2', title: 'Blockchain Voting Bot', domain: 'Web3', originality_score: 45, created_at: new Date().toISOString() }
            ], { status: 200 });
        }

        const { data: ideas, error: fetchError } = await supabaseAdmin
            .from('ideas')
            .select('id, title, domain, originality_score, created_at')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });

        if (fetchError) {
            console.error('Fetch ideas error:', fetchError);
            return NextResponse.json({ error: 'Failed to fetch your ideas' }, { status: 500 });
        }

        return NextResponse.json(ideas || [], { status: 200 });

    } catch (error) {
        console.error('GET user ideas error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
