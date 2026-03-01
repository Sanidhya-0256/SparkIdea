import { NextResponse } from 'next/server';
import { supabaseAdmin, isSupabaseConfigured, isMockMode } from '@/lib/supabase';
import { hashPassword } from '@/lib/auth';

export async function POST(request: Request) {
    try {
        const { name, email, password } = await request.json();

        if (!isSupabaseConfigured && !isMockMode) {
            return NextResponse.json({
                error: 'Backend Database not configured. Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local'
            }, { status: 503 });
        }

        if (isMockMode) {
            return NextResponse.json({
                message: 'Demo Mode: User created successfully (Simulated)',
                user: { id: 'mock-id', email, name }
            }, { status: 201 });
        }

        if (!name || !email || !password) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Check if user already exists
        const { data: existingUser } = await supabaseAdmin
            .from('users')
            .select('id')
            .eq('email', email)
            .single();

        if (existingUser) {
            return NextResponse.json({ error: 'User already exists' }, { status: 400 });
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Insert user into database
        const { data: newUser, error: insertError } = await supabaseAdmin
            .from('users')
            .insert([
                { name, email, password_hash: hashedPassword }
            ])
            .select()
            .single();

        if (insertError) {
            console.error('Insert error:', insertError);
            return NextResponse.json({ error: 'Failed to create user' }, { status: 500 });
        }

        return NextResponse.json({ message: 'User created successfully', user: { id: newUser.id, email: newUser.email, name: newUser.name } }, { status: 201 });
    } catch (error) {
        console.error('Signup error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
