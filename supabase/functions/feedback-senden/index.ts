import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const RATE_LIMIT_SEKUNDEN = 30
const GUELTIGE_ARTEN = ['allgemein', 'idee', 'problem', 'sonstiges']

function antwort(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  })
}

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
  if (req.method !== 'POST') {
    return antwort({ error: 'methode nicht erlaubt' }, 405)
  }

  try {
    const ip = await ipHash(req)

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const limitSchluessel = `feedback_${ip}`
    const { data: limit } = await supabase
      .from('rate_limit')
      .select('letzter_post')
      .eq('ip', limitSchluessel)
      .maybeSingle()

    if (limit) {
      const sekunden = (Date.now() - new Date(limit.letzter_post).getTime()) / 1000
      if (sekunden < RATE_LIMIT_SEKUNDEN) {
        return antwort({ error: 'bitte warte einen moment, bevor du erneut feedback sendest.' }, 429)
      }
    }

    const { art, nachricht, kontakt, website } = await req.json()

    // Unsichtbares Feld gegen einfache Bot-Einträge.
    if (typeof website === 'string' && website.trim().length > 0) {
      return antwort({ ok: true })
    }

    if (!GUELTIGE_ARTEN.includes(art)) {
      return antwort({ error: 'bitte wähle eine gültige art des feedbacks.' }, 400)
    }

    if (typeof nachricht !== 'string') {
      return antwort({ error: 'deine nachricht fehlt.' }, 400)
    }

    const nachrichtWert = nachricht.trim()
    if (nachrichtWert.length < 3) {
      return antwort({ error: 'deine nachricht ist noch zu kurz.' }, 400)
    }
    if (nachrichtWert.length > 1500) {
      return antwort({ error: 'deine nachricht ist zu lang.' }, 400)
    }

    let kontaktWert: string | null = null
    if (kontakt !== undefined && kontakt !== null) {
      if (typeof kontakt !== 'string') {
        return antwort({ error: 'die kontaktangabe ist ungültig.' }, 400)
      }
      const getrimmt = kontakt.trim()
      if (getrimmt.length > 200) {
        return antwort({ error: 'die kontaktangabe ist zu lang.' }, 400)
      }
      if (getrimmt.length > 0) kontaktWert = getrimmt
    }

    const { error } = await supabase
      .from('feedback')
      .insert({
        art,
        nachricht: nachrichtWert,
        kontakt: kontaktWert,
      })

    if (error) {
      console.error('feedback speichern fehlgeschlagen', error)
      return antwort({ error: 'dein feedback konnte gerade nicht gespeichert werden.' }, 500)
    }

    await supabase
      .from('rate_limit')
      .upsert({ ip: limitSchluessel, letzter_post: new Date().toISOString() })

    return antwort({ ok: true })
  } catch (error) {
    console.error('ungültige feedback-anfrage', error)
    return antwort({ error: 'ungültige anfrage.' }, 400)
  }
})