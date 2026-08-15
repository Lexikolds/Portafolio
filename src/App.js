import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('inicio');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const experiences = [
    {
      id: 1,
      company: 'TIVIT LATAM',
      role: 'Agente Mesa de Ayuda',
      period: 'Ago. 2026 — Actualidad',
      current: true,
      description: 'Soporte técnico remoto en entorno corporativo, gestionando el ciclo de vida de tickets bajo métricas de rendimiento, tiempos de respuesta y calidad de atención.',
      highlights: [
        'Gestión de Tickets y SLAs: administración integral del ciclo de vida de incidencias (registro, priorización, asignación técnica, resolución y derivación) utilizando plataformas como JIRA y XCALLY. Aseguro el estricto cumplimiento de los tiempos de respuesta y métricas de rendimiento (SLA) establecidas',
        'Administración de Identidades y Accesos Privilegiados: gestión centralizada de usuarios, creación y configuración de cuentas de dominio, asignación de roles, permisos y restablecimiento de credenciales a través de Active Directory, SAP e infraestructura Microsoft 365 (Outlook, Teams, SharePoint). Implementación de accesos seguros mediante CyberArk',
        'Gestión Remota y Soporte a Hardware/Software: diagnóstico y resolución de fallas en sistemas operativos Windows, configuración de aplicaciones internas, emparejamiento de cuentas de dominio en estaciones de trabajo (PC/Laptop) y configuración de impresoras de red. Administración y control de equipos mediante Endpoint Central, garantizando seguridad y continuidad operativa',
        'Redes y Conectividad Segura: troubleshooting y resolución de incidencias en conectividad de red local (LAN/Wi-Fi) y administración de entornos seguros para usuarios remotos y presenciales mediante Cisco AnyConnect VPN, validando rigurosamente las políticas de acceso'
      ]
    },
    {
      id: 2,
      company: 'Sonda / Bolsa de Comercio de Santiago',
      role: 'Especialista TI — Infraestructura & Continuidad Operativa',
      period: 'Mar. 2026 — Jul. 2026',
      current: false,
      description: 'Entorno de misión crítica y alta disponibilidad en la Bolsa de Valores (nuam). Responsable de garantizar la continuidad operativa de la infraestructura tecnológica.',
      highlights: [
        'GESTIÓN DE IDENTIDADES, ACCESOS Y SERVICIOS DE DIRECTORIO (IAM)',
        'Administración de Active Directory: gestión avanzada de objetos de dominio, GPOs, grupos de seguridad y delegación de privilegios para hardening de políticas locales',
        'Troubleshooting Avanzado de Autenticación: diagnóstico y resolución de bloqueos mediante LockoutStatus, localizando fallos a través de los controladores de dominio (DCs)',
        'Migración de Objetos e Identidades Interdominio: planificación y ejecución de migraciones entre dominios corporativos garantizando integridad de datos y persistencia de configuraciones',
        'Gestión de Endpoints a Nivel de Sistema: configuración local, habilitación de cuentas de servicio y control de ACLs mediante Administrador de Equipos',
        'REDES, CONECTIVIDAD Y SEGURIDAD PERIMETRAL',
        'Despliegue VPN: configuración e instalación de Palo Alto GlobalProtect con tunelización y canales cifrados de extremo a extremo para usuarios e instituciones conectadas',
        'Soporte de Red L2/L3: monitoreo operacional, diagnóstico de fallas de conectividad y gestión de direccionamiento IP para asegurar alta disponibilidad de enlaces',
        'PLATAFORMAS FINANCIERAS Y CIBERSEGURIDAD',
        'Soporte a SEBRA HT: soporte técnico N2 a la plataforma de negociación de renta fija transfronteriza entre Chile y Perú, garantizando estabilidad del mercado integrado (nuam)',
        'Criptografía SSL: implementación y actualización de certificados digitales en Keystores, asegurando conexiones TLS/SSL cifradas hacia plataformas transaccionales del core financiero',
        'Hardware Zebra: aprovisionamiento, calibración de sensores, direccionamiento lógico y mantenimiento de terminales de impresión térmica dentro de la red corporativa'
      ]
    },
    {
      id: 3,
      company: 'Gocar Ltda. / Sonda',
      role: 'Especialista en Soporte Técnico',
      period: 'Dic. 2025 — 2026',
      current: false,
      description: 'Soporte técnico especializado y gestión de infraestructura IT.',
      highlights: [
        'Soporte técnico directo a usuarios finales',
        'Resolución de incidencias de hardware y software',
        'Mantenimiento preventivo y correctivo de equipos',
        'Gestión de tickets y atención al cliente',
        'Configuración de sistemas operativos y aplicaciones'
      ]
    },
    {
      id: 4,
      company: 'Sonda / Agrosuper',
      role: 'IT Support Analyst & Operations Backup',
      period: '2024 — 2025',
      current: false,
      description: 'Gestión centralizada de operaciones TI para sucursales de Agrosuper a nivel nacional. Orquestación de incidentes mediante Aranda Service Desk, auditoría técnica de reportes de terreno y aseguramiento de calidad (QA) en el cierre de tickets.',
      highlights: [
        'Gestión centralizada de operaciones TI para sucursales a nivel nacional',
        'Orquestación de incidentes mediante Aranda Service Desk',
        'Auditoría técnica de reportes de terreno',
        'Aseguramiento de calidad (QA) en el cierre de tickets',
        'Staging y aprovisionamiento de hardware (maquetación y mantenimiento) para garantizar la continuidad operativa en regiones'
      ]
    },
    {
      id: 5,
      company: 'Sonda /Banco Falabella',
      role: 'Soporte TI Microinformático',
      period: 'Ene. 2026 — Feb. 2026',
      current: false,
      description: 'Provisión y despliegue técnico de estaciones de trabajo en entorno bancario, asegurando que cada equipo cumpla con los estándares de conectividad y seguridad requeridos para la operación bancaria.',
      highlights: [
        'Aprovisionamiento de Sistemas: instalación y despliegue de imágenes corporativas personalizadas de Falabella, asegurando una base de sistema operativo limpia y estandarizada',
        'Gestión de Dominios y Redes: configuración técnica para la integración de equipos al dominio corporativo y parametrización de red local para garantizar conectividad inalámbrica (Wi-Fi) y por cable',
        'Configuración de Software: instalación de drivers específicos de hardware, actualizaciones de Windows y despliegue de aplicaciones críticas de negocio',
        'Entrega y Validación con Cliente: gestión del proceso de entrega final incluyendo configuración inicial de credenciales y revisión conjunta con el usuario',
        'Continuidad Operativa: soporte preventivo y correctivo de hardware, resolviendo incidencias físicas y lógicas para minimizar tiempos de inactividad'
      ]
    },
    {
      id: 6,
      company: 'Psys',
      role: 'Programador Jr',
      period: 'Oct. 2025 — Dic. 2025',
      current: false,
      description: 'Desarrollo Backend Jr. utilizando Node.js, TypeScript y otras tecnologías para el desarrollo y mantenimiento de aplicaciones y páginas web.',
      highlights: [
        'Creación y optimización de APIs, integración de bases de datos e implementación de buenas prácticas de programación',
        'Trabajo colaborativo con equipos de frontend para garantizar soluciones eficientes, seguras y escalables',
        'Participación activa en la planificación de nuevos proyectos y resolución de incidencias técnicas',
        'Mejora continua de los procesos de desarrollo'
      ]
    },
    {
      id: 7,
      company: 'Nexxos Chile',
      role: 'Soporte Técnico',
      period: 'Dic. 2024 — Dic. 2025',
      current: false,
      description: 'Atención técnica a clientes internos y externos, gestionando incidencias y garantizando el correcto funcionamiento de los servicios tecnológicos.',
      highlights: [
        'Recepción, gestión y resolución de tickets de soporte, levantando los casos a instancias superiores cuando era necesario',
        'Instalación y configuración de certificados SSL en sitios web de clientes',
        'Administración de cuentas y credenciales mediante cPanel y configuración de correos corporativos',
        'Manejo del sistema ERP Odoo, apoyando la gestión interna y el seguimiento de solicitudes',
        'Soporte remoto, administración de sistemas y trabajo en equipo contribuyendo a la eficiencia del equipo técnico'
      ]
    }
  ];

  const skills = [
    { category: 'Lenguajes', items: ['Python', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3'] },
    { category: 'Frameworks', items: ['React', 'Node.js', 'Django', 'Express'] },
    { category: 'Bases de Datos', items: ['MySQL', 'SQL Server', 'MongoDB' , 'Firebase'] },
    { category: 'Herramientas', items: ['Git', 'cPanel', 'Odoo', 'Aranda', 'Jira', 'Windows Server'] },
    { category: 'Infraestructura & Seguridad', items: ['Active Directory', 'SAP', 'Microsoft 365', 'BeyondTrust', 'Acronis', 'Cisco Switching', 'Palo Alto VPN', 'CyberArk', 'Cisco AnyConnect VPN' ] }
  ];

  const education = [
    { institution: 'Duoc UC', degree: 'Ingeniería en Informática', period: '2023 — Actual', status: 'En curso' },
    { institution: 'Liceo Industrial Ramon Barros Luco', degree: 'Técnico en Electrónica', period: '2019 — 2022', status: 'Completado' }
  ];

  const certifications = [
    'Programación de Software — Python / JavaScript / HTML / CSS',
    'Análisis y desarrollo de modelos de datos — Django / SQL Server / MySQL',
    'Calidad de software'
  ];

  const tabs = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'educacion', label: 'Educación' }
  ];

  return (
    <div className={`app ${loaded ? 'app--loaded' : ''}`}>
      <div className="bg-dots" />

      <div className="wrapper">

        {/* HEADER */}
        <header className="header">
          <div className="header__top">
            <div className="header__badge">
              <span className="pulse-dot" />
              <span>Actualmente en TIVIT LATAM</span>
            </div>
            <div className="header__links">
              <a href="https://github.com/Lexikolds" target="_blank" rel="noopener noreferrer" className="btn-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/matias-benjamin-villalobos-perez-0166a8292/" target="_blank" rel="noopener noreferrer" className="btn-link">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hero">
            <div className="hero__eyebrow">Portafolio Profesional</div>
            <h1 className="hero__name">Matias<br/>Villalobos</h1>
            <div className="hero__roles">
              <span className="hero__role-tag">Especialista TI</span>
              <span className="hero__role-sep">·</span>
              <span className="hero__role-tag">Infraestructura</span>
              <span className="hero__role-sep">·</span>
              <span className="hero__role-tag">Misión Crítica</span>
            </div>
            <p className="hero__edu">Estudiante de Ingeniería en Informática — Duoc UC</p>
          </div>
        </header>

        {/* NAV */}
        <nav className="nav">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`nav__btn ${activeTab === tab.id ? 'nav__btn--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* MAIN */}
        <main className="main">

          {activeTab === 'inicio' && (
            <div className="tab">
              <div className="grid-3">
                <div className="card">
                  <p className="card__label">01 — Sobre Mí</p>
                  <p className="card__text">
                    Especialista TI con experiencia en infraestructura, continuidad operativa y desarrollo de software.
                    Enfocado en garantizar alta disponibilidad de sistemas críticos mediante soporte avanzado,
                    administración de infraestructura y gestión de identidades.
                  </p>
                  <div className="card__footer">
                    <span className="chip chip--blue">Activo</span>
                    <span className="chip chip--dim">Santiago, Chile</span>
                  </div>
                </div>

                <div className="card">
                  <p className="card__label">02 — Contacto</p>
                  <ul className="info-list">
                    <li className="info-item">
                      <span className="info-key">Correo</span>
                      <a href="mailto:matiasvillalobosperez02@gmail.com" className="info-val">matiasvillalobosperez02@gmail.com</a>
                    </li>
                    <li className="info-item">
                      <span className="info-key">Ubicación</span>
                      <span className="info-val">Santiago, CL</span>
                    </li>
                    <li className="info-item">
                      <span className="info-key">GitHub</span>
                      <a href="https://github.com/Lexikolds" target="_blank" rel="noopener noreferrer" className="info-val">@Lexikolds</a>
                    </li>
                  </ul>
                </div>

                <div className="card">
                  <p className="card__label">03 — Certificaciones</p>
                  <ul className="cert-list">
                    {certifications.map((cert, i) => (
                      <li key={i} className="cert-item">
                        <span className="cert-num">{String(i + 1).padStart(2, '0')}</span>
                        <span className="cert-text">{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'experiencia' && (
            <div className="tab">
              <div className="exp-list">
                {experiences.map((exp, i) => (
                  <div key={exp.id} className={`exp-card ${exp.current ? 'exp-card--active' : ''}`}>
                    <div className="exp-card__aside">
                      <div className="exp-card__dot" />
                      {i < experiences.length - 1 && <div className="exp-card__line" />}
                    </div>
                    <div className="exp-card__body">
                      <div className="exp-card__top">
                        <div>
                          <h3 className="exp-card__company">{exp.company}</h3>
                          <p className="exp-card__role">{exp.role}</p>
                        </div>
                        <div className="exp-card__meta">
                          <span className="exp-card__period">{exp.period}</span>
                          {exp.current
                            ? <span className="chip chip--blue">Actual</span>
                            : <span className="chip chip--dim">Finalizado</span>
                          }
                        </div>
                      </div>
                      <p className="exp-card__desc">{exp.description}</p>
                      <ul className="exp-card__hl">
                        {exp.highlights.map((h, j) => {
                          const isHeader = h === h.toUpperCase() && h.length > 5;
                          return isHeader
                            ? <li key={j} className="hl-header">{h}</li>
                            : <li key={j} className="hl-item"><span className="hl-dot" />{h}</li>;
                        })}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'habilidades' && (
            <div className="tab">
              <div className="grid-skills">
                {skills.map((group, i) => (
                  <div key={i} className="card">
                    <p className="card__label">{String(i + 1).padStart(2, '0')} — {group.category}</p>
                    <div className="skill-tags">
                      {group.items.map((item, j) => (
                        <span key={j} className="skill-tag">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'educacion' && (
            <div className="tab">
              <div className="edu-list">
                {education.map((edu, i) => (
                  <div key={i} className="card card--row">
                    <div className="edu__num">{String(i + 1).padStart(2, '0')}</div>
                    <div className="edu__body">
                      <h3 className="edu__institution">{edu.institution}</h3>
                      <p className="edu__degree">{edu.degree}</p>
                      <div className="edu__footer">
                        <span className="edu__period">{edu.period}</span>
                        <span className={`chip ${edu.status === 'En curso' ? 'chip--blue' : 'chip--dim'}`}>
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>

        <footer className="footer">
          <span className="footer__sep">·</span>
          <span>Desarrollado con React</span>
          <span className="footer__sep">·</span>
          <span className="footer__online">
            <span className="pulse-dot" style={{width:'6px', height:'6px'}} />
            En línea
          </span>
        </footer>
      </div>
    </div>
  );
}