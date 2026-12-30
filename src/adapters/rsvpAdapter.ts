export interface RsvpSubmission {
  weddingSlug: string;
  name: string;
  attending: boolean;
  guestCount: number;
  message: string;
  language: 'en' | 'hi';
  submittedAt: string;
}

export interface RsvpResult {
  ok: boolean;
  demo: boolean;
  error?: string;
}

export interface RsvpAdapter {
  submit(payload: RsvpSubmission): Promise<RsvpResult>;
}

/**
 * Default prototype adapter — does not persist data and explicitly flags `demo: true`
 * so the UI displays an honest notice ("Demo only: your response was not saved.").
 */
class DemoRsvpAdapter implements RsvpAdapter {
  async submit(_payload: RsvpSubmission): Promise<RsvpResult> {
    await new Promise((resolve) => setTimeout(resolve, 420));
    return { ok: true, demo: true };
  }
}

/**
 * Ready-to-wire Supabase REST adapter (no extra SDK dependency needed).
 * Enable by setting `rsvp.mode = 'supabase'` in the wedding config and providing:
 *   VITE_SUPABASE_URL=https://<project>.supabase.co
 *   VITE_SUPABASE_ANON_KEY=<anon-key>
 *
 * Suggested table SQL:
 *   create table wedding_rsvps (
 *     id uuid primary key default gen_random_uuid(),
 *     wedding_slug text not null,
 *     name text not null,
 *     attending boolean not null,
 *     guest_count integer not null default 1,
 *     message text,
 *     language text not null default 'en',
 *     created_at timestamptz not null default now()
 *   );
 */
class SupabaseRsvpAdapter implements RsvpAdapter {
  private readonly url: string;
  private readonly anonKey: string;
  private readonly table: string;

  constructor(url: string, anonKey: string, table: string) {
    this.url = url.replace(/\/+$/, '');
    this.anonKey = anonKey;
    this.table = table;
  }

  async submit(payload: RsvpSubmission): Promise<RsvpResult> {
    const response = await fetch(`${this.url}/rest/v1/${encodeURIComponent(this.table)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: this.anonKey,
        Authorization: `Bearer ${this.anonKey}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        wedding_slug: payload.weddingSlug,
        name: payload.name,
        attending: payload.attending,
        guest_count: payload.guestCount,
        message: payload.message || null,
        language: payload.language,
      }),
    });

    if (!response.ok) {
      return { ok: false, demo: false, error: `HTTP ${response.status}` };
    }
    return { ok: true, demo: false };
  }
}

export function createRsvpAdapter(
  mode: 'demo' | 'supabase',
  options?: { urlEnvKey?: string; anonKeyEnvKey?: string; tableName?: string }
): RsvpAdapter {
  if (mode === 'supabase') {
    const env = import.meta.env as Record<string, string | undefined>;
    const url = env[options?.urlEnvKey ?? 'VITE_SUPABASE_URL'];
    const anonKey = env[options?.anonKeyEnvKey ?? 'VITE_SUPABASE_ANON_KEY'];
    const table = options?.tableName ?? 'wedding_rsvps';
    if (url && anonKey) {
      return new SupabaseRsvpAdapter(url, anonKey, table);
    }
  }
  return new DemoRsvpAdapter();
}
