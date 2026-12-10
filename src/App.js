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
      meta: 'Jornada completa · Región Metropolitana de Santiago, Chile · En remoto',
      current: true,
      roles: [
        {
          title: 'Analista de soporte TI',
          period: 'ago. de 2026 - actualidad ',
          lines: [
            '•Gestión de Tickets y SLAs: Administración integral del ciclo de vida de incidencias (registro, priorización, asignación técnica, resolución y derivación) utilizando plataformas como JIRA y XCALLY. Aseguro el estricto cumplimiento de los tiempos de respuesta y métricas de rendimiento (SLA) establecidas.',
            '•Administración de Identidades y Accesos Privilegiados: Gestión centralizada de usuarios, creación y configuración de cuentas de dominio, asignación de roles, permisos y restablecimiento de credenciales a través de Active Directory, SAP e infraestructura Microsoft 365 (Outlook, Teams, SharePoint). Implementación de accesos seguros y conexiones remotas a plataformas internas utilizando CyberArk.',
            '•Gestión Remota y Soporte a Hardware/Software: Diagnóstico y resolución de fallas en sistemas operativos Windows, configuración de aplicaciones internas, emparejamiento de cuentas de dominio en estaciones de trabajo (PC/Laptop) y configuración de impresoras de red y periféricos. Administración y control de equipos mediante Endpoint Central, garantizando seguridad y continuidad operativa.',
            '•Redes y Conectividad Segura: Troubleshooting y resolución de incidencias en conectividad de red local (LAN/Wi-Fi) y administración de entornos seguros para usuarios remotos y presenciales mediante Cisco AnyConnect VPN, validando rigurosamente las políticas de acceso.',
          ],
        },
      ],
    },
    {
      id: 2,
      company: 'SONDA',
      meta: 'Jornada completa',
      current: false,
      roles: [
        {
          title: 'Especialista en Soporte Tecnico (Bolsa de comercio de Santiago NUAM)',
          tight: [1, 4],
          period: 'mar. de 2026 - jul. de 2026 · 5 meses',
          place: 'Chile · Presencial',
          lines: [
            'Despliegue y estandarización de puestos de trabajo: Configuración de imágenes base en estaciones de trabajo y notebooks corporativos (unión a dominio, certificados digitales, cifrado BitLocker, VPN GlobalProtect, suite de seguridad Trellix, Netskope y MEM).',
            '•Aprovisionamiento y soporte de software crítico: Instalación, homologación de dependencias (entornos Java/certificados) y configuración de conectividad del sistema bursátil SEBRA para operadores y personal administrativo.',
            'Administración de identidades y accesos: Gestión de usuarios, asignación de permisos, políticas de grupo y desbloqueos a través de Active Directory (AD).',
            '•Soporte a infraestructura legacy y desarrollo: Mantenimiento y resolución de incidencias en máquinas virtuales de desarrollo (Hyper-V con entornos legacy Windows XP / Visual Basic 6), asignación de direccionamiento IP estático corporativo y recursos compartidos.',
            '•Gestión de redes y conectividad: Diagnóstico y pruebas de conectividad de capa física y lógica (Ethernet, reservas DHCP, filtrado/control por MAC, resolución DNS y enrutamiento local).',
            'Soporte remoto y en terreno: Asistencia técnica remota y presencial (RDP, herramientas corporativas) coordinada con SAC Gestión y SAC Bursátil para la continuidad operativa de usuarios finales y operadores.',
            '•Habilitación de puestos y Onboarding: Preparación integral de hardware (dockings, monitores, periféricos) y acompañamiento a nuevos usuarios en primer inicio de sesión, configuración de perfil y validación de accesos iniciales.',
          ],
        },
        {
          title: 'Especialista en Soporte Tecnico (Cliente Agrosuper)',
          period: 'feb. de 2026 · 1 mes',
          lines: [
            'Desempeñé un rol híbrido de gestión y soporte técnico centralizado para el cliente Agrosuper, asegurando la continuidad operativa de sus sucursales a nivel nacional.',
            'Principales responsabilidades:',
            'Gestión de Servicios TI (ITSM): Administración del ciclo de vida de tickets (incidentes y requerimientos) mediante Aranda Service Desk, coordinando la atención para sedes regionales y velando por el cumplimiento de SLAs.',
            'Auditoría Técnica (QA): Validación y control de calidad de los informes técnicos provenientes de terreno, asegurando que las resoluciones cumplan con los estándares del proyecto antes del cierre administrativo.',
            'Ingeniería de Hardware & Staging: Diagnóstico, mantenimiento correctivo y preparación de equipos (formateo, maquetación y configuración de imagen corporativa) para su despliegue seguro a regiones.',
            'Reportabilidad: Generación de informes de estatus y seguimiento de casos críticos para la jefatura y la contraparte del cliente.',
          ],
        },
        {
          title: 'Especialista en soporte Tecnico (Cliente Falabella)',
          tight: [1, 2, 3, 4],
          period: 'ene. de 2026 - feb. de 2026 · 2 meses',
          place: 'Jornada completa · Presencial',
          lines: [
            'En Banco Falabella, fui responsable de la provisión y despliegue técnico de estaciones de trabajo, asegurando que cada equipo cumpla con los estándares de conectividad y seguridad requeridos para la operación bancaria. Mi labor garantiza que los colaboradores cuenten con herramientas plenamente funcionales desde el primer momento.',
            'Responsabilidades y logros técnicos:',
            '• Aprovisionamiento de Sistemas: Instalación y despliegue de imágenes corporativas personalizadas de Falabella, asegurando una base de sistema operativo limpia y estandarizada.',
            '• Gestión de Dominios y Redes: Configuración técnica para la integración de equipos al dominio corporativo de Falabella y parametrización de red local para garantizar la correcta conectividad inalámbrica (Wi-Fi) y por cable.',
            '• Configuración de Software: Instalación de drivers específicos de hardware, actualizaciones de Windows y despliegue de aplicaciones críticas de negocio.',
            '• Entrega y Validación con Cliente: Gestión del proceso de entrega final, incluyendo la configuración inicial de credenciales de usuario y una revisión conjunta con el cliente para validar el correcto funcionamiento de todos los componentes.',
            '• Continuidad Operativa: Soporte preventivo y correctivo de hardware, resolviendo incidencias físicas y lógicas para minimizar tiempos de inactividad.',
          ],
        },
      ],
    },
    {
      id: 3,
      company: 'Psys',
      meta: 'Jornada completa',
      current: false,
      roles: [
        {
          title: 'Programador Jr',
          period: 'oct. de 2025 - dic. de 2025 · 3 meses',
          lines: [
            'En Psys me desempeñé como Desarrollador Backend Jr., utilizando Node.js, TypeScript y otras tecnologías para el desarrollo y mantenimiento de aplicaciones y páginas web. Mi labor incluye la creación y optimización de APIs, integración de bases de datos, implementación de buenas prácticas de programación y trabajo colaborativo con equipos de frontend para garantizar soluciones eficientes, seguras y escalables. Además, participo activamente en la planificación de nuevos proyectos, la resolución de incidencias técnicas y la mejora continua de los procesos de desarrollo.',
          ],
        },
      ],
    },
    {
      id: 4,
      company: 'Nexxos Chile',
      meta: 'Jornada completa ',
      current: false,
      roles: [
        {
          title: 'Soporte tecnico',
          tight: [0, 1, 2],
          period: 'dic. de 2024 - dic. de 2025 · 1 año 1 mes',
          lines: [
            'En Nexxos me desempeñé en el área de Soporte TI, brindando atención técnica a clientes internos y externos, gestionando incidencias y garantizando el correcto funcionamiento de los servicios tecnológicos.',
            'Entre mis principales funciones se encontraba la recepción, gestión y resolución de tickets de soporte, levantando los casos a instancias superiores cuando era necesario. También realizaba la instalación y configuración de certificados SSL en sitios web de clientes, la administración de cuentas y credenciales mediante cPanel, y la configuración de correos corporativos de la empresa, asegurando su correcto enlace con los servidores y dispositivos de los usuarios.',
            'Además, me manejé con el sistema ERP Odoo, apoyando la gestión interna, el seguimiento de solicitudes y la organización de procesos técnicos y administrativos.',
            'Durante mi labor, desarrollé habilidades en resolución de problemas, comunicación efectiva, soporte remoto, administración de sistemas y trabajo en equipo, contribuyendo a la eficiencia y satisfacción de los clientes y del equipo técnico.',
          ],
        },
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
            <a href="https://www.linkedin.com/in/matias-benjamin-villalobos-perez-0166a8292/" target="_blank" rel="noopener noreferrer" className="nav__social" aria-label="LinkedIn">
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
            Actualmente en TIVIT LATAM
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
              <p>Soy un profesional TI apasionado por la tecnología, con experiencia en infraestructura crítica, soporte avanzado y desarrollo de software. Actualmente me desempeño como Analista de Soporte TI en <strong>TIVIT LATAM</strong> para la cuenta CCAF Los Héroes, y estoy cursando <strong>Ingeniería en Informática en Duoc UC</strong>.</p>
              <p>Mi trayectoria abarca desde la administración de identidades y redes hasta el soporte en entornos financieros de alta exigencia como la <strong>Bolsa de Comercio de Santiago (NUAM)</strong>, donde garanticé la continuidad operativa de plataformas de negociación transfronterizas.</p>
              <p>Combino mis habilidades técnicas con una fuerte orientación al cliente y la resolución autónoma de problemas, siempre buscando crecer y aportar valor en cada rol.</p>
            </div>
            <div className="about__cards">
              <div className="about__card">
                <div className="about__card-num">04</div>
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
                      {exp.meta && <p className="timeline__role">{exp.meta}</p>}
                    </div>
                    {exp.current && <span className="badge badge--active">Actualidad</span>}
                  </div>
                  {exp.roles.map((r, ri) => (
                    <div key={ri} className="tl-role">
                      <h4 className="tl-role__title">{r.title}</h4>
                      <p className="tl-role__period">{r.period}</p>
                      {r.place && <p className="tl-role__period">{r.place}</p>}
                      <div className="tl-role__body">
                        <p className="tl-role__text">
                          {r.lines.map((l, li) => (li === 0 ? '' : ((r.tight || []).includes(li - 1) ? '\n' : '\n\n')) + l).join('')}
                        </p>
                      </div>
                    </div>
                  ))}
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
              {['Acronis', 'BeyondTrust', 'CyberArk', 'Endpoint Central', 'Aranda', 'cPanel', 'Odoo ERP', 'Palo Alto VPN', 'BitLocker', 'Trellix', 'Netskope', 'HTML5', 'CSS3'].map((tag, i) => (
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
            <a href="https://www.linkedin.com/in/matias-benjamin-villalobos-perez-0166a8292/" target="_blank" rel="noopener noreferrer" className="contact__card">
              <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.37 4.26 5.44v6.3zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.57V9h3.55v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45C23.21 24 24 23.23 24 22.27V1.73C24 .77 23.21 0 22.22 0z"/>
              </svg>
              <span>https://www.linkedin.com/in/matias-benjamin-villalobos-perez-0166a8292/</span>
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
        <span className="footer__green">Actualmente en TIVIT LATAM</span>
      </footer>

    </div>
  );
}