import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    const shapes = document.querySelectorAll('.shape');
    let ticking = false;
    function updateParallax() {
      const scrollY = window.scrollY;
      shapes.forEach(shape => {
        const speed = parseFloat(shape.dataset.speed) || 0.2;
        const offset = scrollY * speed;
        shape.style.transform = `translateY(${offset}px) rotate(${offset * 0.05}deg)`;
      });
      ticking = false;
    }
    
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const revealTargets = document.querySelectorAll('.n-card');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity .6s ease, transform .6s ease';
      io.observe(el);
    });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealTargets.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.transition = 'none';
      });
    }

    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let interactiveElements = [];
    
    const onHoverEnter = () => document.getElementById('cursorRing')?.classList.add('hovering');
    const onHoverLeave = () => document.getElementById('cursorRing')?.classList.remove('hovering');

    if (!isTouch && !reducedMotion) {
      document.body.classList.add('custom-cursor-active');
      const dot = document.getElementById('cursorDot');
      const ring = document.getElementById('cursorRing');

      let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
      let ringX = mouseX, ringY = mouseY;

      const onMouseMove = (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (dot) {
          dot.style.left = mouseX + 'px';
          dot.style.top = mouseY + 'px';
        }
      };

      const animateRing = () => {
        ringX += (mouseX - ringX) * 0.22;
        ringY += (mouseY - ringY) * 0.22;
        if (ring) {
          ring.style.left = ringX + 'px';
          ring.style.top = ringY + 'px';
        }
        animationFrameId = requestAnimationFrame(animateRing);
      };
      animateRing();

      const onMouseDown = () => ring?.classList.add('clicking');
      const onMouseUp = () => ring?.classList.remove('clicking');
      
      const onMouseLeave = () => {
        if (dot) dot.style.opacity = '0';
        if (ring) ring.style.opacity = '0';
      };
      
      const onMouseEnter = () => {
        if (dot) dot.style.opacity = '1';
        if (ring) ring.style.opacity = '0.9';
      };

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mousedown', onMouseDown);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('mouseleave', onMouseLeave);
      window.addEventListener('mouseenter', onMouseEnter);

      const interactiveSelectors = 'a, button, .chip, .n-card, .contact-chip';
      interactiveElements = document.querySelectorAll(interactiveSelectors);

      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', onHoverEnter);
        el.addEventListener('mouseleave', onHoverLeave);
      });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', onHoverEnter);
        el.removeEventListener('mouseleave', onHoverLeave);
      });
    };
  }, []);

  return (
    <>
      <div className="cursor-ring" id="cursorRing"></div>
      <div className="cursor-dot" id="cursorDot"></div>

      <div className="grid-lines"></div>
      <div className="bg-shapes" id="bgShapes">
        <div className="shape" data-speed="0.15" style={{ top: '8%', left: '4%' }}>
          <svg width="70" height="70" viewBox="0 0 70 70">
            <rect x="5" y="5" width="60" height="60" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="3" transform="rotate(12 35 35)" />
          </svg>
        </div>
        <div className="shape" data-speed="0.35" style={{ top: '22%', right: '8%' }}>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle cx="45" cy="45" r="38" fill="var(--pastel)" stroke="var(--ink)" strokeWidth="3" />
          </svg>
        </div>
        <div className="shape" data-speed="0.25" style={{ top: '48%', left: '2%' }}>
          <svg width="60" height="60" viewBox="0 0 60 60">
            <polygon points="30,4 56,50 4,50" fill="var(--sky)" stroke="var(--ink)" strokeWidth="3" />
          </svg>
        </div>
        <div className="shape" data-speed="0.4" style={{ top: '65%', right: '5%' }}>
          <svg width="50" height="50" viewBox="0 0 50 50">
            <rect x="4" y="4" width="42" height="42" fill="none" stroke="var(--ink)" strokeWidth="3" transform="rotate(20 25 25)" />
          </svg>
        </div>
        <div className="shape" data-speed="0.2" style={{ top: '85%', left: '12%' }}>
          <svg width="55" height="55" viewBox="0 0 55 55">
            <circle cx="27" cy="27" r="22" fill="none" stroke="var(--royal)" strokeWidth="3" strokeDasharray="6 6" />
          </svg>
        </div>
        <div className="shape" data-speed="0.3" style={{ top: '105%', right: '15%' }}>
          <svg width="65" height="65" viewBox="0 0 65 65">
            <rect x="5" y="5" width="55" height="55" fill="var(--yellow)" stroke="var(--ink)" strokeWidth="3" transform="rotate(-8 32 32)" />
          </svg>
        </div>
        <div className="shape" data-speed="0.18" style={{ top: '130%', left: '6%' }}>
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="var(--sky)" stroke="var(--ink)" strokeWidth="3" />
          </svg>
        </div>
        <div className="shape" data-speed="0.28" style={{ top: '155%', right: '6%' }}>
          <svg width="60" height="60" viewBox="0 0 60 60">
            <polygon points="30,4 56,50 4,50" fill="var(--pastel)" stroke="var(--ink)" strokeWidth="3" transform="rotate(180 30 30)" />
          </svg>
        </div>
      </div>

      <nav>
        <div className="nav-inner">
          <a href="#top" className="logo">RV.</a>
          <button 
            className="nav-toggle" 
            id="navToggle" 
            aria-label="Toggle menu"
            onClick={() => setIsNavOpen(!isNavOpen)}
          >
            ☰
          </button>
          <ul className={`nav-links ${isNavOpen ? 'open' : ''}`} id="navLinks">
            <li><a href="#education" onClick={() => setIsNavOpen(false)}>Education</a></li>
            <li><a href="#skills" onClick={() => setIsNavOpen(false)}>Skills</a></li>
            <li><a href="#experience" onClick={() => setIsNavOpen(false)}>Experience</a></li>
            <li><a href="#projects" onClick={() => setIsNavOpen(false)}>Projects</a></li>
            <li><a href="#more" onClick={() => setIsNavOpen(false)}>More</a></li>
            <li><a href="#contact" onClick={() => setIsNavOpen(false)}>Contact</a></li>
          </ul>
        </div>
      </nav>

      <div className="wrap" id="top">
        <section className="hero" id="hero">
          <div className="hero-grid">
            <div>
              <span className="hero-tag">● Available for Software Engineering Roles</span>
              <h1>Rahul <span className="highlight">Vandrangi</span></h1>
              <div className="hero-role">Full-Stack Developer — React · Node.js · PostgreSQL</div>
              <p className="desc">
                Skilled in React.js, Node.js, Express.js, PostgreSQL, MongoDB & Prisma ORM, with proven experience scaling a production platform to 1,000+ users. Strong DSA foundation — 1000+ problems solved, LeetCode Knight — seeking to build efficient, scalable applications.
              </p>
              <div className="hero-cta">
                <a href="#projects" className="btn">View Projects →</a>
                <a href="#contact" className="btn secondary">Get In Touch</a>
              </div>
              <div className="contact-row">
                <a className="contact-chip" href="mailto:rahulvandrangilk@gmail.com">✉ rahulvandrangilk@gmail.com</a>
                <a className="contact-chip" href="tel:+917989323646">☎ +91 7989323646</a>
                <a className="contact-chip" href="#" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a className="contact-chip" href="#" target="_blank" rel="noopener noreferrer">LeetCode ↗</a>
                <a className="contact-chip" href="#" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>
            </div>
            <div className="hero-visual">
              <div className="id-card">
                <div className="id-avatar">RV</div>
                <h3>Rahul Vandrangi</h3>
                <div className="id-role">FULL-STACK DEVELOPER</div>
                <div className="id-stat-row">
                  <div className="id-stat"><div className="num">1000+</div><div className="lbl">DSA Solved</div></div>
                  <div className="id-stat"><div className="num">9.0</div><div className="lbl">CGPA</div></div>
                  <div className="id-stat"><div className="num">1K+</div><div className="lbl">Users Scaled</div></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education">
          <span className="eyebrow">Education</span>
          <h2 className="section-title">Academic <span>Background</span></h2>
          <div className="edu-grid">
            <div className="n-card edu-card">
              <span className="edu-period">SEP 2023 — JUN 2027</span>
              <h3>B.Tech, Computer Science & Engineering</h3>
              <div className="edu-school">Vignan{"'"}s Institute of Information Technology</div>
              <div className="edu-loc">📍 Duvvada, Andhra Pradesh</div>
              <div className="edu-score"><span className="val">9.0</span><span className="cap">/ 10.0 CGPA</span></div>
            </div>
            <div className="n-card edu-card">
              <span className="edu-period">JUN 2021 — APR 2023</span>
              <h3>Intermediate — Science Stream</h3>
              <div className="edu-school">Sri Chaitanya Junior College</div>
              <div className="edu-loc">📍 Visakhapatnam, Andhra Pradesh</div>
              <div className="edu-score"><span className="val">94.3%</span><span className="cap">Aggregate</span></div>
            </div>
          </div>
        </section>

        <section id="skills">
          <span className="eyebrow">Technical Skills</span>
          <h2 className="section-title">What I Build <span>With</span></h2>
          <div className="n-card">
            <div className="skills-group">
              <h4>Languages</h4>
              <div className="chip-row">
                <span className="chip">C</span><span className="chip">C++</span><span className="chip">JavaScript (ES6+)</span><span className="chip">SQL</span><span className="chip">Java</span>
              </div>
            </div>
            <div className="skills-group">
              <h4>Frontend</h4>
              <div className="chip-row">
                <span className="chip">React.js</span><span className="chip">HTML5</span><span className="chip">CSS3</span>
              </div>
            </div>
            <div className="skills-group">
              <h4>Backend</h4>
              <div className="chip-row">
                <span className="chip">Node.js</span><span className="chip">Express.js</span><span className="chip">REST APIs</span><span className="chip">WebSockets</span><span className="chip">JWT</span>
              </div>
            </div>
            <div className="skills-group">
              <h4>Databases</h4>
              <div className="chip-row">
                <span className="chip">NeonDB (PostgreSQL)</span><span className="chip">MongoDB</span><span className="chip">Prisma ORM</span>
              </div>
            </div>
            <div className="skills-group">
              <h4>Core CS</h4>
              <div className="chip-row">
                <span className="chip">Data Structures & Algorithms</span><span className="chip">Operating Systems</span><span className="chip">DBMS</span><span className="chip">Computer Networks</span><span className="chip">OOPS</span>
              </div>
            </div>
            <div className="skills-group" style={{ marginBottom: 0 }}>
              <h4>Tools & Platforms</h4>
              <div className="chip-row">
                <span className="chip">GitHub</span><span className="chip">Postman</span><span className="chip">Render</span><span className="chip">VS Code</span>
              </div>
            </div>
          </div>
        </section>

        <section id="experience">
          <span className="eyebrow">Experience</span>
          <h2 className="section-title">Where I{"'"}ve <span>Worked</span></h2>
          <div className="n-card exp-card">
            <div className="exp-head">
              <h3>Full-Stack Developer & UX Designer</h3>
              <span className="exp-period">OCT 2025 — MAR 2026</span>
            </div>
            <div className="exp-loc">📍 Duvvada, Andhra Pradesh</div>
            <a className="exp-link" href="http://viitcet.vignaniit.edu.in" target="_blank" rel="noopener noreferrer">viitcet.vignaniit.edu.in ↗</a>
            <ul className="exp-list">
              <li>Designed the UX and collaborated with the team to develop the full-stack Mock EAPCET portal.</li>
              <li>Scaled the platform to maintain 1,000+ students, optimizing APIs and DB queries.</li>
              <li>Automated personalized result emails and a live leaderboard for the top 10 performers.</li>
              <li>Earned paid recognition from college administration for delivering a production-ready system.</li>
            </ul>
          </div>
        </section>

        <section id="projects">
          <span className="eyebrow">Projects</span>
          <h2 className="section-title">Things I{"'"}ve <span>Shipped</span></h2>
          <div className="proj-grid">
            <div className="n-card proj-card">
              <span className="proj-num">01 — CHAT APP</span>
              <h3>Orbit: Real-Time Chat App</h3>
              <div className="proj-stack">
                <span>React.js</span><span>Node.js</span><span>WebSockets</span><span>Prisma</span><span>NeonDB</span>
              </div>
              <ul>
                <li>Built a real-time communication platform using React, Node.js, WebSockets, Prisma, and PostgreSQL.</li>
                <li>Scaled the WebSocket layer to handle 150+ concurrent connections with stable low-latency event handling.</li>
                <li>Integrated Prisma ORM with NeonDB for efficient message storage and retrieval.</li>
                <li>Developed an AI-powered chatbot for conversation summarization using LLM APIs.</li>
              </ul>
              <div className="proj-links"><a href="#" target="_blank" rel="noopener noreferrer">Repo ↗</a><a href="#" target="_blank" rel="noopener noreferrer">Live ↗</a></div>
            </div>
            <div className="n-card proj-card">
              <span className="proj-num">02 — FINTECH</span>
              <h3>Finance Dashboard System</h3>
              <div className="proj-stack">
                <span>Node.js</span><span>Express.js</span><span>PostgreSQL</span><span>Prisma</span><span>JWT</span>
              </div>
              <ul>
                <li>Developed a secure, optimized REST API for a finance dashboard with authentication and RBAC.</li>
                <li>Implemented JWT authentication, bcrypt password hashing, and role middleware for VIEWER, ANALYST, and ADMIN.</li>
                <li>Built pagination, date filtering, and search for efficient financial record management.</li>
                <li>Used Prisma aggregate and groupBy functions for optimized dashboard analytics.</li>
              </ul>
              <div className="proj-links"><a href="#" target="_blank" rel="noopener noreferrer">Repo ↗</a><a href="#" target="_blank" rel="noopener noreferrer">Live ↗</a></div>
            </div>
            <div className="n-card proj-card">
              <span className="proj-num">03 — CIVIC</span>
              <h3>UnLost: Lost & Found System</h3>
              <div className="proj-stack">
                <span>React.js</span><span>Node.js</span><span>Express.js</span><span>MongoDB</span>
              </div>
              <ul>
                <li>Collaborated in a 2-member team as Backend Developer for the application.</li>
                <li>Developed a portal enabling users to report and search for lost items efficiently.</li>
                <li>Designed RESTful APIs using Node.js and Express for item management and user interactions.</li>
                <li>Integrated MongoDB with optimized filtering for faster item retrieval.</li>
              </ul>
              <div className="proj-links"><a href="#" target="_blank" rel="noopener noreferrer">Repo ↗</a><a href="#" target="_blank" rel="noopener noreferrer">Live ↗</a></div>
            </div>
          </div>
        </section>

        <section id="more">
          <span className="eyebrow">Achievements & Certifications</span>
          <h2 className="section-title">Beyond the <span>Code</span></h2>
          <div className="two-col">
            <div className="n-card list-card">
              <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Achievements</h3>
              <ul>
                <li><span className="ico">★</span><span>Solved 1000+ algorithmic problems across various competitive programming platforms.</span></li>
                <li><span className="ico">♞</span><span>Achieved Knight rating on LeetCode through consistent weekly & biweekly contest performance.</span></li>
                <li><span className="ico">🏆</span><span>Ranked among the Top 10 teams nationwide at the PISTON CUP Hackathon.</span></li>
              </ul>
            </div>
            <div className="n-card list-card certs">
              <h3 style={{ marginBottom: '20px', fontSize: '1.1rem' }}>Certifications</h3>
              <ul>
                <li><span className="ico">◆</span><span>Top 5% Elite + Silver — NPTEL Computer Networks and Internet Protocol.</span></li>
                <li><span className="ico">◆</span><span>Algorithms and Data Structures using C/C++ — Udemy.</span></li>
              </ul>
            </div>
          </div>
        </section>
      </div>

      <footer id="contact">
        <div className="footer-inner">
          <span className="eyebrow" style={{ background: 'var(--yellow)', color: 'var(--ink)' }}>Let{"'"}s Talk</span>
          <h2>Building something? <span>Let{"'"}s build it together.</span></h2>
          <div className="footer-cta">
            <a className="btn" href="mailto:rahulvandrangilk@gmail.com">✉ rahulvandrangilk@gmail.com</a>
            <a className="btn secondary" style={{ background: 'transparent', color: 'var(--paper)', borderColor: 'var(--paper)', boxShadow: '8px 8px 0 var(--yellow)' }} href="tel:+917989323646">☎ +91 7989323646</a>
          </div>
          <div className="contact-row" style={{ justifyContent: 'center' }}>
            <a className="contact-chip" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--paper)', borderColor: 'var(--paper)' }} href="#" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a className="contact-chip" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--paper)', borderColor: 'var(--paper)' }} href="#" target="_blank" rel="noopener noreferrer">LeetCode ↗</a>
            <a className="contact-chip" style={{ background: 'rgba(255,255,255,0.08)', color: 'var(--paper)', borderColor: 'var(--paper)' }} href="#" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
          <div className="footer-bottom">© 2026 Rahul Vandrangi — Built with brutal honesty & a lot of coffee.</div>
        </div>
      </footer>
    </>
  );
}

export default App;