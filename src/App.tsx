import { useEffect, useState } from 'react';
import { Icon } from './components/Icons';
import { EngravingDefs } from './components/illustrations/Defs';
import { Atom } from './components/illustrations/Emblems';
import { href, useRoute } from './lib/router';
import { Academy } from './pages/Academy';
import { Analytics } from './pages/Analytics';
import { APAcademy, Catalog } from './pages/Catalog';
import { AssessmentCenter } from './pages/Assessment';
import { Laboratory } from './pages/Laboratory';
import { LearningPaths } from './pages/LearningPaths';
import { Library } from './pages/Library';
import { Notebook } from './pages/Notebook';
import { Overview } from './pages/Overview';
import { Settings } from './pages/Settings';
import { StudyRoom } from './pages/StudyRoom';
import { useStore } from './store/store';

const NAV = [
  { id: 'overview', label: 'Overview', icon: Icon.overview },
  { id: 'catalog', label: 'Academic Catalog', icon: Icon.catalog },
  { id: 'ap', label: 'AP Academy', icon: Icon.ap },
  { id: 'academy', label: 'My Academy', icon: Icon.academy },
  { id: 'paths', label: 'Learning Paths', icon: Icon.paths },
  { id: 'study', label: 'Study Room', icon: Icon.study },
  { id: 'lab', label: 'Laboratory', icon: Icon.lab },
  { id: 'assess', label: 'Assessment Center', icon: Icon.assess },
  { id: 'library', label: 'Knowledge Library', icon: Icon.library },
  { id: 'notebook', label: 'Research Notebook', icon: Icon.notebook },
  { id: 'analytics', label: 'Progress & Analytics', icon: Icon.analytics },
  { id: 'settings', label: 'Settings', icon: Icon.settings },
];

export function App() {
  const route = useRoute();
  const section = route.path[0] || 'overview';
  const [open, setOpen] = useState(false);
  const { toasts, dismiss, undo, canUndo, saveError, loadWarnings } = useStore();

  useEffect(() => setOpen(false), [section, route.path[1]]);
  useEffect(() => {
    const label = NAV.find((n) => n.id === section)?.label;
    document.title = label ? `${label} · The Atelier` : 'The Atelier';
  }, [section]);

  let page;
  switch (section) {
    case 'catalog':
      page = <Catalog route={route} />;
      break;
    case 'ap':
      page = <APAcademy />;
      break;
    case 'academy':
      page = <Academy route={route} />;
      break;
    case 'paths':
      page = <LearningPaths route={route} />;
      break;
    case 'study':
      page = <StudyRoom route={route} />;
      break;
    case 'lab':
      page = <Laboratory route={route} />;
      break;
    case 'assess':
      page = <AssessmentCenter route={route} />;
      break;
    case 'library':
      page = <Library route={route} />;
      break;
    case 'notebook':
      page = <Notebook route={route} />;
      break;
    case 'analytics':
      page = <Analytics />;
      break;
    case 'settings':
      page = <Settings />;
      break;
    default:
      page = <Overview />;
  }

  return (
    <>
      <EngravingDefs />
      <div className="topbar">
        <a className="brand" href={href('overview')} style={{ border: 0, padding: 0 }}>
          <Atom size={30} />
          <span className="brand-name" style={{ fontSize: '1.2rem' }}>
            THE ATELIER
          </span>
        </a>
        <button className="btn ghost" onClick={() => setOpen((o) => !o)} aria-label="Open navigation" aria-expanded={open}>
          <Icon.menu />
        </button>
      </div>
      <div className="shell">
        <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
          <a className="brand" href={href('overview')}>
            <Atom size={46} />
            <div>
              <div className="brand-name">ATELIER</div>
              <div className="brand-sub">Encyclopedic academy</div>
            </div>
          </a>
          <nav className="nav">
            <div className="nav-section">Academy</div>
            {NAV.slice(0, 6).map((n) => (
              <a key={n.id} href={href(n.id)} className={section === n.id ? 'active' : ''} aria-current={section === n.id ? 'page' : undefined}>
                <n.icon /> {n.label}
              </a>
            ))}
            <div className="nav-section">Practice</div>
            {NAV.slice(6, 8).map((n) => (
              <a key={n.id} href={href(n.id)} className={section === n.id ? 'active' : ''} aria-current={section === n.id ? 'page' : undefined}>
                <n.icon /> {n.label}
              </a>
            ))}
            <div className="nav-section">Record</div>
            {NAV.slice(8).map((n) => (
              <a key={n.id} href={href(n.id)} className={section === n.id ? 'active' : ''} aria-current={section === n.id ? 'page' : undefined}>
                <n.icon /> {n.label}
              </a>
            ))}
          </nav>
          <div className="sidebar-foot">
            <div className="motto">Learn deeply. Experiment freely. Think critically. Discover independently.</div>
            <div style={{ marginTop: '0.4rem' }}>Saved in this browser only · v2.0</div>
          </div>
        </aside>
        {open && <div className="modal-backdrop" style={{ zIndex: 35, background: 'rgba(41,39,35,0.25)' }} onClick={() => setOpen(false)} />}
        <main className="main" id="main">
          {(saveError || loadWarnings.length > 0) && (
            <div className="notice warn" style={{ marginBottom: '1rem' }}>
              {saveError ?? loadWarnings.join(' ')}
            </div>
          )}
          {page}
        </main>
      </div>
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            <span style={{ flex: 1 }}>{t.message}</span>
            {t.undo && canUndo && (
              <button
                className="btn small"
                onClick={() => {
                  undo();
                  dismiss(t.id);
                }}
              >
                Undo
              </button>
            )}
            <button className="btn small ghost" style={{ color: '#F2EBDD' }} onClick={() => dismiss(t.id)} aria-label="Dismiss">
              ✕
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
