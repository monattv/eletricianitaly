import { useEffect, useMemo, useState } from "react";
import {
  BookOpen, Cable, CheckCircle2, ChevronRight, GraduationCap, House,
  Lightbulb, LockKeyhole, Menu, Search, Settings2, Trophy, Wrench, X
} from "lucide-react";
import { modules, wireColors } from "./data";

const STORAGE_KEY = "elettricista-academy-progress-v1";

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      completed: Array.isArray(saved.completed) ? saved.completed : [],
      xp: Number(saved.xp) || 0
    };
  } catch {
    return { completed: [], xp: 0 };
  }
}

export default function App() {
  const [progress, setProgress] = useState(readProgress);
  const [page, setPage] = useState("home");
  const [activeModule, setActiveModule] = useState(1);
  const [selectedColor, setSelectedColor] = useState(wireColors[0]);
  const [placedWires, setPlacedWires] = useState([]);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const totalLessons = modules.length * 5;
  const percent = Math.round((progress.completed.length / totalLessons) * 100);
  const currentModule = modules.find((item) => item.id === activeModule) || modules[0];
  const filteredModules = useMemo(
    () => modules.filter((item) =>
      `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())
    ),
    [query]
  );

  function completeLesson(moduleId, lessonId) {
    const key = `${moduleId}-${lessonId}`;
    if (progress.completed.includes(key)) return;
    setProgress((old) => ({
      completed: [...old.completed, key],
      xp: old.xp + 20
    }));
  }

  function isLessonComplete(moduleId, lessonId) {
    return progress.completed.includes(`${moduleId}-${lessonId}`);
  }

  function addWire(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(92, ((event.clientY - rect.top) / rect.height) * 100));
    setPlacedWires((old) => [...old, { id: Date.now() + Math.random(), x, y, color: selectedColor.value, name: selectedColor.name }]);
  }

  const navItems = [
    { id: "home", label: "Home", icon: House },
    { id: "study", label: "Studio", icon: GraduationCap },
    { id: "ask", label: "Chiedi", icon: Search },
    { id: "bench", label: "Banco", icon: Cable },
    { id: "progress", label: "Progressi", icon: Trophy }
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")} aria-label="Vai alla home">
          <span className="brand-mark"><Cable size={25} /></span>
          <span>ELETTRICISTA<span className="brand-light"> ACADEMY</span></span>
        </button>
        <div className="top-actions">
          <span className="xp-pill"><Trophy size={16} /> {progress.xp} XP</span>
          <button className="avatar" aria-label="Profilo">EA</button>
        </div>
      </header>

      <div className="layout">
        <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
          <div className="side-heading">IL TUO APPRENDIMENTO</div>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button key={id} className={`nav-link ${page === id ? "active" : ""}`} onClick={() => { setPage(id); setMobileMenu(false); }}>
              <Icon size={19} /> {label}
            </button>
          ))}
          <div className="sidebar-note">
            <Lightbulb size={20} />
            <strong>Un passo alla volta</strong>
            <span>Completa le lezioni e costruisci le tue competenze.</span>
          </div>
        </aside>

        <main className="main-content">
          <button className="mobile-menu" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X size={20} /> : <Menu size={20} />} Menu
          </button>

          {page === "home" && (
            <>
              <section className="welcome-row">
                <div>
                  <p className="eyebrow">LA TUA SCUOLA DI ELETTROTECNICA</p>
                  <h1>Impara un mestiere,<br /><span>un livello alla volta.</span></h1>
                  <p className="muted">Dalle prime nozioni agli impianti domestici italiani.</p>
                </div>
                <div className="hero-icon"><Wrench size={52} /></div>
              </section>

              <section className="continue-card">
                <div className="progress-ring" style={{ "--progress": `${percent}%` }}>
                  <span>{percent}%</span>
                </div>
                <div className="continue-copy">
                  <p className="eyebrow">IL TUO PERCORSO</p>
                  <h2>{progress.completed.length ? "Continua a imparare" : "Inizia dalle basi"}</h2>
                  <p className="muted">{progress.completed.length} di {totalLessons} lezioni completate</p>
                </div>
                <button className="primary-button" onClick={() => { setActiveModule(1); setPage("study"); }}>
                  {progress.completed.length ? "Riprendi" : "Comincia"} <ChevronRight size={19} />
                </button>
              </section>

              <div className="section-title"><span>I TUOI STRUMENTI</span></div>
              <div className="tool-grid">
                <ToolCard icon={<BookOpen />} title="Percorso" description="20 moduli e 100 lezioni progressive." action="Apri il percorso" onClick={() => setPage("study")} />
                <ToolCard icon={<Cable />} title="Banco libero" description="Sperimenta con fili e collegamenti virtuali." action="Entra nel banco" onClick={() => setPage("bench")} />
                <ToolCard icon={<CheckCircle2 />} title="Quiz e verifiche" description="Controlla quello che hai imparato." action="Vai alle lezioni" onClick={() => setPage("study")} />
                <ToolCard icon={<Trophy />} title="I tuoi progressi" description="XP e lezioni completate su questo dispositivo." action="Visualizza progressi" onClick={() => setPage("progress")} />
              </div>

              <div className="section-title"><span>IL PERCORSO COMPLETO</span><span className="section-count">20 MODULI · 100 LEZIONI</span></div>
              <div className="module-list">
                {modules.slice(0, 5).map((module) => <ModuleRow key={module.id} module={module} completed={progress.completed.filter((key) => key.startsWith(`${module.id}-`)).length} onClick={() => { setActiveModule(module.id); setPage("study"); }} />)}
              </div>
            </>
          )}

          {page === "study" && (
            <>
              <p className="eyebrow">PERCORSO DIDATTICO</p>
              <h1>Studio</h1>
              <p className="muted">Scegli un modulo. Ogni modulo contiene cinque lezioni.</p>
              <input className="search-input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cerca un argomento..." />
              <div className="study-layout">
                <div className="module-list">
                  {filteredModules.map((module) => (
                    <ModuleRow key={module.id} module={module} selected={activeModule === module.id} completed={progress.completed.filter((key) => key.startsWith(`${module.id}-`)).length} onClick={() => setActiveModule(module.id)} />
                  ))}
                  {!filteredModules.length && <p className="muted">Nessun modulo trovato.</p>}
                </div>
                <section className="lesson-panel">
                  <p className="eyebrow">MODULO {currentModule.id}</p>
                  <h2>{currentModule.title}</h2>
                  <p className="muted">{currentModule.description}</p>
                  <div className="lesson-list">
                    {currentModule.lessons.map((lesson, index) => {
                      const done = isLessonComplete(currentModule.id, lesson.id);
                      return (
                        <div className="lesson-row" key={lesson.id}>
                          <div className={`lesson-number ${done ? "done" : ""}`}>{done ? <CheckCircle2 size={17} /> : index + 1}</div>
                          <div className="lesson-copy"><strong>{lesson.title}</strong><span>Lezione {lesson.id}</span></div>
                          <button className={done ? "completed-button" : "small-button"} onClick={() => completeLesson(currentModule.id, lesson.id)} disabled={done}>
                            {done ? "Completata" : "Completa"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                  <p className="safety-note"><LockKeyhole size={16} /> Contenuti didattici: le attività su impianti reali richiedono formazione, abilitazione ove prevista e supervisione qualificata.</p>
                </section>
              </div>
            </>
          )}

          {page === "bench" && (
            <>
              <p className="eyebrow">LABORATORIO VIRTUALE</p>
              <h1>Banco libero</h1>
              <p className="muted">Scegli un colore e tocca o clicca nell'area per aggiungere un punto di filo. Questa è una prima demo grafica.</p>
              <section className="bench-card">
                <div className="bench-toolbar">
                  <div><strong>Colore del filo</strong><span className="muted">Seleziona un colore</span></div>
                  <button className="text-button" onClick={() => setPlacedWires([])}>Svuota banco</button>
                </div>
                <div className="color-options">
                  {wireColors.map((color) => (
                    <button key={color.name} className={`color-choice ${selectedColor.name === color.name ? "chosen" : ""}`} onClick={() => setSelectedColor(color)} title={`${color.name}: ${color.purpose}`}>
                      <span className="color-dot" style={{ background: color.value }} />
                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
                <div className="work-area" onClick={addWire} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") addWire(e); }}>
                  <div className="grid-label">AREA DI LAVORO · TOCCA PER POSIZIONARE</div>
                  {placedWires.map((wire) => (
                    <span key={wire.id} className="wire-point" style={{ left: `${wire.x}%`, top: `${wire.y}%`, background: wire.color }} title={wire.name} />
                  ))}
                  {!placedWires.length && <div className="empty-work"><Cable size={35} /><strong>Il banco è pronto</strong><span>Seleziona un colore e tocca qui.</span></div>}
                </div>
                <p className="bench-footnote">Nota: i punti inseriti sono solo una prova dell'interfaccia. Non rappresentano collegamenti elettrici funzionanti.</p>
              </section>
            </>
          )}

          {page === "progress" && (
            <>
              <p className="eyebrow">IL TUO APPRENDIMENTO</p>
              <h1>I tuoi progressi</h1>
              <div className="stats-grid">
                <Stat value={`${progress.completed.length}/${totalLessons}`} label="Lezioni completate" />
                <Stat value={progress.xp} label="Punti esperienza" />
                <Stat value={`${percent}%`} label="Percorso completato" />
              </div>
              <div className="progress-track"><span style={{ width: `${percent}%` }} /></div>
              <p className="muted">I progressi vengono salvati automaticamente nel browser di questo dispositivo.</p>
              <button className="text-button danger" onClick={() => { if (confirm("Vuoi azzerare tutti i progressi salvati su questo dispositivo?")) setProgress({ completed: [], xp: 0 }); }}>Azzera progressi</button>
            </>
          )}

          {page === "ask" && (
            <>
              <p className="eyebrow">GLOSSARIO E AIUTO</p>
              <h1>Chiedi</h1>
              <p className="muted">Questa sezione sarà il glossario tecnico. Per ora trovi alcuni concetti da cui partire.</p>
              <div className="glossary-grid">
                <Glossary title="Fase (L)" text="Conduttore attivo del circuito. La sua identificazione e gestione richiedono procedure di sicurezza." />
                <Glossary title="Neutro (N)" text="Conduttore di circuito, normalmente identificato con il colore blu." />
                <Glossary title="Protezione (PE)" text="Conduttore di protezione, identificato con la combinazione giallo-verde." />
                <Glossary title="Differenziale" text="Dispositivo di protezione che rileva correnti differenziali. Non sostituisce tutte le altre protezioni." />
              </div>
            </>
          )}
          <footer>ELETTICISTA ACADEMY <span>·</span> Progetto didattico gratuito</footer>
        </main>
      </div>
    </div>
  );
}

function ToolCard({ icon, title, description, action, onClick }) {
  return (
    <button className="tool-card" onClick={onClick}>
      <span className="tool-icon">{icon}</span><strong>{title}</strong><span className="tool-description">{description}</span><span className="tool-action">{action} <ChevronRight size={15} /></span>
    </button>
  );
}

function ModuleRow({ module, completed, selected, onClick }) {
  return (
    <button className={`module-row ${selected ? "selected" : ""}`} onClick={onClick}>
      <span className="module-index">{String(module.id).padStart(2, "0")}</span>
      <span className="module-info"><strong>{module.title}</strong><span>{module.description}</span></span>
      <span className="module-count">{completed}/5</span>
      <ChevronRight size={17} />
    </button>
  );
}

function Stat({ value, label }) {
  return <div className="stat-card"><strong>{value}</strong><span>{label}</span></div>;
}

function Glossary({ title, text }) {
  return <article className="glossary-card"><strong>{title}</strong><p>{text}</p></article>;
}
