import { NextResponse } from 'next/server';
import { supabaseAdmin, isSupabaseConfigured, isMockMode } from '@/lib/supabase';
import { verifyToken } from '@/lib/auth';
import { cookies } from 'next/headers';

// In-memory storage for mock mode (resets on server restart)
const mockUserStore = new Map();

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
            // Check if we have stored user data
            const storedUserData = mockUserStore.get(user.email);
            if (storedUserData) {
                return NextResponse.json({
                    id: 'mock-user-id',
                    name: storedUserData.name || user.name || 'Demo User',
                    email: user.email || 'demo@example.com',
                    dob: storedUserData.dob || '2000-01-01',
                    university: storedUserData.university || 'Indian Institute of Technology Madras',
                    created_at: new Date().toISOString(),
                    stats: {
                        totalChecks: 12,
                        highlyOriginal: 8,
                        avgScore: 78
                    }
                }, { status: 200 });
            }
            
            return NextResponse.json({
                id: 'mock-user-id',
                name: user.name || 'Demo User',
                email: user.email || 'demo@example.com',
                dob: '2000-01-01',
                university: 'Indian Institute of Technology Madras',
                badges: ['First Idea', '80% Club', 'Curious Mind', 'Serial Innovator'],
                created_at: new Date().toISOString(),
                stats: {
                    totalChecks: 12,
                    highlyOriginal: 8,
                    avgScore: 78
                }
            }, { status: 200 });
        }

        // Fetch user from database
        const { data: dbUser, error: fetchError } = await supabaseAdmin
            .from('users')
            .select('id, name, email, dob, university, badges, created_at')
            .eq('id', user.id)
            .single();

        if (fetchError || !dbUser) {
            return NextResponse.json({ error: 'User not found in database' }, { status: 404 });
        }

        // Get user stats
        const { data: ideas } = await supabaseAdmin
            .from('ideas')
            .select('originality_score')
            .eq('user_id', user.id);

        const stats = {
            totalChecks: ideas?.length || 0,
            highlyOriginal: ideas?.filter(i => i.originality_score >= 80).length || 0,
            avgScore: ideas && ideas.length > 0
                ? Math.floor(ideas.reduce((acc, i) => acc + i.originality_score, 0) / ideas.length)
                : 0
        };

        return NextResponse.json({ ...dbUser, stats }, { status: 200 });

    } catch (error) {
        console.error('GET user info error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const token = (await cookies()).get('auth_token')?.value;
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized: login required' }, { status: 401 });
        }

        const user = verifyToken(token);
        if (!user) {
            return NextResponse.json({ error: 'Invalid or expired session' }, { status: 401 });
        }

        const { name, dob, university, badges } = await req.json();

        if (isMockMode || !isSupabaseConfigured) {
            // Store the updated user data in memory
            const existing = mockUserStore.get(user.email) || {};
            mockUserStore.set(user.email, { ...existing, name, dob, university, badges });
            return NextResponse.json({ success: true, user: { name, dob, university, badges } }, { status: 200 });
        }

        const { error: updateError } = await supabaseAdmin
            .from('users')
            .update({ name, dob, university, badges })
            .eq('id', user.id);

        if (updateError) {
            return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
        }

        return NextResponse.json({ success: true, user: { name, dob, university, badges } }, { status: 200 });
    } catch (error) {
        console.error('PATCH profile update error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
