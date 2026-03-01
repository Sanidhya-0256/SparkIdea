import { NextResponse } from 'next/server';
import { supabaseAdmin, isSupabaseConfigured, isMockMode } from '@/lib/supabase';
import { comparePassword, signToken } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        if (!isSupabaseConfigured && !isMockMode) {
            return NextResponse.json({
                error: 'Backend Database not configured. Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local'
            }, { status: 503 });
        }

        if (isMockMode) {
            const token = signToken({ id: 'mock-id', email, name: 'Demo User' });
            const cookieStore = await cookies();
            cookieStore.set({
                name: 'auth_token',
                value: token,
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                sameSite: 'lax',
                path: '/',
                maxAge: 60 * 60 * 24 * 7,
            });
            return NextResponse.json({ message: 'Demo Mode: Login successful', user: { id: 'mock-id', name: 'Demo User', email } }, { status: 200 });
        }

        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
        }

        // Fetch user from database
        const { data: user, error: fetchError } = await supabaseAdmin
            .from('users')
            .select('*')
            .eq('email', email)
            .single();

        if (fetchError || !user) {
            return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
        }

        // Verify password
        const isPasswordValid = await comparePassword(password, user.password_hash);

        if (!isPasswordValid) {
            return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
        }

        // Generate JWT token
        const tokenPayload = {
            id: user.id,
            email: user.email,
            name: user.name,
        };
        const token = signToken(tokenPayload);

        // Set cookie
        const cookieStore = await cookies();
        cookieStore.set({
            name: 'auth_token',
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 7 days
        });

        return NextResponse.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email } }, { status: 200 });
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
