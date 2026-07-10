import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const BLACKLIST = [
  'fick', 'scheiß', 'arschloch', 'hurensohn', 'wichser', 'nutte',
  'nigger', 'jude', 'nazi', 'heil hitler', 'vergewaltigung',
  'selbstmord', 'suizid', 'erhängen', 'aufschlitzen',
  'fuck', 'shit', 'bitch', 'nigga', 'rape', 'kill yourself',
]

function enthaeltBlacklistedWort(text: string): boolean {
  const lower = text.toLowerCase()
  return BLACKLIST.some(wort => lower.includes(wort))
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const RATE_LIMIT_SEKUNDEN = 30

async function ipHash(req: Request): Promise<string> {
  const roheIp =
    req.headers.get('cf-connecting-ip') ??
    req.headers.get('x-forwarded-for')?.split(',').pop()?.trim() ??
    'unbekannt'

  const salt = Deno.env.get('IP_SALT') ?? ''
  const daten = new TextEncoder().encode(salt + roheIp)
  const hashBuffer = await crypto.subtle.digest('SHA-256', daten)
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const ip = await ipHash(req)

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { data: limit } = await supabase
      .from('rate_limit')
      .select('letzter_post')
      .eq('ip', ip)
      .maybeSingle()

    if (limit) {
      const sekunden = (Date.now() - new Date(limit.letzter_post).getTime()) / 1000
      if (sekunden < RATE_LIMIT_SEKUNDEN) {
        return new Response(
          JSON.stringify({ error: 'bitte warte einen moment bevor du erneut schreibst.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
    }

    const { text, stimmung } = await req.json()

    if (!text || typeof text !== 'string') {
      return new Response(
        JSON.stringify({ error: 'text fehlt' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    const getrimmt = text.trim()

    if (getrimmt.length < 3) {
      return new Response(
        JSON.stringify({ error: 'text zu kurz' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (getrimmt.length > 1000) {
      return new Response(
        JSON.stringify({ error: 'text zu lang' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (enthaeltBlacklistedWort(getrimmt)) {
      return new Response(
        JSON.stringify({ error: 'inhalt nicht erlaubt' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    let stimmungWert: number | null = null
    if (stimmung !== undefined && stimmung !== null) {
      const s = Number(stimmung)
      if (Number.isInteger(s) && s >= 1 && s <= 5) {
        stimmungWert = s
      }
    }

    const { data, error } = await supabase
      .from('schnipsel')
      .insert({ text: getrimmt, stimmung: stimmungWert })
      .select()
      .single()

    if (error) {
      return new Response(
        JSON.stringify({ error: 'speichern fehlgeschlagen' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    await supabase
      .from('rate_limit')
      .upsert({ ip, letzter_post: new Date().toISOString() })

    return new Response(
      JSON.stringify({ data }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch {
    return new Response(
      JSON.stringify({ error: 'ungültige anfrage' }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})