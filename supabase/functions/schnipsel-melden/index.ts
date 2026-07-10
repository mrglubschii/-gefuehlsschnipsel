import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const RATE_LIMIT_SEKUNDEN = 10
const GUELTIGE_GRUENDE = ['verletzend', 'hass', 'spam', 'sonstiges']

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
      .eq('ip', `melden_${ip}`)
      .maybeSingle()

    if (limit) {
      const sekunden = (Date.now() - new Date(limit.letzter_post).getTime()) / 1000
      if (sekunden < RATE_LIMIT_SEKUNDEN) {
        return new Response(
          JSON.stringify({ error: 'bitte warte einen moment.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
    }

    const { schnipsel_id, grund, details } = await req.json()

    const id = Number(schnipsel_id)
    if (!Number.isInteger(id) || id < 1) {
      return new Response(
        JSON.stringify({ error: 'ungültige id' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (!GUELTIGE_GRUENDE.includes(grund)) {
      return new Response(
        JSON.stringify({ error: 'ungültiger grund' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    let detailsWert: string | null = null
    if (details !== undefined && details !== null && typeof details === 'string') {
      const getrimmt = details.trim()
      if (getrimmt.length > 300) {
        return new Response(
          JSON.stringify({ error: 'details zu lang' }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        )
      }
      if (getrimmt.length > 0) {
        detailsWert = getrimmt
      }
    }

    const { error } = await supabase
      .from('meldungen')
      .insert({ schnipsel_id: id, grund, details: detailsWert })

    if (error) {
      return new Response(
        JSON.stringify({ error: 'melden fehlgeschlagen' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    await supabase
      .from('rate_limit')
      .upsert({ ip: `melden_${ip}`, letzter_post: new Date().toISOString() })

    return new Response(
      JSON.stringify({ ok: true }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  } catch {
    return new Response(
      JSON.stringify({ error: 'ungültige anfrage' }),
      { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )
  }
})