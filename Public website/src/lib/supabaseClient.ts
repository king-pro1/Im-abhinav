import { Achievement } from '../types';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || 'https://qabwfnaymlhkyaajbpnr.supabase.co';
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

function getHeaders(): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (SUPABASE_ANON_KEY) {
    headers['apikey'] = SUPABASE_ANON_KEY;
    headers['Authorization'] = `Bearer ${SUPABASE_ANON_KEY}`;
  }
  return headers;
}

export async function fetchSiteConfig(key: string, fallbackValue: string): Promise<string> {
  if (!SUPABASE_ANON_KEY) {
    return fallbackValue;
  }
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/site_config?key=eq.${encodeURIComponent(key)}&select=value`,
      { headers: getHeaders() }
    );
    if (!res.ok) return fallbackValue;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length > 0 && rows[0]?.value) {
      return String(rows[0].value);
    }
    return fallbackValue;
  } catch {
    return fallbackValue;
  }
}

export async function fetchCertificates(fallback: Achievement[]): Promise<Achievement[]> {
  if (!SUPABASE_ANON_KEY) {
    return fallback;
  }
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/certificates?select=*`, {
      headers: getHeaders(),
    });
    if (!res.ok) return fallback;
    const rows = await res.json();
    if (Array.isArray(rows) && rows.length > 0) {
      return rows.map((row: any, idx: number) => ({
        id: String(row.id || `cert-${idx}`),
        title: String(row.title || ''),
        subtitle: String(row.subtitle || 'Verified Credential'),
        date: String(row.date || '2026'),
        issuer: String(row.issuer || 'Verified Issuer'),
        details: Array.isArray(row.details) ? row.details : [String(row.description || '')].filter(Boolean),
        ownerProvided: true,
        category: (row.category as Achievement['category']) || 'Certificate',
        imageUrl: row.image_url || row.imageUrl || undefined,
        verificationUrl: row.verification_url || row.verificationUrl || undefined,
        description: row.description || undefined,
      }));
    }
    return fallback;
  } catch {
    return fallback;
  }
}
