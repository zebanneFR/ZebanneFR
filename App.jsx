import { useRef, useState } from 'react'
import { FadeContent, SplitText, TextType, ShinyText, CountUp, SpotlightCard, Magnet, Marquee, Particles, FlowLines, useInView } from './reactbits.jsx'
import avatar from './avatar.jpg'
import v1 from './video1.jpg'
import v2 from './video2.jpg'
import v4 from './video4.jpg'
import v5 from './video5.jpg'

const CH = 'https://www.youtube.com/@ZebanneFR'
const SUB = CH + '?sub_confirmation=1'
const TW = 'https://www.twitch.tv/zebanne_fr'

const WORDS = ['CS2 · Valorant · Rocket League', 'Minecraft entre potes', 'Des lives random sur Twitch', 'Des jeux entre amis', 'Des bonnes vibes']
const MARQUEE = ['CS2', 'MINECRAFT', 'VALORANT', 'ROCKET LEAGUE', 'BONNES VIBES', 'LIVES RANDOM']

const VIDEOS = [
  { img: v1, g: 'CS2', dur: '15:47', title: 'Teamplay sur Inferno… ça tourne mal…', meta: 'CS2 · avec Sasu, Voséno, Navos, LaMenace · 73 vues' },
  { img: v2, g: 'Minecraft', dur: '10:46', title: 'Minecraft MAIS AVEC DES NUKE !!', meta: 'Minecraft · avec Sasu988 · 41 vues' },
  { img: v4, g: 'CS2', dur: '14:00', title: 'CS chill', meta: 'CS2 · avec Sasu988 et Theghost · 83 vues' },
  { img: v5, g: 'CS2', dur: '10:30', title: 'CS chill', meta: 'CS2 · avec Sasu988, Vos3no et Navos · 80 vues' },
]
const FILTERS = ['Toutes', 'CS2', 'Minecraft']

const GAMES = [
  ['Counter-Strike 2', 'Le jeu principal : parties chill, teamplay et quelques clutchs.'],
  ['Minecraft', 'Mods, TNT et grosses bêtises à plusieurs.'],
  ['Rocket League', 'La bannière de ma chaîne Twitch : des parties de foot en voiture, en live.'],
  ['Valorant', 'Surtout en live sur Twitch, entre deux parties de CS2.'],
  ['Prochainement', 'D’autres jeux arriveront au fil du temps.'],
]

const SQUAD = ['Sasu988', 'Voséno', 'Navos', 'LaMenace', 'Helias', 'Coco']

const CLIPS = [
  ['ElegantColdbloodedRhinocerosHassaanChop-UfOfiOg7Lpaw5qge', 'la peur de ma vie', 'Minecraft · octobre 2024'],
  ['CarefulHelpfulKleeKappaWealth-TdRvmeIK4GN_-4b1', 'valo ace', 'Valorant · septembre 2024'],
]

const FAQ = [
  ['Quels jeux sont sur la chaîne ?', 'Surtout CS2, mais aussi Minecraft, puis Valorant et Rocket League sur Twitch. D’autres jeux arriveront avec le temps.'],
  ['Quand sont tes lives ?', 'Il n’y a pas d’horaire fixe : je lance un live Twitch quand j’ai envie. Suis la chaîne sur Twitch pour recevoir la notification.'],
  ['Je peux jouer avec toi ?', 'Les vidéos se font surtout entre amis. Écris-moi en commentaire sous une vidéo, je lis tout.'],
  ['Quand sort la prochaine vidéo ?', 'Je publie rarement et je n’ai aucun projet en cours pour l’instant. Abonne-toi et active la cloche pour être prévenu si ça repart.'],
  ['Comment soutenir la chaîne ?', 'Un like, un commentaire, un partage et un abonnement : ça aide énormément quand on débute.'],
]

const Ext = ({ href, className = 'btn', children }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
)

function Goal() {
  const [ref, seen] = useInView({ threshold: 0.4 })
  return (
    <div className="goal">
      <h3>Objectif : 100 abonnés</h3>
      <div className="bar" ref={ref}><i style={{ width: seen ? '22%' : '0%' }} /></div>
      <small>22 / 100 abonnés. Chaque abonnement fait avancer la barre.</small>
    </div>
  )
}

