'use client';
import { useEffect, useMemo, useState } from 'react';

const skills = [
  ['Web development', 'Tech', 'Build pages with HTML, CSS and JavaScript, then put them online.'],
  ['Public speaking', 'Communication', 'Structure a talk and deliver it calmly to a room.'],
  ['Graphic design', 'Creative', 'Make posters and logos using layout, colour and type.'],
  ['Video editing', 'Creative', 'Cut clips, fix audio and add captions that keep people watching.'],
  ['Photography', 'Creative', 'Frame a shot and use light well, even on a phone.'],
  ['Spoken English', 'Communication', 'Practise everyday conversation and interview answers.'],
  ['Data analysis', 'Tech', 'Turn spreadsheets into charts and clear answers.'],
  ['Guitar basics', 'Music', 'Learn chords, strumming and your first full song.'],
];
const categories = ['All', ...new Set(skills.map((s) => s[1]))];
const empty = { name: '', teach: '', learn: '' };
const STORAGE_KEY = 'skillswap-submissions-v1';

function csvCell(value) {
  return `"${String(value ?? '').replaceAll('"', '""')}"`;
}

export default function Home() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [form, setForm] = useState(empty);
  const [done, setDone] = useState(null);
  const [error, setError] = useState('');
  const [submissions, setSubmissions] = useState([]);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) setSubmissions(saved);
    } catch {
      setError('Saved swaps could not be loaded from this browser.');
    }
    setStorageReady(true);
  }, []);

  const shown = useMemo(() => skills.filter(([name, cat, description]) =>
    (category === 'All' || cat === category) &&
    `${name} ${cat} ${description}`.toLowerCase().includes(query.trim().toLowerCase())
  ), [category, query]);

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setDone(null);
    setError('');
  };

  const pick = (key, value) => {
    update(key, value);
    document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
  };

  const submit = (e) => {
    e.preventDefault();
    const clean = {
      name: form.name.trim(),
      teach: form.teach.trim(),
      learn: form.learn.trim(),
    };
    if (!clean.name || !clean.teach || !clean.learn) {
      setError('Please complete all three fields before submitting.');
      return;
    }
    if (clean.teach.toLowerCase() === clean.learn.toLowerCase()) {
      setError('Choose two different skills so you can make a swap.');
      return;
    }

    const record = {
      ...clean,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      submittedAt: new Date().toISOString(),
    };
    const next = [record, ...submissions];
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSubmissions(next);
      setDone(record);
      setForm(empty);
      setError('');
    } catch {
      setError('Your browser could not save this swap. Check available storage and try again.');
    }
  };

  const downloadSubmissions = () => {
    const headers = ['Name', 'Can teach', 'Wants to learn', 'Submitted at'];
    const rows = submissions.map((item) => [item.name, item.teach, item.learn, item.submittedAt]);
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\r\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'skillswap-submissions.csv';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const clearSubmissions = () => {
    if (!window.confirm('Delete all swaps saved in this browser? This cannot be undone.')) return;
    window.localStorage.removeItem(STORAGE_KEY);
    setSubmissions([]);
    setDone(null);
  };

  return (
    <>
      <nav className="glass">
        <a href="#top" className="logo">SkillSwap<span className="logo-dot">.</span></a>
        <div><a href="#skills">Explore skills</a><a href="#join">Join the swap</a></div>
      </nav>
      <main id="top">
        <header className="hero">
          <div>
            <span className="eyebrow">A community built on sharing</span>
            <h1>Teach what you know. <em>Learn what you don’t.</em></h1>
            <p>SkillSwap helps students trade skills with each other. No fees: share what you’re good at and get help with something new. Everyone has something worth teaching.</p>
            <div className="hero-actions">
              <a href="#skills" className="btn">Find a skill <span aria-hidden="true">↗</span></a>
              <a href="#join" className="text-link">Offer a skill</a>
            </div>
            <div className="hero-note"><span className="note-mark"></span> Learn together. Grow together.</div>
          </div>
          <div className="swap" aria-label="Example skill exchange">
            <div className="glass tile a"><small><span className="avatar">A</span> Aarav teaches</small><b>Video editing</b><span className="tile-tag">Creative skills</span></div>
            <span className="swap-symbol" aria-hidden="true">⇄</span>
            <div className="glass tile b"><small><span className="avatar avatar-teal">M</span> Meera teaches</small><b>Public speaking</b><span className="tile-tag">Communication</span></div>
          </div>
        </header>

        <section id="skills" className="skills-section">
          <div className="section-heading">
            <div><span className="eyebrow">Find your next skill</span><h2>Skills you can swap<span className="logo-dot">.</span></h2></div>
            <p>Curious about something? Find someone who can show you the ropes.</p>
          </div>
          <div className="search-row">
            <label className="search-box"><span aria-hidden="true">⌕</span><input type="search" aria-label="Search skills" placeholder="Search a skill or topic..." value={query} onChange={(e) => setQuery(e.target.value)} /></label>
            <span className="result-count">{shown.length} {shown.length === 1 ? 'skill' : 'skills'} to explore</span>
          </div>
          <div className="chips" aria-label="Filter by category">
            {categories.map((c) => <button type="button" key={c} aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}
          </div>
          <div className="grid">
            {shown.map(([name, cat, description], index) => (
              <article key={name} className={`glass card ${cat}`}>
                <div className="card-topline"><span className="card-number">0{index + 1}</span><span className="category-label">{cat}</span></div>
                <h3>{name}</h3>
                <p>{description}</p>
                <div className="actions">
                  <button type="button" onClick={() => pick('learn', name)}>I want to learn <span aria-hidden="true">↗</span></button>
                  <button type="button" className="teach-button" onClick={() => pick('teach', name)}>I can teach</button>
                </div>
              </article>
            ))}
          </div>
          {!shown.length && <div className="empty-state"><span>✳</span><p>No skills match that search yet.</p><button type="button" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>}
        </section>

        <section id="join" className="glass join">
          <div className="join-intro">
            <span className="eyebrow">Your turn to share</span>
            <h2>Make a little <em>skill magic.</em></h2>
            <p>Tell the community what you can teach and what you’re excited to learn. Your swap will be saved in this browser.</p>
            <div className="join-stat"><strong>{submissions.length.toString().padStart(2, '0')}</strong><span>{submissions.length === 1 ? 'swap submitted' : 'swaps submitted'}<br />on this device</span></div>
          </div>
          <div className="form-wrap">
            <form onSubmit={submit}>
              <label>Your name<input name="name" autoComplete="name" placeholder="e.g. Sam Taylor" value={form.name} maxLength={60} onChange={(e) => update('name', e.target.value)} required /></label>
              <label>A skill you can teach<input name="teach" list="skill-list" placeholder="e.g. Graphic design" value={form.teach} maxLength={60} onChange={(e) => update('teach', e.target.value)} required /></label>
              <label>A skill you want to learn<input name="learn" list="skill-list" placeholder="e.g. Public speaking" value={form.learn} maxLength={60} onChange={(e) => update('learn', e.target.value)} required /></label>
              <datalist id="skill-list">{skills.map(([name]) => <option key={name} value={name} />)}</datalist>
              {error && <p className="form-error" role="alert">{error}</p>}
              <button className="btn submit-btn" type="submit">Submit my swap <span aria-hidden="true">↗</span></button>
              <p className="privacy-note"><span aria-hidden="true">◈</span> Your entries stay in this browser. No account needed.</p>
            </form>
            {done && <div className="success-message" role="status"><span className="success-icon">✓</span><div><strong>You’re on the swap list, {done.name}!</strong><p>You can teach {done.teach} and want to learn {done.learn}. Your submission has been saved on this device.</p></div></div>}
          </div>
        </section>

        <section className="submissions-section">
          <div className="submission-heading"><div><span className="eyebrow">Your activity</span><h2>Recent swaps</h2></div>
            {submissions.length > 0 && <div className="submission-tools"><button type="button" onClick={downloadSubmissions}>↓ Export CSV</button><button type="button" className="clear-button" onClick={clearSubmissions}>Clear</button></div>}
          </div>
          {!storageReady ? <p className="muted">Loading saved swaps…</p> : submissions.length === 0 ? <p className="muted">Your submitted swaps will appear here after you join.</p> :
            <div className="submission-list">{submissions.slice(0, 5).map((item) => <article className="glass submission-item" key={item.id}><div className="submission-avatar">{item.name.slice(0, 1).toUpperCase()}</div><div className="submission-person"><strong>{item.name}</strong><span>Can teach <b>{item.teach}</b></span></div><span className="submission-arrow">⇄</span><div className="submission-person wants"><span>Wants to learn</span><b>{item.learn}</b></div><time dateTime={item.submittedAt}>{new Date(item.submittedAt).toLocaleDateString()}</time></article>)}</div>
          }
          {submissions.length > 5 && <p className="muted">Showing the 5 most recent swaps. Export the CSV to see all {submissions.length} submissions.</p>}
        </section>
      </main>
      <footer><a href="#top" className="logo">SkillSwap<span className="logo-dot">.</span></a><span>Made for curious minds. © {new Date().getFullYear()}</span><a href="#top">Back to top ↑</a></footer>
    </>
  );
}
