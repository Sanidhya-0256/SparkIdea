import { createClient, SupabaseClient } from '@supabase/supabase-js';

const isUrlValid = (url: string) => {
    try {
        new URL(url);
        return true;
    } catch (_) {
        return false;
    }
};

const getSupabaseConfig = () => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

    // Check if user has actually replaced the placeholders
    const hasValues = url && url !== 'your_supabase_url';
    const isValid = isUrlValid(url);

    if (!hasValues || !isValid) {
        console.warn('Supabase URL is missing or placeholder! Running in MOCK/DEMO mode.');
        return {
            url: 'https://placeholder-demo.supabase.co',
            anonKey: 'placeholder-key',
            serviceKey: 'placeholder-key',
            isConfigured: false,
            isMock: true
        };
    }

    return { url, anonKey, serviceKey, isConfigured: true, isMock: false };
};

const config = getSupabaseConfig();

// Standard client for client-side operations (respects RLS)
export const supabase = createClient(config.url, config.anonKey);

// Admin client for server-side auth logic (bypasses RLS)
export const supabaseAdmin = createClient(config.url, config.serviceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false,
    },
});

export const isSupabaseConfigured = config.isConfigured;
export const isMockMode = config.isMock;
