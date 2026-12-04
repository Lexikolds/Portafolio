import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [scrolled, setScrolled] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 80);

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sectionIds = ['inicio', 'sobre-mi', 'experiencia', 'habilidades', 'contacto'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'sobre-mi', label: 'Sobre Mí' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'contacto', label: 'Contacto' },
  ];

  const experiences = [
    {
      id: 1,
      company: 'TIVIT LATAM',
      role: 'Agente Mesa de Ayuda',
      period: 'Ago. 2026 — Actualidad',
      current: true,
      description: 'Soporte técnico remoto en entorno corporativo para la cuenta CCAF Los Héroes.',
      highlights: [
        'Gestión de Tickets y SLAs mediante JIRA y XCALLY, asegurando el cumplimiento de tiempos de respuesta y métricas de rendimiento',
        'Administración de Identidades y Accesos: Active Directory, SAP, Microsoft 365 (Outlook, Teams, SharePoint) y CyberArk',
        'Gestión remota y soporte a hardware/software mediante Endpoint Central',
        'Redes y conectividad segura mediante Cisco AnyConnect VPN',
      ],
    },
    {
      id: 2,
      company: 'Sonda / Bolsa de Comercio de Santiago',
      role: 'Especialista TI — Infraestructura & Continuidad Operativa',
      period: '2025 — Jul. 2026',
      current: false,
      description: 'Entorno de misión crítica y alta disponibilidad en la Bolsa de Valores (nuam).',
      highlights: [
        'Administración avanzada de Active Directory: GPOs, grupos de seguridad, troubleshooting con LockoutStatus y migraciones interdominio',
        'Despliegue y configuración de Palo Alto GlobalProtect VPN con tunelización cifrada de extremo a extremo',
        'Soporte N2 a SEBRA HT: plataforma de negociación de renta fija transfronteriza Chile-Perú (nuam)',
        'Criptografía SSL: implementación de certificados en Keystores para conexiones TLS/SSL cifradas',
      ],
    },
    {
      id: 3,
      company: 'Gocar Ltda.',
      role: 'Especialista en Soporte Técnico',
      period: 'Dic. 2025 — 2026',
      current: false,
      description: 'Soporte técnico especializado y gestión de infraestructura IT.',
      highlights: [
        'Soporte técnico a usuarios finales, resolución de incidencias de hardware y software',
        'Mantenimiento preventivo y correctivo de equipos',
      ],
    },
    {
      id: 4,
      company: 'Sonda / Agrosuper',
      role: 'IT Support Analyst & Operations Backup',
      period: '2024 — 2025',
      current: false,
      description: 'Gestión centralizada de operaciones TI para sucursales a nivel nacional.',
      highlights: [
        'Orquestación de incidentes y auditoría técnica de reportes de terreno mediante Aranda Service Desk',
        'Aseguramiento de calidad (QA) en el cierre de tickets',
        'Staging y aprovisionamiento de hardware para continuidad operativa en regiones',
      ],
    },
    {
      id: 5,
      company: 'Banco Falabella',
      role: 'Soporte TI Microinformático',
      period: 'Ene. 2026 — Feb. 2026',
      current: false,
      description: 'Provisión y despliegue técnico de estaciones de trabajo en entorno bancario.',
      highlights: [
        'Aprovisionamiento de imágenes corporativas Falabella e integración al dominio corporativo',
        'Configuración de red LAN/Wi-Fi y despliegue de aplicaciones críticas de negocio',
        'Soporte preventivo y correctivo con entrega y validación con usuario final',
      ],
    },
    {
      id: 6,
      company: 'Psys',
      role: 'Programador Jr',
      period: 'Oct. 2025 — Dic. 2025',
      current: false,
      description: 'Desarrollo Backend Jr. con Node.js, TypeScript y tecnologías modernas.',
      highlights: [
        'Creación y optimización de APIs e integración de bases de datos',
        'Trabajo colaborativo con equipos de frontend para garantizar soluciones escalables',
      ],
    },
    {
      id: 7,
      company: 'Nexxos Chile',
      role: 'Soporte Técnico',
      period: 'Dic. 2024 — Dic. 2025',
      current: false,
      description: 'Atención técnica a clientes internos y externos, gestión de incidencias tecnológicas.',
      highlights: [
        'Gestión y resolución de tickets, administración cPanel e instalación de certificados SSL',
        'Configuración de correos corporativos y manejo de ERP Odoo',
      ],
    },
  ];

  const skillGroups = [
    {
      title: 'Infraestructura & Redes',
      skills: [
        { name: 'Windows Server', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg' },
        { name: 'Azure AD', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
        { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      ],
    },
    {
      title: 'Desarrollo',
      skills: [
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
        { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Django', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
      ],
    },
    {
      title: 'Bases de Datos',
      skills: [
        { name: 'SQL Server', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg' },
        { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      ],
    },
    {
      title: 'Herramientas & DevOps',
      skills: [
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        { name: 'Jira', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jira/jira-original.svg' },
      ],
    },
  ];

  return (
    <div className={`site ${loaded ? 'site--in' : ''}`}>

      {/* NAV */}
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="nav__inner">
          <span className="nav__logo" onClick={() => scrollTo('inicio')}>MV</span>
          <ul className="nav__links">
            {navItems.map(item => (
              <li key={item.id}>
                <button
                  className={`nav__link ${activeSection === item.id ? 'nav__link--active' : ''}`}
                  onClick={() => scrollTo(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="nav__socials">
            <a href="https://github.com/Lexikolds" target="_blank" rel="noopener noreferrer" className="nav__social" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.05.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a href="https://linkedin.com/in/matias-villalobos" target="_blank" rel="noopener noreferrer" className="nav__social" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.37 4.26 5.44v6.3zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.57V9h3.55v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.21 24 24 23.23 24 22.27V1.73C24 .77 23.21 0 22.22 0z"/>
              </svg>
            </a>
            <a href="mailto:matiasvillalobosperez02@gmail.com" className="nav__social" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m2 7 10 7 10-7"/>
              </svg>
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="inicio" className="hero">
        <div className="hero__inner">
          <div className="hero__label">Especialista TI &amp; Desarrollador</div>
          <h1 className="hero__name">
            Hola, soy<br />
            <span className="hero__first">Matias </span>
            <span className="hero__last">Villalobos</span>
          </h1>
          <p className="hero__sub">
            <span className="hero__accent">Especialista en Infraestructura TI</span> con experiencia en entornos de misión crítica, administración de sistemas y desarrollo de software.
          </p>
          <div className="hero__cta">
            <button className="btn btn--primary" onClick={() => scrollTo('contacto')}>Contáctame &rarr;</button>
            <button className="btn btn--outline" onClick={() => scrollTo('experiencia')}>Ver experiencia</button>
          </div>
          <div className="hero__status">
            <span className="status-dot"></span>
            Disponible para nuevas oportunidades
          </div>
        </div>
        <div className="hero__scroll-hint">
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* SOBRE MI */}
      <section id="sobre-mi" className="section">
        <div className="section__inner">
          <div className="section__tag">— Sobre Mí</div>
          <h2 className="section__title">¿Quién soy?</h2>
          <div className="about__grid">
            <div className="about__text">
              <p>Soy un profesional TI apasionado por la tecnología, con experiencia en infraestructura crítica, soporte avanzado y desarrollo de software. Actualmente me desempeño como Agente de Mesa de Ayuda en <strong>TIVIT LATAM</strong> para la cuenta CCAF Los Héroes, y estoy cursando <strong>Ingeniería en Informática en Duoc UC</strong>.</p>
              <p>Mi trayectoria abarca desde la administración de identidades y redes hasta el soporte en entornos financieros de alta exigencia como la <strong>Bolsa de Comercio de Santiago</strong>, donde garanticé la continuidad operativa de plataformas de negociación transfronterizas.</p>
              <p>Combino mis habilidades técnicas con una fuerte orientación al cliente y la resolución autónoma de problemas, siempre buscando crecer y aportar valor en cada rol.</p>
            </div>
            <div className="about__cards">
              <div className="about__card">
                <div className="about__card-num">07</div>
                <div className="about__card-label">Empresas donde<br/>he trabajado</div>
              </div>
              <div className="about__card">
                <div className="about__card-num">2+</div>
                <div className="about__card-label">Años de experiencia<br/>en TI</div>
              </div>
              <div className="about__card">
                <div className="about__card-num">3</div>
                <div className="about__card-label">Certificaciones<br/>Duoc UC</div>
              </div>
              <div className="about__card about__card--accent">
                <div className="about__card-num">SCL</div>
                <div className="about__card-label">La Florida,<br/>Santiago, Chile</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA */}
      <section id="experiencia" className="section section--alt">
        <div className="section__inner">
          <div className="section__tag">— Experiencia</div>
          <h2 className="section__title">Trayectoria profesional</h2>
          <div className="timeline">
            {experiences.map((exp, i) => (
              <div key={exp.id} className={`timeline__item ${exp.current ? 'timeline__item--active' : ''}`}>
                <div className="timeline__aside">
                  <div className="timeline__dot"></div>
                  {i < experiences.length - 1 && <div className="timeline__line"></div>}
                </div>
                <div className="timeline__card">
                  <div className="timeline__header">
                    <div>
                      <h3 className="timeline__company">{exp.company}</h3>
                      <p className="timeline__role">{exp.role}</p>
                    </div>
                    <div className="timeline__meta">
                      <span className="timeline__period">{exp.period}</span>
                      {exp.current && <span className="badge badge--active">Actual</span>}
                    </div>
                  </div>
                  <p className="timeline__desc">{exp.description}</p>
                  <ul className="timeline__list">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="timeline__list-item">
                        <span className="timeline__bullet"></span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HABILIDADES */}
      <section id="habilidades" className="section">
        <div className="section__inner">
          <div className="section__tag">— Habilidades</div>
          <h2 className="section__title">Stack técnico</h2>
          <div className="skills__groups">
            {skillGroups.map((group, gi) => (
              <div key={gi} className="skills__group">
                <h3 className="skills__group-title">{group.title}</h3>
                <div className="skills__grid">
                  {group.skills.map((skill, si) => (
                    <div key={si} className="skill__chip">
                      <img src={skill.icon} alt={skill.name} className="skill__icon" onError={(e) => { e.target.style.display = 'none'; }} />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="skills__extras">
            <div className="skills__extra-label">También trabajo con</div>
            <div className="skills__tags">
              {['Acronis', 'BeyondTrust', 'CyberArk', 'Endpoint Central', 'Aranda', 'cPanel', 'Odoo ERP', 'Palo Alto VPN', 'HTML5', 'CSS3', 'Express'].map((tag, i) => (
                <span key={i} className="skills__tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="section section--alt">
        <div className="section__inner section__inner--center">
          <div className="section__tag">— Contacto</div>
          <h2 className="section__title">¿Hablamos?</h2>
          <p className="contact__sub">Estoy disponible para nuevas oportunidades, proyectos freelance o simplemente conversar sobre tecnología.</p>
          <div className="contact__cards">
            <a href="mailto:matiasvillalobosperez02@gmail.com" className="contact__card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m2 7 10 7 10-7"/>
              </svg>
              <span>matiasvillalobosperez02@gmail.com</span>
            </a>
            <a href="https://github.com/Lexikolds" target="_blank" rel="noopener noreferrer" className="contact__card">
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.79-.26.79-.58v-2.23c-3.34.73-4.03-1.42-4.03-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 3-.4c1.02.005 2.05.14 3 .4 2.28-1.55 3.29-1.23 3.29-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.19.69.8.58C20.57 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span>github.com/Lexikolds</span>
            </a>
            <a href="tel:+56977231057" className="contact__card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.09-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span>+569 7723 1057</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <span>© 2026 Matias Villalobos</span>
        <span className="footer__dot">·</span>
        <span>La Florida, Santiago, Chile</span>
        <span className="footer__dot">·</span>
        <span className="footer__green">Disponible</span>
      </footer>

    </div>
  );
}