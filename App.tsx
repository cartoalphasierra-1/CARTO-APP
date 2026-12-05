import { useMemo, useState } from 'react'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import L from 'leaflet'
import { destinations, type Destination } from './data/destinations'

type Page = 'explorer' | 'comparer' | 'carte' | 'favoris'

const markerIcon = L.divIcon({
  className: 'carto-marker-wrap',
  html: '<span class="carto-marker"></span>',
  iconSize: [24, 24],
  iconAnchor: [12, 12]
})
const euro = (n: number) => new Intl.NumberFormat('fr-FR').format(n)

function Card({ d, saved, onSave, onCompare, onMap }: {
  d: Destination; saved: boolean; onSave: () => void; onCompare: () => void; onMap: () => void
}) {
  return (
    <article className="card">
      <div className="photo" style={{ backgroundImage: `url("${d.image}")` }}>
        <span className="tag">{d.category} · Exemple</span>
        <button className={`heart ${saved ? 'saved' : ''}`} onClick={onSave} aria-label="Ajouter ou retirer des favoris">{saved ? '♥' : '♡'}</button>
      </div>
      <div className="card-body">
        <small>{d.region}</small>
        <h3>{d.name}</h3>
        <p>{d.tagline}</p>
        <div className="meta"><span>{d.days} jours suggérés</span><span>≈ {euro(d.budget)} € / jour</span></div>
        <div className="actions"><button onClick={onMap}>Voir la carte</button><button onClick={onCompare}>Comparer</button></div>
      </div>
    </article>
  )
}

