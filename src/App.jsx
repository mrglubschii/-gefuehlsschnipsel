import { useState, useEffect, useRef } from 'react'
import { createClient } from '@supabase/supabase-js'
import { enthaeltBlacklistedWort } from './blacklist'
import IntroOverlay from './IntroOverlay'
import './App.css'
import HilfeLeiste from './HilfeLeiste'
import UeberSeite from './UeberSeite'
import FeedbackSeite from './FeedbackSeite'
import ProjektNavigation from './ProjektNavigation'
import RegelnSeite from './RegelnSeite'
import DatenschutzSeite from './DatenschutzSeite'
import ImpressumSeite from './ImpressumSeite'

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_KEY
)

const KERZE_PREFIX = 'gs_kerze_'
const MELDUNG_PREFIX = 'gs_meldung_'
const SEITEN_GROESSE = 30

const STIMMUNGEN = [
  { wert: 1, label: 'leicht' },
  { wert: 2, label: 'okay' },
  { wert: 3, label: 'gemischt' },
  { wert: 4, label: 'schwer' },
  { wert: 5, label: 'sehr schwer' },
]

const MELDE_GRUENDE = [
  { wert: 'verletzend', label: 'verletzend' },
  { wert: 'hass', label: 'hass' },
  { wert: 'spam', label: 'spam' },
  { wert: 'sonstiges', label: 'sonstiges' },
]

function schnipselStil(id) {
  let hash = 0
  const str = String(id)
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0
  }
  const abs = Math.abs(hash)
  const rotation = ((abs % 40) - 20) / 10
  return {
    '--rotation': `${rotation}deg`,
    '--versatz': `${((abs >> 3) % 16) - 8}px`,
  }
}

function zeitstempel(isoString) {
  const datum = new Date(isoString)
  const jetzt = new Date()
  const diffMin = (jetzt - datum) / (1000 * 60)
  const diffTage = (jetzt - datum) / (1000 * 60 * 60 * 24)
  const istHeute = datum.toDateString() === jetzt.toDateString()
  const gestern = new Date(jetzt)
  gestern.setDate(gestern.getDate() - 1)
  const istGestern = datum.toDateString() === gestern.toDateString()
  if (diffMin < 45) return 'kürzlich'
  if (istHeute) {
    const h = datum.getHours()
    if (h < 6) return 'heute nacht'
    if (h < 12) return 'heute morgen'
    if (h < 18) return 'heute nachmittag'
    return 'heute abend'
  }
  if (istGestern) return 'gestern'
  if (diffTage < 4) return 'vor ein paar tagen'
  if (diffTage < 14) return 'vor einer weile'
  if (diffTage < 60) return 'schon eine weile her'
  return 'vor längerer zeit'
}

function glowKlasse(kerzen) {
  if (kerzen >= 10) return ' schnipsel--glow-3'
  if (kerzen >= 4) return ' schnipsel--glow-2'
  if (kerzen >= 1) return ' schnipsel--glow-1'
  return ''
}

function KerzeIcon({ an }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="9" y="10" width="6" height="11" rx="1" />
      <line x1="12" y1="10" x2="12" y2="6" />
      {an && (
        <path
          d="M12 1c1.5 1.8 2.5 3.2 2.5 4.5a2.5 2.5 0 0 1-5 0C9.5 4.2 10.5 2.8 12 1z"
          fill="currentColor"
          stroke="none"
        />
      )}
    </svg>
  )
}

function TeilenIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.6" y1="10.5" x2="15.4" y2="6.5" />
      <line x1="8.6" y1="13.5" x2="15.4" y2="17.5" />
    </svg>
  )
}