export default function App() {
  const [filter, setFilter] = useState('Toutes')
  const xh = useRef(null)
  const shown = VIDEOS.filter((v) => filter === 'Toutes' || v.g === filter)
  const host = typeof location !== 'undefined' ? location.hostname : 'localhost'

  const moveXh = (e) => { xh.current.style.opacity = 1; xh.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)` }

  return (
    <>
      <Particles />
      <FlowLines />
      <div id="xh" ref={xh}><i /><i /><i /><i /></div>

      <nav>
        <a className="logo" href="#top"><img src={avatar} alt="Avatar ZebanneFR" /><span>ZEBANNE<b>FR</b></span></a>
        <div className="links">
          <a href="#videos">Vidéos</a>
          <a href="#jeux">Jeux</a>
          <a href="#squad">La squad</a>
          <a href="#twitch">Twitch</a>
          <a href="#clips">Clips</a>
          <a href="#apropos">À propos</a>
          <a href="#faq">FAQ</a>
          <a className="keep" href={SUB} target="_blank" rel="noopener noreferrer">S’abonner</a>
        </div>
      </nav>

      <header className="hero" id="top" onMouseMove={moveXh} onMouseLeave={() => { xh.current.style.opacity = 0 }}>
        <div>
          <img className="av" src={avatar} alt="Avatar de ZebanneFR" />
          <h1><SplitText text="ZEBANNEFR" /></h1>
          <div className="sub"><TextType texts={WORDS} /></div>
          <p>Du CS2, du Minecraft, du Valorant, du Rocket League et des jeux entre amis. Chaque vidéo, je progresse un peu plus au montage.</p>
          <div className="note">Petite précision : je publie rarement. Ça fait plusieurs mois sans nouvelle vidéo ni projet en cours. Les lives Twitch sont aussi occasionnels.</div>
          <Magnet><Ext href={CH}>Voir la chaîne</Ext></Magnet>
          <Magnet><Ext href={TW} className="btn p">Mon Twitch</Ext></Magnet>
          <Magnet><a className="btn o" href="#videos">Voir les vidéos</a></Magnet>
        </div>
      </header>

      <Marquee items={MARQUEE} />

      <FadeContent id="stats">
        <div className="stats">
          <SpotlightCard className="stat"><b><CountUp to={22} /></b><span>abonnés</span></SpotlightCard>
          <SpotlightCard className="stat"><b><CountUp to={5} /></b><span>vidéos</span></SpotlightCard>
          <SpotlightCard className="stat"><b><CountUp to={4} /></b><span>jeux joués</span></SpotlightCard>
          <SpotlightCard className="stat"><b>Rare</b><span>rythme de publication</span></SpotlightCard>
          <SpotlightCard className="stat"><b>FR</b><span>contenu en français</span></SpotlightCard>
        </div>
      </FadeContent>

      <FadeContent id="videos">
        <h2>Dernières vidéos</h2>
        <p className="lead">Les parties entre amis, du plus récent au plus ancien. Clique pour ouvrir la chaîne.</p>
        <div className="filters">
          {FILTERS.map((f) => <button key={f} className={'f' + (filter === f ? ' on' : '')} onClick={() => setFilter(f)}>{f}</button>)}
        </div>
        <div className="vids">
          {shown.map((v) => (
            <SpotlightCard as="a" key={v.img} className="vid" href={CH + '/videos'} target="_blank" rel="noopener noreferrer">
              <div className="th"><img src={v.img} alt={v.title} loading="lazy" /><div className="pl">▶</div><span className="dur">{v.dur}</span></div>
              <div className="in"><h3>{v.title}</h3><small>{v.meta}</small></div>
            </SpotlightCard>
          ))}
        </div>
      </FadeContent>

      <FadeContent id="jeux">
        <h2>Les jeux</h2>
        <p className="lead">Là où ça se passe sur la chaîne.</p>
        <div className="games">
          {GAMES.map(([t, d]) => <SpotlightCard key={t} className="game"><h3>{t}</h3><p>{d}</p></SpotlightCard>)}
        </div>
      </FadeContent>

      <FadeContent id="squad">
        <h2>La squad</h2>
        <p className="lead">Les potes avec qui je joue.</p>
        <div className="squad">{SQUAD.map((n) => <span key={n} className="chip">{n}</span>)}</div>
      </FadeContent>

      <FadeContent id="twitch">
        <h2>Sur Twitch</h2>
        <div className="tw">
          <div>
            <h3>zebanne_fr</h3>
            <p>Des lives occasionnels où je joue un peu de tout, sans programme fixe : CS2, Valorant, Rocket League et ce qui me passe par la tête.</p>
            <p>Je débute en live, donc chaque stream est une occasion d’apprendre.</p>
            <div className="tags">{['CS2', 'Valorant', 'Rocket League', 'Random', 'Lives rares'].map((t) => <span key={t}><ShinyText>{t}</ShinyText></span>)}</div>
          </div>
          <Magnet><Ext href={TW} className="btn p">Ouvrir Twitch</Ext></Magnet>
        </div>
      </FadeContent>

      <FadeContent id="clips">
        <h2>Clips Twitch</h2>
        <p className="lead">Quelques moments de mes lives. Ils datent un peu, mais ils sont toujours là.</p>
        <div className="clips">
          {CLIPS.map(([slug, title, meta]) => (
            <div className="clipc" key={slug}>
              <div className="clip">
                <iframe src={`https://clips.twitch.tv/embed?clip=${encodeURIComponent(slug)}&parent=${host}&autoplay=false`} allowFullScreen loading="lazy" title={'Clip : ' + title} />
              </div>
              <h3>{title}</h3><small>{meta}</small>
            </div>
          ))}
          <div className="all"><Ext href={TW + '/clips'} className="btn p">Voir tous les clips</Ext></div>
        </div>
      </FadeContent>

      <FadeContent id="apropos">
        <h2>À propos</h2>
        <div className="two">
          <div>
            <p>Salut, moi c’est Zebanne. Sur la chaîne, tu trouves du CS2 et des jeux entre amis, avec d’autres jeux qui arrivent au fil du temps.</p>
            <p>Je débute en montage : chaque vidéo est une occasion d’apprendre et de faire mieux que la précédente. Ici on joue pour s’amuser, sans prise de tête. Je publie rarement : il peut se passer plusieurs mois entre deux vidéos, et les lives sont occasionnels.</p>
          </div>
          <Goal />
        </div>
      </FadeContent>

      <FadeContent id="faq">
        <h2>Questions fréquentes</h2>
        {FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </FadeContent>

      <div className="cta">
        <h2>Rejoins l’aventure</h2>
        <p className="lead" style={{ margin: '0 auto 22px' }}>Abonne-toi sur YouTube, suis-moi sur Twitch et passe un petit coucou en commentaire.</p>
        <Magnet><Ext href={SUB}>S’abonner</Ext></Magnet>
        <Magnet><Ext href={TW} className="btn p">Suivre sur Twitch</Ext></Magnet>
        <Magnet><Ext href={CH} className="btn o">Ouvrir sur YouTube</Ext></Magnet>
      </div>

      <footer>© 2026 ZebanneFR · Site fan-made, pas affilié à YouTube ni à Twitch.</footer>
    </>
  )
}