export default function App() {
  const [page, setPage] = useState<Page>('explorer')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Tout')
  const [a, setA] = useState(destinations[0].id)
  const [b, setB] = useState(destinations[1].id)
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem('carto-favorites') || '[]')
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
    } catch { return [] }
  })

  const save = (id: string) => setFavorites(old => {
    const next = old.includes(id) ? old.filter(item => item !== id) : [...old, id]
    try { localStorage.setItem('carto-favorites', JSON.stringify(next)) } catch { /* stockage indisponible */ }
    return next
  })

  const filtered = useMemo(() => destinations.filter(d => {
    const searchable = `${d.name} ${d.region} ${d.tagline} ${d.category} ${d.activities.join(' ')}`
    return searchable.toLocaleLowerCase('fr').includes(query.toLocaleLowerCase('fr').trim())
      && (category === 'Tout' || d.category === category)
  }), [query, category])

  const left = destinations.find(d => d.id === a) ?? destinations[0]
  const right = destinations.find(d => d.id === b) ?? destinations[1]
  const compare = (id: string) => {
    if (id === a) setA(b)
    setB(id)
    setPage('comparer')
  }
  const nav: { page: Page; label: string }[] = [
    { page: 'explorer', label: 'Explorer' }, { page: 'comparer', label: 'Comparer' },
    { page: 'carte', label: 'Carte' }, { page: 'favoris', label: 'Favoris' }
  ]

  return <div className="app">
    <header>
      <button className="logo" onClick={() => setPage('explorer')}>
        <span className="logo-icon">◎</span><span>CARTO<small>Explorez. Comparez. Découvrez.</small></span>
      </button>
      <nav>{nav.map(item => <button key={item.page} className={page === item.page ? 'active' : ''} onClick={() => setPage(item.page)}>
        {item.label}{item.page === 'favoris' && favorites.length > 0 ? ` · ${favorites.length}` : ''}
      </button>)}</nav>
    </header>

    <main>
      {page === 'explorer' && <>
        <section className="hero">
          <p>VOTRE PROCHAINE ESCAPADE COMMENCE ICI</p>
          <h1>La France à découvrir,<br /><em>à votre façon.</em></h1>
          <span>Des idées de destinations pour choisir votre prochaine aventure.</span>
          <button onClick={() => setPage('comparer')}>Comparer des destinations →</button>
        </section>
        <section className="section">
          <p className="overline">LE CARNET CARTO</p><h2>Où part-on ensuite ?</h2>
          <p className="sub">Descriptions, activités et budgets fictifs, à titre d’exemple.</p>
          <label className="search">⌕ <input placeholder="Ville, région, activité…" value={query} onChange={e => setQuery(e.target.value)} /></label>
          <div className="filters">{['Tout', 'Nature', 'Culture', 'Bord de mer', 'Patrimoine', 'Insolite'].map(c =>
            <button className={c === category ? 'chosen' : ''} key={c} onClick={() => setCategory(c)}>{c}</button>
          )}</div>
          {filtered.length
            ? <div className="grid">{filtered.map(d => <Card key={d.id} d={d} saved={favorites.includes(d.id)} onSave={() => save(d.id)} onCompare={() => compare(d.id)} onMap={() => setPage('carte')} />)}</div>
            : <p>Aucun résultat. Essayez un autre mot-clé.</p>}
        </section>
      </>}

      {page === 'comparer' && <section className="section">
        <p className="overline">LE CHOIX EN UN COUP D’ŒIL</p><h1>Comparer deux destinations</h1>
        <p className="sub">Les budgets et idées ci-dessous sont fictifs et indicatifs.</p>
        <div className="selectors">
          <label>Destination 1<select value={a} onChange={e => setA(e.target.value)}>{destinations.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
          <strong>VS</strong>
          <label>Destination 2<select value={b} onChange={e => setB(e.target.value)}>{destinations.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></label>
        </div>
        {a === b ? <p>Choisissez deux destinations différentes.</p> : <div className="comparison">
          <div className="compare-images">{[left, right].map(d => <div key={d.id} style={{ backgroundImage: `linear-gradient(0deg,#17231bbb,transparent),url("${d.image}")` }}>
            <small>{d.region}</small><h2>{d.name}</h2><p>{d.tagline}</p>
            <button className="heart" onClick={() => save(d.id)} aria-label="Ajouter aux favoris">{favorites.includes(d.id) ? '♥' : '♡'}</button>
          </div>)}</div>
          {[
            ['Budget indicatif / jour', `${euro(left.budget)} €`, `${euro(right.budget)} €`],
            ['Durée suggérée', `${left.days} jours`, `${right.days} jours`],
            ['Ambiance', left.category, right.category],
            ['Activités', left.activities.join(' · '), right.activities.join(' · ')],
            ['Lieux à découvrir', left.places.join(' · '), right.places.join(' · ')]
          ].map(row => <div className="compare-row" key={row[0]}><b>{row[0]}</b><span>{row[1]}</span><span>{row[2]}</span></div>)}
        </div>}
      </section>}

      {page === 'carte' && <section className="section">
        <p className="overline">CARTE INTERACTIVE</p><h1>La France en repères.</h1>
        <p className="sub">Sélectionnez un marqueur pour découvrir une destination.</p>
        <div className="map"><MapContainer center={[46.6, 2.4]} zoom={5.5} scrollWheelZoom={false} className="leaflet-map">
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {destinations.map(d => <Marker key={d.id} position={d.coordinates} icon={markerIcon}>
            <Popup><b>{d.name}</b><p>{d.tagline}</p><small>Exemple · ≈ {euro(d.budget)} € / jour</small>
              <p><button onClick={() => save(d.id)}>{favorites.includes(d.id) ? '♥ Dans vos favoris' : '♡ Ajouter aux favoris'}</button></p>
            </Popup>
          </Marker>)}
        </MapContainer></div>
      </section>}

      {page === 'favoris' && <section className="section">
        <p className="overline">VOTRE SÉLECTION</p><h1>Vos favoris.</h1>
        <p className="sub">Enregistrés sur cet appareil grâce au stockage local.</p>
        {favorites.length
          ? <div className="grid">{destinations.filter(d => favorites.includes(d.id)).map(d =>
            <Card key={d.id} d={d} saved onSave={() => save(d.id)} onCompare={() => compare(d.id)} onMap={() => setPage('carte')} />
          )}</div>
          : <p>Votre carnet est vide. Enregistrez une destination avec le cœur.</p>}
      </section>}
    </main>

    <footer>CARTO · Données touristiques fictives · Fond de carte © OpenStreetMap</footer>
    <nav className="mobile-nav">{nav.map(item => <button key={item.page} className={page === item.page ? 'active' : ''} onClick={() => setPage(item.page)}>{item.label}</button>)}</nav>
  </div>
}