function StimmungGesicht({ wert, groesse = 22 }) {
  const muender = {
    1: <path d="M8 14.5c1.2 1.6 2.6 2.4 4 2.4s2.8-.8 4-2.4" fill="none" />,
    2: <path d="M8.5 15c1 1 2.2 1.5 3.5 1.5s2.5-.5 3.5-1.5" fill="none" />,
    3: <line x1="8.5" y1="15.5" x2="15.5" y2="15.5" />,
    4: <path d="M8.5 16.5c1-1 2.2-1.5 3.5-1.5s2.5.5 3.5 1.5" fill="none" />,
    5: <path d="M8 17c1.2-1.6 2.6-2.4 4-2.4s2.8.8 4 2.4" fill="none" />,
  }
  return (
    <svg
      viewBox="0 0 24 24"
      width={groesse}
      height={groesse}
      className={`gesicht gesicht--${wert}`}
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      fill="none"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="8.8" cy="9.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="15.2" cy="9.5" r="0.6" fill="currentColor" stroke="none" />
      {muender[wert]}
    </svg>
  )
}

export default function App() {
  const [schnipsel, setSchnipsel] = useState([])
  const [einzelner, setEinzelner] = useState(null)
  const [einzelnerFehlt, setEinzelnerFehlt] = useState(false)
  const [gesamt, setGesamt] = useState(0)
  const [laedt, setLaedt] = useState(true)
  const [laedtMehr, setLaedtMehr] = useState(false)
  const [text, setText] = useState('')
  const [stimmung, setStimmung] = useState(null)
  const [filter, setFilter] = useState(null)
  const [gesendet, setGesendet] = useState(false)
  const [fehler, setFehler] = useState('')
  const [angezuendet, setAngezuendet] = useState({})
  const [gemeldet, setGemeldet] = useState({})
  const [geteilt, setGeteilt] = useState(null)
  const [meldeDialog, setMeldeDialog] = useState(null)
  const [meldeGrund, setMeldeGrund] = useState(null)
  const [meldeDetails, setMeldeDetails] = useState('')
  const [hervorgehoben, setHervorgehoben] = useState(null)
  const artikelRefs = useRef({})

  const params = new URLSearchParams(window.location.search)
  const geteilteId = Number(params.get('s'))
  const istEinzelansicht = Number.isInteger(geteilteId) && geteilteId > 0
  const istUeberSeite = params.get('seite') === 'ueber'
  const istFeedbackSeite = params.get('seite') === 'feedback'
  const istRegelnSeite = params.get('seite') === 'regeln'
  const istDatenschutzSeite = params.get('seite') === 'datenschutz'
  const istImpressumSeite = params.get('seite') === 'impressum'
  const istStatischeSeite = istUeberSeite || istRegelnSeite || istDatenschutzSeite || istImpressumSeite || istFeedbackSeite
  

  function lokaleZustaendeAktualisieren(daten) {
    const lokalKerzen = {}
    const lokalMeldungen = {}
    daten.forEach(s => {
      if (localStorage.getItem(`${KERZE_PREFIX}${s.id}`) === 'true') {
        lokalKerzen[s.id] = true
      }
      if (localStorage.getItem(`${MELDUNG_PREFIX}${s.id}`) === 'true') {
        lokalMeldungen[s.id] = true
      }
    })
    setAngezuendet(prev => ({ ...prev, ...lokalKerzen }))
    setGemeldet(prev => ({ ...prev, ...lokalMeldungen }))
  }

  async function ladenEinzeln() {
    const { data } = await supabase
      .from('schnipsel')
      .select('*')
      .eq('id', geteilteId)
      .single()

    if (data) {
      setEinzelner(data)
      lokaleZustaendeAktualisieren([data])
    } else {
      setEinzelnerFehlt(true)
    }
    setLaedt(false)
  }

  async function laden() {
    const { data, count, error } = await supabase
      .from('schnipsel')
      .select('*', { count: 'exact' })
      .order('erstellt_am', { ascending: false })
      .range(0, SEITEN_GROESSE - 1)

    if (error) {
      console.error('LADEN FEHLER:', error)
    } else {
      console.log('LADEN OK, anzahl:', data?.length, 'count:', count)
    }

    if (data) {
      setSchnipsel(data)
      lokaleZustaendeAktualisieren(data)
    }
    if (count !== null) setGesamt(count)
    setLaedt(false)
  }

  async function mehrLaden() {
    if (laedtMehr) return
    setLaedtMehr(true)

    const von = schnipsel.length
    const bis = von + SEITEN_GROESSE - 1

    const { data } = await supabase
      .from('schnipsel')
      .select('*')
      .order('erstellt_am', { ascending: false })
      .range(von, bis)

    if (data && data.length > 0) {
      setSchnipsel(prev => {
        const vorhandeneIds = new Set(prev.map(s => s.id))
        const neue = data.filter(s => !vorhandeneIds.has(s.id))
        return [...prev, ...neue]
      })
      lokaleZustaendeAktualisieren(data)
    }
    setLaedtMehr(false)
  }

  async function absenden() {
    if (!text.trim()) return

    if (enthaeltBlacklistedWort(text)) {
      setFehler('das lässt sich hier nicht hinterlassen.')
      setTimeout(() => setFehler(''), 2500)
      return
    }

    const antwort = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/schnipsel-erstellen`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_KEY}`,
        },
        body: JSON.stringify({ text, stimmung }),
      }
    )

    if (!antwort.ok) {
      const daten = await antwort.json()
      if (antwort.status === 429) {
        setFehler('bitte warte einen moment bevor du erneut schreibst.')
      } else {
        setFehler(daten.error || 'etwas ist schiefgelaufen.')
      }
      setTimeout(() => setFehler(''), 3000)
      return
    }

    setText('')
    setStimmung(null)
    setGesendet(true)
    setTimeout(() => setGesendet(false), 2500)
  }

  async function kerzeAnzuenden(s) {
    if (angezuendet[s.id]) return

    const neuerWert = (s.kerzen || 0) + 1

    localStorage.setItem(`${KERZE_PREFIX}${s.id}`, 'true')
    setAngezuendet(prev => ({ ...prev, [s.id]: true }))
    setSchnipsel(prev =>
      prev.map(item =>
        item.id === s.id ? { ...item, kerzen: neuerWert } : item
      )
    )
    if (einzelner && einzelner.id === s.id) {
      setEinzelner(prev => ({ ...prev, kerzen: neuerWert }))
    }

    await supabase
      .from('schnipsel')
      .update({ kerzen: neuerWert })
      .eq('id', s.id)
  }

  async function teilen(s) {
    const url = `${window.location.origin}${window.location.pathname}?s=${s.id}`
    try {
      await navigator.clipboard.writeText(url)
      setGeteilt(s.id)
      setTimeout(() => setGeteilt(null), 2000)
    } catch {
      const input = document.createElement('input')
      input.value = url
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setGeteilt(s.id)
      setTimeout(() => setGeteilt(null), 2000)
    }
  }

  function meldeDialogOeffnen(s) {
    if (gemeldet[s.id]) return
    setMeldeDialog(s.id)
    setMeldeGrund(null)
    setMeldeDetails('')
  }

  function meldeDialogSchliessen() {
    setMeldeDialog(null)
    setMeldeGrund(null)
    setMeldeDetails('')
  }

  async function meldungAbsenden() {
    if (!meldeGrund || meldeDialog === null) return

    const id = meldeDialog

    localStorage.setItem(`${MELDUNG_PREFIX}${id}`, 'true')
    setGemeldet(prev => ({ ...prev, [id]: true }))
    meldeDialogSchliessen()

    await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/schnipsel-melden`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_KEY}`,
        },
        body: JSON.stringify({
          schnipsel_id: id,
          grund: meldeGrund,
          details: meldeDetails,
        }),
      }
    )
  }

  function zufaelligerSchnipsel() {
    const sichtbare = filter
      ? schnipsel.filter(s => s.stimmung === filter)
      : schnipsel
    if (sichtbare.length === 0) return
    const zufaellig = sichtbare[Math.floor(Math.random() * sichtbare.length)]
    setHervorgehoben(zufaellig.id)
    setTimeout(() => setHervorgehoben(null), 2500)
    const el = artikelRefs.current[zufaellig.id]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  function zumFeed() {
    window.location.href = window.location.pathname
  }

  useEffect(() => {
    if (istStatischeSeite) {
      setLaedt(false)
      return
    }
    if (istEinzelansicht) {
      ladenEinzeln()
    } else {
      laden()
    }
  }, [])

  useEffect(() => {
    function nachtPruefen() {
      const h = new Date().getHours()
      const istNacht = h >= 22 || h < 6
      document.body.classList.toggle('nacht', istNacht)
    }
    nachtPruefen()
    const intervall = setInterval(nachtPruefen, 60 * 1000)
    return () => clearInterval(intervall)
  }, [])

  useEffect(() => {
    if (istStatischeSeite) return

    const kanal = supabase
      .channel('schnipsel-live')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'schnipsel' },
        payload => {
          if (istEinzelansicht) return
          setSchnipsel(prev => {
            if (prev.some(s => s.id === payload.new.id)) return prev
            return [payload.new, ...prev]
          })
          setGesamt(prev => prev + 1)
          lokaleZustaendeAktualisieren([payload.new])
        }
      )
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'schnipsel' },
        payload => {
          setSchnipsel(prev =>
            prev.map(s => (s.id === payload.new.id ? { ...s, ...payload.new } : s))
          )
          setEinzelner(prev =>
            prev && prev.id === payload.new.id ? { ...prev, ...payload.new } : prev
          )
        }
      )
      .on(
        'postgres_changes',
        { event: 'DELETE', schema: 'public', table: 'schnipsel' },
        payload => {
          setSchnipsel(prev => prev.filter(s => s.id !== payload.old.id))
          setGesamt(prev => Math.max(0, prev - 1))
          if (einzelner && einzelner.id === payload.old.id) {
            setEinzelner(null)
            setEinzelnerFehlt(true)
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(kanal)
    }
  }, [])

  const sichtbareSchnipsel = filter
    ? schnipsel.filter(s => s.stimmung === filter)
    : schnipsel

  const mehrVorhanden = schnipsel.length < gesamt

  if (istUeberSeite) {
    return <UeberSeite />
  }

  if (istFeedbackSeite) {
    return <FeedbackSeite />
  }

  if (istRegelnSeite) {
    return <RegelnSeite />
  }

  if (istDatenschutzSeite) {
    return <DatenschutzSeite />
  }

  if (istImpressumSeite) {
    return <ImpressumSeite />
  }

  if (istEinzelansicht) {
    return (
      <>
        <HilfeLeiste />
        <ProjektNavigation />
        <div className="hintergrund">
          <div className="rauch rauch-1" />
          <div className="rauch rauch-2" />
          <div className="rauch rauch-3" />
        </div>

        {meldeDialog !== null && (
          <div className="melde-overlay" onClick={meldeDialogSchliessen}>
            <div className="melde-dialog" onClick={e => e.stopPropagation()}>
              <p className="melde-titel">warum möchtest du das melden?</p>
              <div className="melde-gruende">
                {MELDE_GRUENDE.map(g => (
                  <button
                    key={g.wert}
                    className={`melde-grund${meldeGrund === g.wert ? ' melde-grund--aktiv' : ''}`}
                    onClick={() => setMeldeGrund(g.wert)}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
              <textarea
                className="melde-details"
                value={meldeDetails}
                onChange={e => setMeldeDetails(e.target.value)}
                maxLength={300}
                placeholder="magst du kurz sagen warum? (optional)"
                rows={3}
              />
              <div className="melde-aktionen">
                <button className="melde-abbrechen" onClick={meldeDialogSchliessen}>
                  abbrechen
                </button>
                <button
                  className="melde-senden"
                  onClick={meldungAbsenden}
                  disabled={!meldeGrund}
                >
                  melden
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="einzel-ansicht">
          {laedt && <div />}

          {!laedt && einzelnerFehlt && (
            <div className="einzel-inhalt">
              <p className="leer">dieser schnipsel existiert nicht mehr.</p>
              <button className="einzel-zurueck" onClick={zumFeed}>
                alle schnipsel ansehen
              </button>
            </div>
          )}

          {!laedt && einzelner && (
            <div className="einzel-inhalt">
              <article
                className={`schnipsel schnipsel--einzeln${glowKlasse(einzelner.kerzen || 0)}`}
                style={schnipselStil(einzelner.id)}
              >
                {einzelner.stimmung && (
                  <span
                    className="schnipsel-stimmung"
                    title={STIMMUNGEN.find(st => st.wert === einzelner.stimmung)?.label}
                  >
                    <StimmungGesicht wert={einzelner.stimmung} groesse={18} />
                  </span>
                )}
                <p className="schnipsel-text schnipsel-text--einzeln">{einzelner.text}</p>
                <div className="schnipsel-fuss">
                  <div className="schnipsel-fuss-links">
                    <time className="schnipsel-zeit">{zeitstempel(einzelner.erstellt_am)}</time>
                    <button
                      className="melden"
                      onClick={() => meldeDialogOeffnen(einzelner)}
                      disabled={gemeldet[einzelner.id]}
                    >
                      {gemeldet[einzelner.id] ? 'gemeldet.' : 'melden'}
                    </button>
                    <button
                      className="teilen"
                      onClick={() => teilen(einzelner)}
                      title="link kopieren"
                      aria-label="link kopieren"
                    >
                      {geteilt === einzelner.id ? 'kopiert.' : <TeilenIcon />}
                    </button>
                  </div>
                  <button
                    className={`kerze${angezuendet[einzelner.id] ? ' kerze--an' : ''}`}
                    onClick={() => kerzeAnzuenden(einzelner)}
                    disabled={angezuendet[einzelner.id]}
                    aria-label={angezuendet[einzelner.id] ? 'kerze angezündet' : 'kerze anzünden'}
                    title={angezuendet[einzelner.id] ? 'du hast hier eine kerze angezündet' : 'kerze anzünden'}
                  >
                    <KerzeIcon an={angezuendet[einzelner.id]} />
                    {einzelner.kerzen > 0 && <span className="kerze-zahl">{einzelner.kerzen}</span>}
                  </button>
                </div>
              </article>
              <button className="einzel-zurueck" onClick={zumFeed}>
                alle schnipsel ansehen
              </button>
            </div>
          )}
        </div>
      </>
    )
  }

  return (
    <>
      <HilfeLeiste />
      <ProjektNavigation />
      <IntroOverlay />

      <div className="hintergrund">
        <div className="rauch rauch-1" />
        <div className="rauch rauch-2" />
        <div className="rauch rauch-3" />
      </div>

      {meldeDialog !== null && (
        <div className="melde-overlay" onClick={meldeDialogSchliessen}>
          <div className="melde-dialog" onClick={e => e.stopPropagation()}>
            <p className="melde-titel">warum möchtest du das melden?</p>
            <div className="melde-gruende">
              {MELDE_GRUENDE.map(g => (
                <button
                  key={g.wert}
                  className={`melde-grund${meldeGrund === g.wert ? ' melde-grund--aktiv' : ''}`}
                  onClick={() => setMeldeGrund(g.wert)}
                >
                  {g.label}
                </button>
              ))}
            </div>
            <textarea
              className="melde-details"
              value={meldeDetails}
              onChange={e => setMeldeDetails(e.target.value)}
              maxLength={300}
              placeholder="magst du kurz sagen warum? (optional)"
              rows={3}
            />
            <div className="melde-aktionen">
              <button className="melde-abbrechen" onClick={meldeDialogSchliessen}>
                abbrechen
              </button>
              <button
                className="melde-senden"
                onClick={meldungAbsenden}
                disabled={!meldeGrund}
              >
                melden
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="app">
        <section className="schreiben">
          <div className="schreib-zettel">
            <textarea
              className="eingabe"
              value={text}
              onChange={e => { setText(e.target.value); setFehler('') }}
              maxLength={1000}
              placeholder="was trägst du gerade mit dir?"
              rows={3}
            />
            <div className="stimmung-wahl">
              <span className="stimmung-label">wie fühlt es sich an?</span>
              <div className="stimmung-punkte">
                {STIMMUNGEN.map(st => (
                  <button
                    key={st.wert}
                    className={`stimmung-btn${stimmung === st.wert ? ' stimmung-btn--aktiv' : ''}`}
                    onClick={() => setStimmung(stimmung === st.wert ? null : st.wert)}
                    title={st.label}
                    aria-label={st.label}
                  >
                    <StimmungGesicht wert={st.wert} />
                  </button>
                ))}
              </div>
            </div>
            <div className="aktionen">
              <span className={`meta${fehler ? ' meta--fehler' : ''}`}>
                {fehler ? fehler : `${text.length} / 1000`}
              </span>
              <button
                className="absenden"
                onClick={absenden}
                disabled={text.trim().length < 3}
              >
                {gesendet ? 'hinterlassen.' : 'hinterlassen'}
              </button>
            </div>
          </div>
          {!laedt && schnipsel.length > 0 && (
            <button className="zufaellig" onClick={zufaelligerSchnipsel}>
              ein zufälliger
            </button>
          )}
        </section>

        {!laedt && schnipsel.length > 0 && (
          <div className="filter-leiste">
            <button
              className={`filter-btn${filter === null ? ' filter-btn--aktiv' : ''}`}
              onClick={() => setFilter(null)}
            >
              alle
            </button>
            {STIMMUNGEN.map(st => (
              <button
                key={st.wert}
                className={`filter-btn${filter === st.wert ? ' filter-btn--aktiv' : ''}`}
                onClick={() => setFilter(filter === st.wert ? null : st.wert)}
                title={st.label}
              >
                <StimmungGesicht wert={st.wert} groesse={16} />
                {st.label}
              </button>
            ))}
          </div>
        )}

        {!laedt && schnipsel.length === 0 && (
          <p className="leer">noch keine schnipsel. sei der erste.</p>
        )}

        {!laedt && schnipsel.length > 0 && sichtbareSchnipsel.length === 0 && (
          <p className="leer">keine schnipsel mit dieser stimmung.</p>
        )}

        {!laedt && sichtbareSchnipsel.length > 0 && (
          <section className="feed">
            {sichtbareSchnipsel.map(s => (
              <article
                key={s.id}
                ref={el => artikelRefs.current[s.id] = el}
                className={`schnipsel${glowKlasse(s.kerzen || 0)}${hervorgehoben === s.id ? ' schnipsel--hervorgehoben' : ''}`}
                style={schnipselStil(s.id)}
              >
                {s.stimmung && (
                  <span
                    className="schnipsel-stimmung"
                    title={STIMMUNGEN.find(st => st.wert === s.stimmung)?.label}
                  >
                    <StimmungGesicht wert={s.stimmung} groesse={16} />
                  </span>
                )}
                <p className="schnipsel-text">{s.text}</p>
                <div className="schnipsel-fuss">
                  <div className="schnipsel-fuss-links">
                    <time className="schnipsel-zeit">{zeitstempel(s.erstellt_am)}</time>
                    <button
                      className="melden"
                      onClick={() => meldeDialogOeffnen(s)}
                      disabled={gemeldet[s.id]}
                    >
                      {gemeldet[s.id] ? 'gemeldet.' : 'melden'}
                    </button>
                    <button
                      className="teilen"
                      onClick={() => teilen(s)}
                      title="link kopieren"
                      aria-label="link kopieren"
                    >
                      {geteilt === s.id ? 'kopiert.' : <TeilenIcon />}
                    </button>
                  </div>
                  <button
                    className={`kerze${angezuendet[s.id] ? ' kerze--an' : ''}`}
                    onClick={() => kerzeAnzuenden(s)}
                    disabled={angezuendet[s.id]}
                    aria-label={angezuendet[s.id] ? 'kerze angezündet' : 'kerze anzünden'}
                    title={angezuendet[s.id] ? 'du hast hier eine kerze angezündet' : 'kerze anzünden'}
                  >
                    <KerzeIcon an={angezuendet[s.id]} />
                    {s.kerzen > 0 && <span className="kerze-zahl">{s.kerzen}</span>}
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {!laedt && mehrVorhanden && !filter && (
          <div className="mehr-laden-bereich">
            <button className="mehr-laden" onClick={mehrLaden} disabled={laedtMehr}>
              {laedtMehr ? 'lädt...' : 'mehr laden'}
            </button>
          </div>
        )}

        {!laedt && gesamt > 0 && (
          <p className="gesamtzahl">
            {gesamt} schnipsel. alle anonym.
          </p>
        )}
      </div>
    </>
  )
}