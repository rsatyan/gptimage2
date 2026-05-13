import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  ArrowRight,
  Atom,
  BarChart3,
  CircleDot,
  Compass,
  Gauge,
  Layers3,
  Magnet,
  Orbit,
  RadioTower,
  Route,
  Satellite,
  Shield,
  Sparkles,
  ThermometerSun,
  Wind,
} from 'lucide-react';
import './styles.css';

const planets = [
  { name: 'Aurelia-9', subtitle: 'Oceanic terra candidate', active: true, colors: 'cyan-coral' },
  { name: 'Kepler V', subtitle: 'Iron desert body', colors: 'peach' },
  { name: 'Nova Tethys', subtitle: 'Cryovolcanic moon', colors: 'blue' },
  { name: 'Eos Prime', subtitle: 'Garden super-earth', colors: 'teal' },
  { name: 'Iris-42', subtitle: 'Dense haze world', colors: 'coral' },
];

const stats = [
  { label: 'Gravity', value: '1.08 g', icon: Gauge, progress: 74, tone: 'teal' },
  { label: 'Atmosphere', value: 'O₂ / N₂ rich', icon: Wind, progress: 82, tone: 'cyan' },
  { label: 'Temperature', value: '18°C avg', icon: ThermometerSun, progress: 58, tone: 'orange' },
  { label: 'Moon count', value: '03', icon: Orbit, progress: 39, tone: 'teal' },
  { label: 'Magnetic field', value: 'Stable', icon: Magnet, progress: 88, tone: 'cyan' },
  { label: 'Difficulty', value: 'Class B', icon: Shield, progress: 46, tone: 'orange' },
];

const missions = [
  { title: 'Atmospheric probe', description: 'Deploy stratospheric sensor chain before dusk terminator.', icon: Satellite },
  { title: 'Polar route', description: 'Low-radiation transfer arc with ice shelf landing window.', icon: Route },
];

const moons = [
  { name: 'MN-01', meta: '384k km · P 18.4h', className: 'moon-one' },
  { name: 'LYRA', meta: '612k km · P 41.2h', className: 'moon-two' },
  { name: 'K-7', meta: '128k km · P 9.8h', className: 'moon-three' },
];

function Thumbnail({ colors }) {
  return <span className={`planet-thumb ${colors}`} aria-hidden="true" />;
}

function Sidebar() {
  return (
    <aside className="sidebar glass-panel">
      <div className="panel-kicker">Catalog</div>
      <h2>Planet index</h2>
      <div className="planet-list">
        {planets.map((planet) => (
          <button className={`planet-row ${planet.active ? 'is-active' : ''}`} key={planet.name}>
            <Thumbnail colors={planet.colors} />
            <span>
              <strong>{planet.name}</strong>
              <small>{planet.subtitle}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="sidebar-footer">
        <CircleDot size={16} />
        <span>12-column nav / 8px baseline</span>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="top-header glass-panel">
      <div className="brand-mark">
        <div className="logo-orbit"><Sparkles size={18} /></div>
        <div>
          <strong>ORBITALIS</strong>
          <small>Deep survey command</small>
        </div>
      </div>
      <div className="header-actions">
        <div className="system-pill">
          <Activity size={15} />
          <span>System nominal</span>
          <b>98.7%</b>
        </div>
        <div className="user-card">
          <div className="avatar">AX</div>
          <div className="user-meta">
            <span>Cmdr. Aria Xu</span>
            <small>Level 24 xenographer</small>
            <div className="xp-track"><i /></div>
          </div>
        </div>
      </div>
    </header>
  );
}

function PlanetHero() {
  return (
    <main className="hero-stage">
      <div className="hero-copy">
        <span className="panel-kicker">Selected exoplanet</span>
        <h1>Aurelia-9</h1>
        <p>Temperate cyan-class ocean world with coral cloud bands and a stable magnetosphere.</p>
      </div>
      <div className="orbit-field" aria-label="Aurelia-9 orbital visualization">
        <div className="orbit orbit-a" />
        <div className="orbit orbit-b" />
        <div className="orbit orbit-c" />
        <div className="planet-sphere">
          <div className="clouds" />
          <div className="planet-highlight" />
        </div>
        {moons.map((moon) => (
          <div className={`moon-label ${moon.className}`} key={moon.name}>
            <span className="moon-dot" />
            <div>
              <strong>{moon.name}</strong>
              <small>{moon.meta}</small>
            </div>
          </div>
        ))}
      </div>
      <div className="cta-bar">
        <button>Compare</button>
        <button className="primary">Explore <ArrowRight size={16} /></button>
        <button>Route</button>
      </div>
    </main>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;
  return (
    <article className="stat-card glass-card">
      <div className={`stat-icon ${stat.tone}`}><Icon size={18} /></div>
      <div className="stat-content">
        <span>{stat.label}</span>
        <strong>{stat.value}</strong>
        <div className="progress"><i style={{ width: `${stat.progress}%` }} /></div>
      </div>
    </article>
  );
}

function RightPanel() {
  return (
    <aside className="right-panel">
      <section className="stats-panel glass-panel">
        <div className="panel-heading">
          <div>
            <span className="panel-kicker">Planetary telemetry</span>
            <h2>Live stats</h2>
          </div>
          <BarChart3 size={20} />
        </div>
        <div className="stats-grid">
          {stats.map((stat) => <StatCard key={stat.label} stat={stat} />)}
        </div>
      </section>
      <section className="mission-panel">
        {missions.map((mission) => {
          const Icon = mission.icon;
          return (
            <article className="mission-card glass-card" key={mission.title}>
              <div className="mission-icon"><Icon size={19} /></div>
              <div>
                <span className="panel-kicker">Mission</span>
                <h3>{mission.title}</h3>
                <p>{mission.description}</p>
              </div>
            </article>
          );
        })}
      </section>
    </aside>
  );
}

function GridOverlay() {
  return Array.from({ length: 12 }).map((_, index) => <span key={index} />);
}

function App() {
  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-overlay" aria-hidden="true"><GridOverlay /></div>
      <div className="dashboard-frame">
        <Header />
        <Sidebar />
        <PlanetHero />
        <RightPanel />
      </div>
      <div className="bottom-data glass-panel">
        <Atom size={17} />
        <span>NASA-grade survey matrix</span>
        <i />
        <Layers3 size={17} />
        <span>Reusable SaaS components</span>
        <i />
        <Compass size={17} />
        <span>Vector-safe iconography</span>
        <i />
        <RadioTower size={17} />
        <span>Signal latency 21 ms</span>
      </div>
    </div>
  );
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
