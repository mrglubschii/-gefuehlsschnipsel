import { useState } from 'react'

const NUMMERN = [
  { label: 'Telefonseelsorge', nummer: '0800 111 0111' },
  { label: 'Telefonseelsorge', nummer: '0800 111 0222' },
  { label: 'Gewalt gegen Frauen', nummer: '116 016' },
  { label: 'Gewalt gegen Männer', nummer: '0800 123 9900' },
  { label: 'Kindernotruf', nummer: '0800 111 0 550' },
  { label: 'Notruf Polizei', nummer: '110' },
  { label: 'Rettungsdienst / Feuerwehr', nummer: '112' },
]

export default function HilfeLeiste() {
  const [offen, setOffen] = useState(false)

  return (
    <>
      <button
        className="hilfe-knopf"
        onClick={() => setOffen(true)}
        aria-label="hilfe und notfallnummern"
      >
        brauchst du hilfe?
      </button>

      {offen && (
        <div className="hilfe-overlay" onClick={() => setOffen(false)}>
          <div className="hilfe-dialog" onClick={e => e.stopPropagation()}>
            <p className="hilfe-titel">wenn es gerade zu viel ist</p>
            <p className="hilfe-text">
              du musst da nicht allein durch. diese stellen sind
              kostenlos, vertraulich und für dich da.
            </p>
            <ul className="hilfe-liste">
              {NUMMERN.map((n, i) => (
                <li key={i} className="hilfe-eintrag">
                  <span className="hilfe-label">{n.label}</span>
                  <a className="hilfe-nummer" href={`tel:${n.nummer.replace(/\s/g, '')}`}>
                    {n.nummer}
                  </a>
                </li>
              ))}
            </ul>
            <button className="hilfe-schliessen" onClick={() => setOffen(false)}>
              schließen
            </button>
          </div>
        </div>
      )}
    </>
  )
}