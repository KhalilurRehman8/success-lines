import { useState, useEffect, useRef } from 'react'

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const num = parseInt(target)
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * num))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [start, target, duration])
  return count
}

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

function StatCard({ num, label, suffix = '', inView }) {
  const parsed = parseInt(num)
  const count = useCounter(parsed, 1800, inView)
  return (
    <div className="stat-card">
      <div className="stat-num">{isNaN(parsed) ? num : count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [formStatus, setFormStatus] = useState(null)
  const [openFaq, setOpenFaq] = useState(null)

  const [statsRef, statsInView] = useInView()
  const [heroRef, heroInView] = useInView(0.1)
  const [servRef, servInView] = useInView(0.1)
  const [projRef, projInView] = useInView(0.1)
  const [aboutRef, aboutInView] = useInView(0.1)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['home', 'services', 'projects', 'about', 'contact']
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 120) { setActiveSection(id); break }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormStatus('sending')
    setTimeout(() => setFormStatus('sent'), 1500)
  }

  const services = [
    {
      icon: '🏗️', title: 'Civil Works', id: 'civil',
      desc: 'Infrastructure, roads, utilities, and structural concrete packages built for longevity.',
      items: ['Roads, utilities & infrastructure packages', 'High-accuracy survey & QA checkpoints', 'Phased delivery in live environments']
    },
    {
      icon: '🏢', title: 'Structural Works', id: 'structural',
      desc: 'Technical leadership delivering high-rise, industrial, and complex steel systems.',
      items: ['Design-assist + value engineering partners', 'Complex steel + precast assemblies', 'Digital twins for clash-free execution']
    },
    {
      icon: '🎨', title: 'Finishing Works', id: 'finishing',
      desc: 'Premium interior finishing and façade treatments that elevate every experience.',
      items: ['Luxury hospitality & corporate interiors', 'Façade upgrades with zero downtime', 'White-glove QA, mockups, and samples']
    },
    {
      icon: '⚡', title: 'Electrical Works', id: 'electrical',
      desc: 'Power distribution, lighting design, and critical systems integration.',
      items: ['MV/LV distribution and redundancy', 'Lighting design & smart controls', 'Critical systems testing & commissioning']
    },
    {
      icon: '🌡️', title: 'HVAC & Plumbing', id: 'mep',
      desc: 'High-efficiency MEP solutions optimized for sustainability and performance.',
      items: ['Chilled water, DX, and hybrid systems', 'Sustainable water management programs', 'Predictive maintenance integration']
    },
    {
      icon: '🏭', title: 'Industrial Buildings', id: 'industrial',
      desc: 'Design-build delivery of factories, logistics hubs, and special-purpose facilities.',
      items: ['Greenfield logistics & manufacturing plants', 'Process area fit-outs & commissioning', 'Integrated fire & life-safety systems']
    },
  ]

  const projects = [
    { title: 'Riyadh Logistics Hub', type: 'Industrial / Design-Build', location: 'Riyadh', img: 'https://success-lines.com/uploads/anthony-delanoix-b5POxb2aL9o-unsplash.jpg' },
    { title: 'Neom Executive Residences', type: 'Luxury Residential', location: 'NEOM, Tabuk', img: 'https://success-lines.com/uploads/lycs-architecture-U2BI3GMnSSE-unsplash.jpg' },
    { title: 'Jeddah Aerospace Campus', type: 'Civic / Institutional', location: 'Jeddah', img: 'https://success-lines.com/uploads/israel-andrade-YI_9SivVt_s-unsplash.jpg' },
  ]

  const milestones = [
    { year: '2011', title: 'Foundation', desc: 'Success Lines founded in Riyadh with elite finishing and fit-out squads.' },
    { year: '2015', title: 'Expansion', desc: 'Expanded into structural and civil works across major private developments.' },
    { year: '2019', title: 'MEP Division', desc: 'Launched electromechanical division delivering turnkey MEP for hospitals.' },
    { year: '2023', title: 'Giga-Projects', desc: 'Awarded task-force delivery units for giga-project packages in NEOM.' },
  ]

  const leadership = [
    { name: 'Eng. Faris Al-Mutairi', role: 'Chief Executive Officer', desc: '20+ years overseeing giga-projects and complex aviation, healthcare, and industrial facilities.', img: 'https://success-lines.com/uploads/ej-yao-D46mXLsQRJw-unsplash.jpg' },
    { name: 'Hana Park', role: 'Head of Operations', desc: 'Korean structural specialist leading integrated design reviews, digital QA/QC, and technical governance.', img: 'https://success-lines.com/uploads/conny-schneider-xuTJZ7uD7PI-unsplash.jpg' },
    { name: 'Abdulrahman Saeed', role: 'Director of Operations', desc: 'Specializes in fast-track mobilization, logistics, and task-force delivery for mission-critical assets.', img: 'https://success-lines.com/uploads/samantha-fortney-VqXio0EvV1A-unsplash.jpg' },
  ]

  const faqs = [
    { q: 'How quickly can Success Lines mobilize?', a: 'Task-force delivery units deploy within 72 hours across Saudi Arabia with pre-cleared personnel, equipment, and vendor frameworks.' },
    { q: 'Do you provide design-assist services?', a: 'Yes. Our design office collaborates with concept architects and consultants to deliver value optimization, constructability reviews, and BIM coordination.' },
    { q: 'Can you work within live environments?', a: 'We specialize in phasing plans for hospitals, airports, and retail locations, maintaining uptime while upgrading critical systems.' },
  ]

  const navLinks = ['home', 'services', 'projects', 'about', 'contact']

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --bg: #0B0F1A; --bg2: #111827; --card: #1E2535;
          --gold: #F5A623; --gold2: #FFD166;
          --white: #F8F9FA; --muted: #9CA3AF;
          --border: rgba(245,166,35,0.2);
          --display: 'Barlow Condensed', sans-serif;
          --body: 'Barlow', sans-serif;
          --radius: 12px;
          --trans: all 0.35s cubic-bezier(0.4,0,0.2,1);
        }
        html { scroll-behavior: smooth; }
        body { background: var(--bg); color: var(--white); font-family: var(--body); overflow-x: hidden; }

        /* NAV */
        nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; display: flex; align-items: center; justify-content: space-between; padding: 0 5vw; height: 72px; transition: var(--trans); }
        nav.scrolled { background: rgba(11,15,26,0.96); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); box-shadow: 0 4px 32px rgba(0,0,0,0.4); }
        .logo { font-family: var(--display); font-size: 1.7rem; font-weight: 900; color: var(--white); text-decoration: none; }
        .logo span { color: var(--gold); }
        .nav-links { display: flex; gap: 2.5rem; list-style: none; }
        .nav-links a { text-decoration: none; font-size: 0.83rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); padding-bottom: 4px; border-bottom: 2px solid transparent; transition: var(--trans); }
        .nav-links a:hover, .nav-links a.active { color: var(--white); border-color: var(--gold); }
        .nav-cta { background: var(--gold); color: #0B0F1A; padding: 10px 22px; border-radius: 6px; font-weight: 700; font-size: 0.82rem; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; transition: var(--trans); }
        .nav-cta:hover { background: var(--gold2); transform: translateY(-1px); }
        .burger { display: none; background: none; border: none; color: var(--white); font-size: 1.6rem; cursor: pointer; }
        .mobile-menu { position: fixed; top: 72px; left: 0; right: 0; z-index: 99; background: rgba(11,15,26,0.98); backdrop-filter: blur(12px); display: flex; flex-direction: column; border-bottom: 1px solid var(--border); }
        .mobile-menu a { padding: 1rem 5vw; text-decoration: none; color: var(--muted); font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; font-size: 0.9rem; border-bottom: 1px solid rgba(255,255,255,0.05); transition: var(--trans); }
        .mobile-menu a:hover { color: var(--gold); padding-left: calc(5vw + 8px); }

        /* HERO */
        #home { min-height: 100vh; display: flex; align-items: center; padding: 120px 5vw 80px; position: relative; overflow: hidden; }
        .bg-grid { position: absolute; inset: 0; z-index: -1; background-image: linear-gradient(rgba(245,166,35,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(245,166,35,0.04) 1px, transparent 1px); background-size: 60px 60px; }
        .bg-glow { position: absolute; width: 700px; height: 700px; background: radial-gradient(circle, rgba(245,166,35,0.07) 0%, transparent 70%); right: -150px; top: 50%; transform: translateY(-50%); z-index: -1; }
        .hero-grid { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 4rem; align-items: center; width: 100%; }
        .hero-eyebrow { display: inline-flex; align-items: center; gap: 8px; background: rgba(245,166,35,0.1); border: 1px solid var(--border); padding: 6px 16px; border-radius: 100px; font-size: 0.73rem; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); margin-bottom: 1.5rem; }
        .hero-eyebrow::before { content: ''; width: 6px; height: 6px; background: var(--gold); border-radius: 50%; animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.3} }
        .hero-title { font-family: var(--display); font-size: clamp(2.8rem, 5.5vw, 5rem); font-weight: 900; line-height: 0.96; letter-spacing: -0.01em; margin-bottom: 1.5rem; }
        .hero-title .gold { color: var(--gold); }
        .hero-desc { font-size: 1.05rem; color: var(--muted); line-height: 1.7; margin-bottom: 2rem; max-width: 520px; }
        .hero-actions { display: flex; gap: 1rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
        .btn-primary { background: var(--gold); color: #0B0F1A; padding: 14px 30px; border-radius: 8px; font-weight: 800; font-size: 0.88rem; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; transition: var(--trans); display: inline-flex; align-items: center; gap: 8px; }
        .btn-primary:hover { background: var(--gold2); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(245,166,35,0.35); }
        .btn-outline { border: 1.5px solid rgba(255,255,255,0.25); color: var(--white); padding: 14px 30px; border-radius: 8px; font-weight: 600; font-size: 0.88rem; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none; transition: var(--trans); }
        .btn-outline:hover { border-color: var(--gold); color: var(--gold); transform: translateY(-2px); }
        .hero-tags { display: flex; flex-wrap: wrap; gap: 0.6rem; }
        .hero-tag { background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); padding: 6px 14px; border-radius: 100px; font-size: 0.78rem; color: var(--muted); font-weight: 500; }
        .hero-tag .dot { color: var(--gold); margin-right: 4px; }
        .hero-visual { position: relative; }
        .hero-img-wrap { position: relative; border-radius: 16px; overflow: hidden; aspect-ratio: 4/3; }
        .hero-img-wrap img { width: 100%; height: 100%; object-fit: cover; filter: brightness(0.75); }
        .hero-img-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(11,15,26,0.5), transparent); }
        .hero-badges { position: absolute; bottom: 20px; left: 20px; right: 20px; display: flex; gap: 10px; }
        .hero-badge-pill { background: rgba(11,15,26,0.85); backdrop-filter: blur(8px); border: 1px solid var(--border); border-radius: 100px; padding: 8px 16px; font-size: 0.75rem; font-weight: 700; color: var(--gold); letter-spacing: 0.08em; }
        .aramco-bar { display: flex; align-items: center; gap: 1rem; background: rgba(245,166,35,0.08); border: 1px solid var(--border); border-radius: 10px; padding: 12px 16px; margin-top: 12px; }
        .aramco-bar span { font-size: 0.8rem; color: var(--muted); }
        .aramco-bar strong { color: var(--gold); }

        /* STATS */
        #stats { background: var(--gold); padding: 4rem 5vw; }
        .stats-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: repeat(4,1fr); gap: 2rem; }
        .stat-card { text-align: center; }
        .stat-num { font-family: var(--display); font-size: 3.5rem; font-weight: 900; color: #0B0F1A; line-height: 1; }
        .stat-label { font-size: 0.82rem; font-weight: 700; color: rgba(11,15,26,0.65); margin-top: 5px; letter-spacing: 0.05em; text-transform: uppercase; }

        /* SECTION HEADER */
        .section-header { text-align: center; margin-bottom: 4rem; }
        .section-eyebrow { display: inline-block; font-size: 0.72rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.75rem; }
        .section-title { font-family: var(--display); font-size: clamp(2rem, 4vw, 3rem); font-weight: 900; line-height: 1.05; }
        .section-sub { color: var(--muted); margin-top: 0.75rem; font-size: 1rem; }
        .divider { width: 48px; height: 3px; background: var(--gold); margin: 1.25rem auto 0; }

        /* SERVICES */
        #services { padding: 7rem 5vw; }
        .services-grid { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(3,1fr); gap: 1.75rem; }
        .service-card { background: var(--card); border: 1px solid rgba(255,255,255,0.06); border-radius: var(--radius); padding: 2.25rem; transition: var(--trans); position: relative; overflow: hidden; }
        .service-card::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: var(--gold); transform: scaleX(0); transition: var(--trans); transform-origin: left; }
        .service-card:hover { border-color: var(--border); transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.3); }
        .service-card:hover::after { transform: scaleX(1); }
        .service-num { font-family: var(--display); font-size: 0.72rem; font-weight: 900; letter-spacing: 0.2em; color: var(--gold); opacity: 0.6; margin-bottom: 0.5rem; }
        .service-icon { font-size: 2.2rem; margin-bottom: 1rem; }
        .service-card h3 { font-family: var(--display); font-size: 1.4rem; font-weight: 800; margin-bottom: 0.6rem; }
        .service-card p { color: var(--muted); font-size: 0.88rem; line-height: 1.65; margin-bottom: 1rem; }
        .service-card ul { list-style: none; }
        .service-card li { font-size: 0.82rem; color: var(--muted); padding: 4px 0; display: flex; align-items: flex-start; gap: 8px; }
        .check { color: var(--gold); font-size: 0.7rem; margin-top: 2px; }

        /* PROJECTS */
        #projects { padding: 7rem 5vw; background: var(--bg2); }
        .projects-grid { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(3,1fr); gap: 1.5rem; }
        .project-card { background: var(--card); border: 1px solid rgba(255,255,255,0.06); border-radius: var(--radius); overflow: hidden; transition: var(--trans); }
        .project-card:hover { transform: translateY(-4px); border-color: var(--border); box-shadow: 0 12px 32px rgba(0,0,0,0.3); }
        .project-img { aspect-ratio: 16/10; overflow: hidden; }
        .project-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; filter: brightness(0.8); }
        .project-card:hover .project-img img { transform: scale(1.05); }
        .project-body { padding: 1.5rem; }
        .project-badge { display: inline-block; background: rgba(245,166,35,0.12); color: var(--gold); font-size: 0.7rem; font-weight: 800; letter-spacing: 0.12em; text-transform: uppercase; padding: 4px 12px; border-radius: 100px; margin-bottom: 0.75rem; }
        .project-body h3 { font-family: var(--display); font-size: 1.2rem; font-weight: 800; margin-bottom: 0.5rem; }
        .project-body p { font-size: 0.8rem; color: var(--muted); }

        /* ABOUT */
        #about { padding: 7rem 5vw; }
        .about-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; align-items: start; }
        .about-left h2 { font-family: var(--display); font-size: clamp(2rem,4vw,2.8rem); font-weight: 900; line-height: 1.05; margin-bottom: 1.25rem; }
        .about-left h2 .gold { color: var(--gold); }
        .about-left p { color: var(--muted); line-height: 1.75; margin-bottom: 1rem; font-size: 0.95rem; }
        .values-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2rem; }
        .value-item { background: var(--card); border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 1.25rem; }
        .value-item h4 { font-family: var(--display); font-weight: 800; font-size: 1rem; color: var(--gold); margin-bottom: 4px; }
        .value-item p { font-size: 0.82rem; color: var(--muted); margin: 0; }

        /* MILESTONES */
        .milestones { margin-top: 2rem; }
        .milestone { display: flex; gap: 1.25rem; margin-bottom: 1.5rem; position: relative; }
        .milestone::before { content: ''; position: absolute; left: 28px; top: 44px; bottom: -16px; width: 1px; background: var(--border); }
        .milestone:last-child::before { display: none; }
        .ms-year { width: 56px; flex-shrink: 0; }
        .ms-dot { width: 56px; height: 56px; background: rgba(245,166,35,0.1); border: 2px solid var(--border); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-family: var(--display); font-weight: 900; font-size: 0.85rem; color: var(--gold); }
        .ms-content h4 { font-family: var(--display); font-weight: 800; font-size: 1rem; margin-bottom: 4px; padding-top: 12px; }
        .ms-content p { font-size: 0.84rem; color: var(--muted); line-height: 1.55; }

        /* LEADERSHIP */
        #leadership { padding: 5rem 5vw; background: var(--bg2); }
        .leadership-grid { max-width: 1000px; margin: 0 auto; display: grid; grid-template-columns: repeat(3,1fr); gap: 1.5rem; }
        .leader-card { background: var(--card); border: 1px solid rgba(255,255,255,0.06); border-radius: var(--radius); overflow: hidden; transition: var(--trans); }
        .leader-card:hover { border-color: var(--border); transform: translateY(-3px); }
        .leader-img { aspect-ratio: 1; overflow: hidden; }
        .leader-img img { width: 100%; height: 100%; object-fit: cover; filter: grayscale(30%); transition: filter 0.3s; }
        .leader-card:hover .leader-img img { filter: grayscale(0%); }
        .leader-body { padding: 1.25rem; }
        .leader-body h3 { font-family: var(--display); font-size: 1.1rem; font-weight: 800; margin-bottom: 3px; }
        .leader-role { font-size: 0.75rem; font-weight: 700; color: var(--gold); letter-spacing: 0.1em; text-transform: uppercase; margin-bottom: 0.6rem; }
        .leader-body p { font-size: 0.82rem; color: var(--muted); line-height: 1.55; }

        /* FAQ */
        #faq { padding: 5rem 5vw; }
        .faq-inner { max-width: 800px; margin: 0 auto; }
        .faq-item { border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; margin-bottom: 1rem; overflow: hidden; }
        .faq-q { width: 100%; background: var(--card); border: none; color: var(--white); padding: 1.25rem 1.5rem; text-align: left; font-family: var(--body); font-size: 0.95rem; font-weight: 600; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 1rem; transition: var(--trans); }
        .faq-q:hover { background: #252d40; }
        .faq-icon { color: var(--gold); font-size: 1.2rem; flex-shrink: 0; transition: transform 0.3s; }
        .faq-icon.open { transform: rotate(45deg); }
        .faq-a { background: var(--card); padding: 0 1.5rem 1.25rem; color: var(--muted); font-size: 0.9rem; line-height: 1.7; }

        /* CONTACT */
        #contact { padding: 7rem 5vw; background: var(--bg2); }
        .contact-inner { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1.4fr; gap: 5rem; align-items: start; }
        .contact-left h2 { font-family: var(--display); font-size: clamp(2rem,4vw,2.8rem); font-weight: 900; line-height: 1.05; margin-bottom: 1rem; }
        .contact-left h2 .gold { color: var(--gold); }
        .contact-left > p { color: var(--muted); line-height: 1.7; margin-bottom: 2.5rem; font-size: 0.95rem; }
        .info-item { display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: flex-start; }
        .info-icon { width: 44px; height: 44px; flex-shrink: 0; background: rgba(245,166,35,0.1); border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; }
        .info-item h4 { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); margin-bottom: 4px; }
        .info-item p { color: var(--muted); font-size: 0.9rem; margin: 0; }
        .contact-form { display: flex; flex-direction: column; gap: 1rem; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-group label { font-size: 0.75rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
        .form-group input, .form-group select, .form-group textarea { background: #1a2236; border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 13px 16px; color: var(--white); font-family: var(--body); font-size: 0.9rem; transition: var(--trans); outline: none; resize: none; }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--gold); box-shadow: 0 0 0 3px rgba(245,166,35,0.1); }
        .form-group select option { background: var(--card); }
        .submit-btn { background: var(--gold); color: #0B0F1A; padding: 15px 32px; border-radius: 8px; font-weight: 800; font-size: 0.9rem; letter-spacing: 0.08em; text-transform: uppercase; border: none; cursor: pointer; transition: var(--trans); margin-top: 0.5rem; display: flex; align-items: center; justify-content: center; gap: 8px; }
        .submit-btn:hover { background: var(--gold2); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(245,166,35,0.35); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .form-success { background: rgba(34,197,94,0.1); border: 1px solid rgba(34,197,94,0.3); border-radius: 8px; padding: 1rem 1.5rem; color: #86efac; font-size: 0.9rem; font-weight: 600; }

        /* FOOTER */
        footer { background: #060910; padding: 3.5rem 5vw 2rem; border-top: 1px solid rgba(255,255,255,0.06); }
        .footer-inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem; padding-bottom: 2.5rem; border-bottom: 1px solid rgba(255,255,255,0.06); }
        .footer-brand p { color: var(--muted); font-size: 0.86rem; line-height: 1.7; max-width: 280px; margin-top: 1rem; }
        .footer-socials { display: flex; gap: 0.75rem; margin-top: 1.25rem; }
        .social-link { width: 36px; height: 36px; background: var(--card); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; display: flex; align-items: center; justify-content: center; text-decoration: none; font-size: 0.9rem; transition: var(--trans); }
        .social-link:hover { border-color: var(--border); background: rgba(245,166,35,0.1); }
        .footer-col h5 { font-family: var(--display); font-weight: 800; font-size: 0.8rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--white); margin-bottom: 1.25rem; }
        .footer-col a { display: block; color: var(--muted); text-decoration: none; font-size: 0.86rem; margin-bottom: 0.6rem; transition: var(--trans); }
        .footer-col a:hover { color: var(--gold); padding-left: 4px; }
        .footer-bottom { max-width: 1200px; margin: 2rem auto 0; display: flex; justify-content: space-between; align-items: center; font-size: 0.78rem; color: var(--muted); }

        /* ANIMATIONS */
        .fade-in { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .fade-in.visible { opacity: 1; transform: none; }
        .fade-in:nth-child(2) { transition-delay: 0.1s; }
        .fade-in:nth-child(3) { transition-delay: 0.2s; }
        .fade-in:nth-child(4) { transition-delay: 0.3s; }
        .fade-in:nth-child(5) { transition-delay: 0.4s; }
        .fade-in:nth-child(6) { transition-delay: 0.5s; }

        /* RESPONSIVE */
        @media (max-width: 1024px) {
          .services-grid { grid-template-columns: repeat(2,1fr); }
          .footer-inner { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 900px) {
          .nav-links, .nav-cta { display: none; }
          .burger { display: block; }
          .hero-grid, .about-inner, .contact-inner { grid-template-columns: 1fr; gap: 3rem; }
          .projects-grid, .leadership-grid { grid-template-columns: 1fr 1fr; }
          .stats-inner { grid-template-columns: repeat(2,1fr); }
          .form-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .services-grid, .projects-grid, .leadership-grid, .values-grid { grid-template-columns: 1fr; }
          .footer-inner { grid-template-columns: 1fr; gap: 2rem; }
          .footer-bottom { flex-direction: column; gap: 0.5rem; text-align: center; }
          .hero-actions { flex-direction: column; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className={scrolled ? 'scrolled' : ''}>
        <a href="#home" className="logo">Success<span>Lines</span></a>
        <ul className="nav-links">
          {navLinks.map(l => (
            <li key={l}><a href={`#${l}`} className={activeSection === l ? 'active' : ''}>{l.charAt(0).toUpperCase() + l.slice(1)}</a></li>
          ))}
        </ul>
        <a href="#contact" className="nav-cta">Get a Quote</a>
        <button className="burger" onClick={() => setMenuOpen(m => !m)}>{menuOpen ? '✕' : '☰'}</button>
      </nav>
      {menuOpen && (
        <div className="mobile-menu">
          {navLinks.map(l => <a key={l} href={`#${l}`} onClick={() => setMenuOpen(false)}>{l.charAt(0).toUpperCase() + l.slice(1)}</a>)}
          <a href="#contact" onClick={() => setMenuOpen(false)} style={{ color: 'var(--gold)' }}>Get a Quote →</a>
        </div>
      )}

      {/* HERO */}
      <section id="home" ref={heroRef}>
        <div className="bg-grid" />
        <div className="bg-glow" />
        <div className="hero-grid">
          <div className={`fade-in ${heroInView ? 'visible' : ''}`}>
            <div className="hero-eyebrow">Success Lines Excellence</div>
            <h1 className="hero-title">
              Building the<br />Kingdom's Most<br /><span className="gold">Trusted Assets</span>
            </h1>
            <p className="hero-desc">
              Civil, structural, and electromechanical delivery orchestrated through regional command centers. Precision, speed, and uncompromising safety from concept to commissioning.
            </p>
            <div className="hero-actions">
              <a href="#services" className="btn-primary">Explore Services →</a>
              <a href="#projects" className="btn-outline">View Portfolio</a>
            </div>
            <div className="hero-tags">
              {['ISO 9001 Certified', '72hr Rapid Deployment', 'SASO Compliant', 'Aramco Approved Vendor'].map((t, i) => (
                <span key={i} className="hero-tag"><span className="dot">●</span>{t}</span>
              ))}
            </div>
          </div>
          <div className={`hero-visual fade-in ${heroInView ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="hero-img-wrap">
              <img src="https://success-lines.com/uploads/Riyadh-landscape.jpg" alt="Riyadh skyline" onError={e => { e.target.style.display='none' }} />
              <div className="hero-img-overlay" />
              <div className="hero-badges">
                <span className="hero-badge-pill">🏗️ Civil Works</span>
                <span className="hero-badge-pill">⚡ MEP</span>
                <span className="hero-badge-pill">🎨 Finishing</span>
              </div>
            </div>
            <div className="aramco-bar">
              <span>🤝</span>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--muted)', letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 700 }}>Saudi Aramco</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--white)' }}>Approved Vendor · <strong style={{ color: 'var(--gold)' }}>ID: 10119513</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section id="stats" ref={statsRef}>
        <div className="stats-inner">
          <StatCard num="1200000" suffix="m²" label="Built-Up Area Delivered" inView={statsInView} />
          <StatCard num="24" suffix="+" label="Active Mega Projects" inView={statsInView} />
          <StatCard num="480" suffix="+" label="Specialists" inView={statsInView} />
          <StatCard num="99" suffix=".7%" label="On-Time Delivery Rate" inView={statsInView} />
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" ref={servRef}>
        <div className={`section-header fade-in ${servInView ? 'visible' : ''}`}>
          <div className="section-eyebrow">Disciplines</div>
          <h2 className="section-title">Premium Delivery Across Every<br />Construction Discipline</h2>
          <div className="divider" />
          <p className="section-sub">Each service is led by discipline experts, digital controls, and a dedicated quality office</p>
        </div>
        <div className="services-grid">
          {services.map((s, i) => (
            <div key={i} className={`service-card fade-in ${servInView ? 'visible' : ''}`} id={s.id}>
              <div className="service-num">0{i + 1}</div>
              <div className="service-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.items.map((item, j) => <li key={j}><span className="check">▸</span>{item}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" ref={projRef}>
        <div className={`section-header fade-in ${projInView ? 'visible' : ''}`}>
          <div className="section-eyebrow">Flagship Projects</div>
          <h2 className="section-title">Excellence Delivered<br />Across the Kingdom</h2>
          <div className="divider" />
          <p className="section-sub">From giga-projects to private developments — build certainty, every time</p>
        </div>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div key={i} className={`project-card fade-in ${projInView ? 'visible' : ''}`}>
              <div className="project-img">
                <img src={p.img} alt={p.title} onError={e => { e.target.parentElement.style.background = 'var(--card)' }} />
              </div>
              <div className="project-body">
                <div className="project-badge">{p.type}</div>
                <h3>{p.title}</h3>
                <p>📍 {p.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" ref={aboutRef}>
        <div className="about-inner">
          <div className={`about-left fade-in ${aboutInView ? 'visible' : ''}`}>
            <div className="section-eyebrow">About Success Lines</div>
            <h2>Integrated Construction Leadership<br />Across <span className="gold">Saudi Arabia</span></h2>
            <p>Success Lines Ltd delivers integrated construction solutions across civil works, finishing, and electromechanical disciplines with a task-force execution model.</p>
            <p>We blend Korean quality benchmarks with deep Saudi market knowledge. From civil and structural systems to electromechanical integration, we mobilize elite teams, digital project controls, and uncompromising safety programs to deliver mission-critical assets.</p>
            <p>Founded in 2009, our three regional command centers orchestrate logistics, workforce, and QA in real time — ensuring zero surprises from kickoff to handover.</p>
            <div className="values-grid">
              {[
                { title: 'Precision', desc: 'Every detail matters. We deliver with millimeter accuracy.' },
                { title: 'Partnership', desc: 'Your success is our success. We are invested in outcomes.' },
                { title: 'Excellence', desc: 'Korean quality standards meet Saudi expertise.' },
                { title: 'Innovation', desc: 'Digital twins, BIM coordination, and smart construction.' },
              ].map((v, i) => (
                <div key={i} className="value-item">
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={`fade-in ${aboutInView ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <div className="section-eyebrow">Milestones</div>
            <div style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', fontWeight: 900, marginBottom: '2rem' }}>A Decade of<br /><span style={{ color: 'var(--gold)' }}>Precision-Led Growth</span></div>
            <div className="milestones">
              {milestones.map((m, i) => (
                <div key={i} className="milestone">
                  <div className="ms-year"><div className="ms-dot">{m.year}</div></div>
                  <div className="ms-content">
                    <h4>{m.title}</h4>
                    <p>{m.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section id="leadership">
        <div className="section-header">
          <div className="section-eyebrow">Leadership</div>
          <h2 className="section-title">Specialists Leading Every Discipline</h2>
          <div className="divider" />
        </div>
        <div className="leadership-grid">
          {leadership.map((l, i) => (
            <div key={i} className="leader-card">
              <div className="leader-img">
                <img src={l.img} alt={l.name} />
              </div>
              <div className="leader-body">
                <h3>{l.name}</h3>
                <div className="leader-role">{l.role}</div>
                <p>{l.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <div className="section-header">
          <div className="section-eyebrow">FAQ</div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="divider" />
        </div>
        <div className="faq-inner">
          {faqs.map((f, i) => (
            <div key={i} className="faq-item">
              <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {f.q}
                <span className={`faq-icon ${openFaq === i ? 'open' : ''}`}>+</span>
              </button>
              {openFaq === i && <div className="faq-a">{f.a}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-inner">
          <div className="contact-left">
            <div className="section-eyebrow">Get in Touch</div>
            <h2>Ready to Start Your <span className="gold">Next Project?</span></h2>
            <p>Success Lines mobilizes immediately to drive certainty for your critical developments. Our team responds within 24 hours.</p>
            <div className="info-item">
              <div className="info-icon">📞</div>
              <div><h4>Phone</h4><p>+966-598-223194</p></div>
            </div>
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div><h4>Email</h4><p>info@success-lines.com</p></div>
            </div>
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div><h4>Office</h4><p>Riyadh, Kingdom of Saudi Arabia</p></div>
            </div>
            <div className="info-item">
              <div className="info-icon">⚡</div>
              <div><h4>Mobilization</h4><p>72-hour rapid deployment across Saudi Arabia</p></div>
            </div>
          </div>
          <div>
            {formStatus === 'sent' ? (
              <div className="form-success">✅ Message received! We'll be in touch within 24 hours.</div>
            ) : (
              <div className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" placeholder="Ahmed Al-Rashidi" value={formData.name} onChange={e => setFormData(d => ({ ...d, name: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="ahmed@company.com" value={formData.email} onChange={e => setFormData(d => ({ ...d, email: e.target.value }))} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" placeholder="+966 5X XXX XXXX" value={formData.phone} onChange={e => setFormData(d => ({ ...d, phone: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Service Required</label>
                    <select value={formData.service} onChange={e => setFormData(d => ({ ...d, service: e.target.value }))}>
                      <option value="">Select a service…</option>
                      <option>Civil Works</option>
                      <option>Structural Works</option>
                      <option>Finishing Works</option>
                      <option>Electrical Works</option>
                      <option>HVAC & Plumbing</option>
                      <option>Industrial Buildings</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Project Details</label>
                  <textarea rows="5" placeholder="Describe your project scope, location, and timeline…" value={formData.message} onChange={e => setFormData(d => ({ ...d, message: e.target.value }))} />
                </div>
                <button className="submit-btn" disabled={formStatus === 'sending'} onClick={handleSubmit}>
                  {formStatus === 'sending' ? '⏳ Sending…' : 'Request a Quote →'}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#home" className="logo">Success<span style={{ color: 'var(--gold)' }}>Lines</span></a>
            <p>Success Lines Ltd delivers integrated construction, structural, and electromechanical solutions across Saudi Arabia with uncompromising quality, safety, and speed.</p>
            <div className="footer-socials">
              <a href="https://www.linkedin.com/company/success-lines" target="_blank" rel="noreferrer" className="social-link">in</a>
              <a href="https://www.instagram.com/successlines" target="_blank" rel="noreferrer" className="social-link">ig</a>
            </div>
          </div>
          <div className="footer-col">
            <h5>Company</h5>
            <a href="#about">About Us</a>
            <a href="#leadership">Leadership</a>
            <a href="#contact">Careers</a>
          </div>
          <div className="footer-col">
            <h5>Services</h5>
            <a href="#services">Civil Works</a>
            <a href="#services">Structural Works</a>
            <a href="#services">MEP & Electromechanical</a>
            <a href="#services">Industrial Projects</a>
          </div>
          <div className="footer-col">
            <h5>Contact</h5>
            <a href="tel:+966598223194">+966-598-223194</a>
            <a href="mailto:info@success-lines.com">info@success-lines.com</a>
            <a href="#contact">Riyadh, Saudi Arabia</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Success Lines Ltd. All rights reserved.</span>
          <span>Crafted for excellence across Saudi Arabia 🇸🇦</span>
        </div>
      </footer>
    </>
  )
}