import React, { useMemo, useState } from 'react';
import { initialEvents, categories } from './events.js';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, Bell, Bookmark, CalendarDays, Check, ChevronDown, Clock3, Compass, Heart, MapPin, Menu, Plus, Search, SlidersHorizontal, Sparkles, Users, X } from './icons.jsx';
import './styles.css';

function App() {
  const [events, setEvents] = useState(initialEvents);
  const [active, setActive] = useState('Everything');
  const [query, setQuery] = useState('');
  const [joined, setJoined] = useState([]);
  const [saved, setSaved] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({ title: '', club: '', cat: 'Community', date: '', time: '', place: '' });

  const visibleEvents = useMemo(() => events.filter(event => (active === 'Everything' || event.cat === active) && `${event.title} ${event.club} ${event.place} ${event.cat}`.toLowerCase().includes(query.toLowerCase())), [events, active, query]);
  const joinedEvents = events.filter(event => joined.includes(event.id));

  function toggleJoin(id) {
    const event = events.find(item => item.id === id);
    const attending = joined.includes(id);
    setJoined(attending ? joined.filter(item => item !== id) : [...joined, id]);
    setNotice(attending ? `You're no longer going to ${event.title}.` : `You're on the list for ${event.title}!`);
    window.setTimeout(() => setNotice(''), 2600);
  }
  function createEvent(e) {
    e.preventDefault();
    const date = form.date ? new Date(`${form.date}T12:00:00`) : new Date();
    const newEvent = { ...form, id: Date.now(), day: date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(), date: date.toLocaleDateString('en-US', { day: '2-digit' }), time: form.time || '12:00 PM', people: 1, color: 'founders', tag: 'New on campus', image: '🎉' };
    setEvents([newEvent, ...events]); setActive('Everything'); setQuery(''); setShowCreate(false);
    setForm({ title: '', club: '', cat: 'Community', date: '', time: '', place: '' });
    setNotice('Your event is live. Let’s get people together!'); window.setTimeout(() => setNotice(''), 2600);
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
      <a href="#home" className="brand"><span className="brand-mark"><span/><span/><span/><span/></span><span>campusly</span></a>
      <div className="campus-select"><div className="campus-avatar">N</div><div className="campus-name"><strong>Northbridge</strong><span>University</span></div><ChevronDown size={15}/></div>
      <div className="side-label">YOUR SPACE</div>
      <nav className="nav-list">
        <a className="nav-link" href="#home" onClick={() => setMobileMenu(false)}><Compass size={18}/> Discover <span className="nav-current"/></a>
        <a className="nav-link" href="#my-events" onClick={() => setMobileMenu(false)}><CalendarDays size={18}/> My events {joined.length > 0 && <span className="nav-count">{joined.length}</span>}</a>
        <button className="nav-link" onClick={() => { setSaved(saved.length ? [] : [1, 2]); setNotice(saved.length ? 'Saved events cleared.' : 'Your saved events are ready to explore.'); window.setTimeout(() => setNotice(''), 2400); }}><Bookmark size={18}/> Saved</button>
      </nav>
      <div className="side-label discover-label">DISCOVER</div>
      <nav className="nav-list">
        <button className="nav-link" onClick={() => setActive('Community')}><Users size={18}/> Clubs & societies</button>
        <button className="nav-link" onClick={() => setActive('Career')}><Sparkles size={18}/> For your career</button>
      </nav>
      <div className="sidebar-spacer"/>
      <div className="invite-card"><div className="invite-icon"><Users size={18}/></div><strong>Better together.</strong><p>Bring your favorite people to Campusly.</p><button onClick={() => { navigator.clipboard?.writeText(window.location.origin); setNotice('Campusly link copied to clipboard!'); window.setTimeout(() => setNotice(''), 2400); }}>Invite a friend <ArrowUpRight size={14}/></button><div className="invite-orbit orbit-one"/><div className="invite-orbit orbit-two"/></div>
      <button className="profile"><div className="profile-avatar">JD</div><div className="profile-name"><strong>Jordan Davis</strong><span>Class of 2027</span></div><ChevronDown size={15}/></button>
    </aside>

    <main className="main-area" id="home">
      <header className="topbar"><button className="mobile-menu" aria-label="Open menu" onClick={() => setMobileMenu(!mobileMenu)}><Menu size={20}/></button><div className="breadcrumb">Northbridge University <span>/</span> <strong>Discover</strong></div><div className="top-actions"><button className="icon-button notification-button" aria-label="Notifications" onClick={() => { setNotice('You’re all caught up. Enjoy your day!'); window.setTimeout(() => setNotice(''), 2400); }}><Bell size={18}/><span/></button><button className="create-button" onClick={() => setShowCreate(true)}><Plus size={17}/> Create event</button></div></header>
      <div className="content-wrap">
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/> YOUR CAMPUS, IN MOTION</div><h1>Make this week<br/> <span>yours.</span></h1><p className="intro">Good people. New things. Your kind of campus.</p></div><div className="welcome-art" aria-hidden="true"><div className="sun-disc"/><div className="shape shape-a"/><div className="shape shape-b"/><div className="shape shape-c"/><div className="art-sticker sticker-one">✳</div><div className="art-sticker sticker-two">↗</div><div className="art-sticker sticker-three">✦</div><div className="art-ring"/><span className="art-word">GO<br/>DO<br/>YOU</span></div></section>
        <section className="feature-row"><div className="feature-card"><div className="feature-copy"><div className="feature-kicker"><Sparkles size={13}/> THIS WEEK ON CAMPUS</div><h2>Find your people.<br/>Find your thing.</h2><p>From first hello to “see you next week.”</p><button className="feature-button" onClick={() => document.getElementById('events').scrollIntoView({ behavior: 'smooth' })}>Explore this week <ArrowRight size={15}/></button></div><div className="feature-collage"><div className="collage-circle"/><div className="collage-ticket ticket-back"><span>FIND<br/>YOUR<br/>PEOPLE</span> <i>✳</i></div><div className="collage-ticket ticket-front"><span>GOOD<br/>THINGS<br/>HAPPEN<br/>HERE.</span><i>↗</i></div><div className="collage-spark">✺</div><span className="collage-caption">NORTHBRIDGE ‘26</span></div></div><aside className="week-card"><div className="week-top"><span>YOUR WEEK</span><span className="week-spark">✳</span></div><div className="week-number">{String(joined.length).padStart(2, '0')}<span> events</span></div><p>{joined.length ? 'On your calendar, and getting better.' : 'A few plans can change everything.'}</p><div className="week-divider"/><div className="week-footer"><div className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>K</i></div><span>{joined.length ? `${joined.length} on your list` : 'Your next favorite thing awaits'}</span></div></aside></section>
        <section className="events-section" id="events"><div className="section-heading"><div><div className="eyebrow section-eyebrow"><span className="eyebrow-line"/> HANDPICKED FOR YOU</div><h2>Happening around <span>campus.</span></h2></div><button className="view-calendar" onClick={() => { setActive('Everything'); setQuery(''); }}>View all <ArrowRight size={15}/></button></div>
          <div className="filter-bar"><div className="category-list" role="tablist">{categories.map(category => <button key={category} role="tab" aria-selected={active === category} className={`category-chip ${active === category ? 'selected' : ''}`} onClick={() => setActive(category)}>{category}</button>)}</div><label className="search-box"><Search size={15}/><input aria-label="Search events" placeholder="Find your next thing" value={query} onChange={e => setQuery(e.target.value)}/><SlidersHorizontal size={15}/></label></div>
          <div className="event-grid">{visibleEvents.map(event => <article className="event-card" key={event.id}><div className={`event-visual ${event.color}`}><div className="event-image-grain"/><div className="date-badge"><strong>{event.date}</strong><span>{event.day}</span></div><span className="event-visual-tag">{event.tag}</span><div className="event-illustration" aria-hidden="true"><span>{event.image}</span><i/><b/></div><button className={`save-button ${saved.includes(event.id) ? 'is-saved' : ''}`} aria-label={saved.includes(event.id) ? 'Remove saved event' : 'Save event'} onClick={() => setSaved(saved.includes(event.id) ? saved.filter(item => item !== event.id) : [...saved, event.id])}><Heart size={16} fill={saved.includes(event.id) ? 'currentColor' : 'none'}/></button></div><div className="event-details"><div className="event-club"><span className={`club-dot ${event.color}`}/>{event.club}</div><h3>{event.title}</h3><div className="event-meta"><span><Clock3 size={13}/>{event.time}</span><span><MapPin size={13}/>{event.place}</span></div><div className="event-footer"><span className="attendee-count"><Users size={14}/>{event.people + (joined.includes(event.id) ? 1 : 0)} going</span><button className={`join-button ${joined.includes(event.id) ? 'joined' : ''}`} onClick={() => toggleJoin(event.id)}>{joined.includes(event.id) ? <><Check size={14}/> Going</> : 'Join in'} </button></div></div></article>)}</div>
          {visibleEvents.length === 0 && <div className="empty-state"><span>✳</span><h3>No plans found. Yet.</h3><p>Try another search or category. Your next favorite thing is out there.</p><button className="create-button" onClick={() => setShowCreate(true)}><Plus size={16}/> Create an event</button></div>}
          <div className="events-bottom"><span>THAT’S WHAT’S HAPPENING.</span><span className="bottom-spark">✳</span><span>MAKE SOMETHING HAPPEN <ArrowUpRight size={12}/></span></div>
        </section>
        <section className="my-events" id="my-events"><div className="my-events-heading"><div><div className="eyebrow section-eyebrow"><span className="eyebrow-line"/> YOUR LINEUP</div><h2>Good plans, <span>coming up.</span></h2></div><span className="lineup-count">{joinedEvents.length} {joinedEvents.length === 1 ? 'PLAN' : 'PLANS'}</span></div>{joinedEvents.length ? <div className="lineup-list">{joinedEvents.map(event => <div className="lineup-item" key={event.id}><div className="lineup-date"><strong>{event.date}</strong><span>{event.day}</span></div><div className="lineup-info"><strong>{event.title}</strong><span><Clock3 size={12}/>{event.time}<i/> <MapPin size={12}/>{event.place}</span></div><button className="lineup-cancel" onClick={() => toggleJoin(event.id)}>Leave event <ArrowUpRight size={13}/></button></div>)}</div> : <div className="empty-lineup"><span className="empty-lineup-icon"><CalendarDays size={19}/></span><p>No events on your list yet. Find a good one up above.</p><button onClick={() => document.getElementById('events').scrollIntoView({ behavior: 'smooth' })}>Browse events <ArrowRight size={13}/></button></div>}</section>
        <footer className="page-footer"><a className="footer-brand" href="#home"><span className="brand-mark"><span/><span/><span/><span/></span>campusly</a><span>Made for the moments between classes.</span><span>NORTHBRIDGE UNIVERSITY · 2026</span></footer>
      </div>
    </main>
    {notice && <div className="toast" role="status"><span><Check size={14}/></span>{notice}</div>}
    {showCreate && <div className="modal-backdrop" onMouseDown={e => { if(e.target === e.currentTarget) setShowCreate(false); }}><form className="create-modal" onSubmit={createEvent}><div className="modal-header"><div><div className="eyebrow"><span className="eyebrow-line"/> YOUR CAMPUS, YOUR CALL</div><h2>Make a little <span>happen.</span></h2></div><button type="button" className="modal-close" aria-label="Close" onClick={() => setShowCreate(false)}><X size={19}/></button></div><label>Event name<input required placeholder="What’s the plan?" value={form.title} onChange={e => setForm({...form, title: e.target.value})}/></label><label>Club or host<input required placeholder="Who’s bringing people together?" value={form.club} onChange={e => setForm({...form, club: e.target.value})}/></label><div className="form-row"><label>Category<select value={form.cat} onChange={e => setForm({...form, cat: e.target.value})}>{categories.slice(1).map(c => <option key={c}>{c}</option>)}</select></label><label>Date<input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}/></label></div><div className="form-row"><label>Start time<input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})}/></label><label>Where<input placeholder="The Quad" value={form.place} onChange={e => setForm({...form, place: e.target.value})}/></label></div><div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setShowCreate(false)}>Maybe later</button><button className="create-button" type="submit"><Plus size={16}/> Put it out there</button></div></form></div>}
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);



