import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './App.css'
import { useScrollReveal, useStaggerReveal } from './hooks/useScrollReveal'
import SiteFooter from './components/SiteFooter.jsx'
import ProjectCarousel from './components/ProjectCarousel.jsx'

// ── Traducciones ──────────────────────────────────────────────────────────────
const translations = {
  es: {
    brandSubtitle: 'Emprendedor | Desarrollo web',
    nav: {
      servicios: 'Servicios',
      proyectos: 'Proyectos',
      blog: 'Blog',
      contacto: 'Contacto',
      cta: 'Solicitar propuesta',
    },
    hero: {
      eyebrow: 'Diseñador web freelance en Sevilla',
      h1: 'Diseño web en Sevilla con una estética potente y una base técnica seria.',
      text: 'Creo páginas pensadas para vender mejor tu servicio, transmitir más nivel de marca y cargar rápido desde el primer clic. Todo en una web clara, elegante y lista para crecer contigo.',
      btnPrimary: 'Empezar proyecto',
      btnSecondary: 'Ver trabajos',
    },
    metrics: [
      { value: 'Webs a medida', label: 'Diseño, código y estrategia pensados para convertir' },
      { value: 'SEO técnico', label: 'Base limpia para indexar mejor y cargar rápido' },
      { value: 'Soporte real', label: 'Acompañamiento antes, durante y después del lanzamiento' },
    ],
    heroPanel: {
      intro: 'Trabajo contigo para que tu web no parezca una plantilla más.',
      items: ['Diseño visual más premium', 'Contenido ordenado para vender mejor', 'SEO técnico listo para indexación'],
    },
    services: {
      saberMas: 'Saber más',
      verTodos: 'Ver todos los servicios y precios',
      eyebrow: 'Servicios',
      h2: 'Diseño web en Sevilla que se ve bien y además consigue clientes.',
      p: 'La idea es combinar diseño, estructura y rendimiento para que el resultado tenga presencia y también sirva para captar oportunidades reales.',
      cards: [
        { href: '/paginas-web-empresas-sevilla/', title: 'Web corporativa con presencia seria', price: 'Desde 249 €', description: 'Diseño y desarrollo de webs rápidas, elegantes y preparadas para transmitir confianza desde la primera visita.' },
        { href: '/landing-pages/', title: 'Landing pages que convierten', price: 'Desde 199 €', description: 'Páginas enfocadas en captar contactos, vender un servicio o validar una oferta sin ruido innecesario.' },
        { href: '/diseno-tiendas-online-sevilla/', title: 'Tiendas online y funnels', price: 'Desde 299 €', description: 'E-commerce y páginas de venta con una estructura clara, rendimiento sólido y foco en la conversión.' },
        { href: '/seo-sevilla/', title: 'Mejoras SEO y rendimiento', price: 'Auditoría SEO desde 99 €', description: 'Optimización de estructura, metadatos, velocidad, imágenes e indexación para que Google entienda mejor tu proyecto.' },
      ],
    },
    portfolio: {
      eyebrow: 'Selección de proyectos',
      h2: 'Proyectos de diseño web reales, con el mismo nivel de detalle.',
      verProyecto: 'Ver web',
      verCaso: 'Ver caso de estudio',
      verTodos: 'Ver todos los proyectos',
      region: 'Proyectos destacados',
      prev: 'Proyecto anterior',
      next: 'Proyecto siguiente',
      goTo: 'Ir al proyecto',
    },
    softwares: {
      verMas: 'Ver software a medida',
      eyebrow: 'Softwares',
      h2: 'Software a medida que construyo para digitalizar negocios.',
      p: 'Además de webs a medida, desarrollo soluciones de software propias orientadas a resolver problemas reales de gestión.',
      appointdate: {
        description: 'Sistema integral de gestión de reservas y citas para negocios. Agenda, clientes, facturación y portal de reserva público, todo en uno.',
        cta: 'Saber más',
      },
    },
    projects: [
      { title: 'I.E.S. Margarita Salas', image: '/images/Cap_MargaritaSalas-800.webp', description: 'Sitio informativo para un centro educativo con arquitectura clara, navegación sencilla y foco en la matriculación.', url: 'https://ies-margarita-salas.vercel.app/', caseStudy: '/proyectos/ies-margarita-salas/' },
      { title: 'Licencia de Armas Fácil', image: '/images/Cap_licencia-800.webp', description: 'Plataforma de formación y venta online con una propuesta visual directa y una experiencia pensada para convertir.', url: 'https://licenciadearmasfacil.es/', caseStudy: '/proyectos/licencia-de-armas-facil/' },
      { title: 'Enreo Corbatas', image: '/images/Cap_enreo-1600.webp', description: 'Tienda online en WordPress y WooCommerce para una marca de corbatas de seda hechas a mano, que sus dueños gestionan sin depender de nadie.', url: 'https://enreocorbatas.com/', caseStudy: '/proyectos/enreo-corbatas/' },
      { title: 'Romina Zambrano', image: '/images/Cap_romina-1600.webp', description: 'Rediseño en WordPress y Elementor de la web de una bailarina y profesora de danza creativa, yoga y flamenco en Sevilla.', url: 'https://rominazambrano.com/', caseStudy: '/proyectos/romina-zambrano/' },
      { title: 'FXPro Trading Course', image: '/images/Cap_fxpro-800.webp', description: 'Proyecto comercial para un infoproducto con una estructura clara para presentar valor, autoridad y llamada a la acción.', url: 'https://programafxpro.infinityfreeapp.com/' },
      { title: 'The Shelter', image: '/images/Cap_TheShelter-800.webp', description: 'Plataforma completa para protectora con gestión de animales, solicitudes y panel de administración.', url: 'https://theshelter.es/', caseStudy: '/proyectos/the-shelter/' },
    ],
    proceso: {
      eyebrow: 'Proceso',
      cta: 'Empezar un proyecto',
      h2: 'Menos vueltas, más claridad.',
      steps: [
        { num: '01', title: 'Definimos enfoque', desc: 'Qué quieres vender, a quién y qué sensación debe transmitir la web.' },
        { num: '02', title: 'Diseño y desarrollo', desc: 'Construyo la propuesta visual y técnica en una base rápida y preparada para publicar.' },
        { num: '03', title: 'SEO e indexación', desc: 'Dejo la web con metadatos, sitemap, robots y estructura limpia para Google.' },
        { num: '04', title: 'Lanzamiento', desc: 'Te la entrego lista para subir a tu hosting y con el formulario conectado.' },
      ],
    },
    about: {
      eyebrow: 'Perfil',
      h2: 'Diseñador web freelance en Sevilla con mirada de negocio.',
      p: 'No busco hacer una web genérica. Busco que cuando alguien entre, note que detrás hay una marca cuidada, una estructura pensada y una persona que sabe lo que hace.',
      stackLabel: 'Tecnologías y enfoque',
    },
    // Opiniones reales de la ficha de Google (frases completas, sin reescribir)
    reviews: { eyebrow: 'Opiniones', h2: 'Lo que dicen mis clientes.' },
    quotes: [
      { id: 'romina', quote: '«Desde el principio entendió exactamente lo que necesitaba y estuvo presente y disponible en cada detalle del proceso, siempre con mucha paciencia y compromiso.»', author: 'Romina Zambrano · Reseña en Google' },
      { id: 'angel', quote: '«Nos hizo nuestra web en tiempo y forma y siempre dispuesto a hacer los cambios necesarios en la web y con muy buena actitud y predisposición siempre.»', author: 'Ángel, de Enreo Corbatas · Reseña en Google' },
      { id: 'lucia', quote: '«Hace unas semanas contacté a Rafael para digitalizar mi negocio y me ayudó con una página web, muy contenta con su trabajo, muy amable, lo recomiendo.»', author: 'Lucía · Reseña en Google' },
    ],
    faq: {
      eyebrow: 'Preguntas frecuentes',
      h2: 'Antes de contratar a un diseñador web en Sevilla.',
      more: 'Ver precios de una página web en Sevilla',
      items: [
        { q: '¿Cuánto cuesta el diseño de una página web?', a: 'Mis webs corporativas parten de 249 €, las landing pages de 199 € y las tiendas online de 299 €. Antes de empezar te paso una propuesta cerrada con lo que incluye, el plazo y el precio. El mantenimiento va aparte.' },
        { q: '¿Cuánto se tarda en tener la web lista?', a: 'Una web corporativa de entre 4 y 6 páginas suele tardar dos o tres semanas desde que tenemos los contenidos. Si el proyecto es más grande, te doy el plazo en la propuesta.' },
        { q: '¿Con quién trato durante el proyecto?', a: 'Siempre conmigo. Soy diseñador web freelance en Sevilla y me encargo del diseño y la programación, sin intermediarios.' },
        { q: '¿Trabajas solo con negocios de Sevilla?', a: 'No. Estoy en Sevilla, pero trabajo con negocios de toda España y podemos vernos por videollamada.' },
        { q: '¿El diseño web incluye SEO?', a: 'Incluye la base técnica para que Google pueda leer e indexar la web. Las posiciones dependen también de la competencia y del contenido; para trabajarlas a fondo hay un servicio de SEO aparte.' },
      ],
    },
    contact: {
      eyebrow: 'Contacto',
      ctaForm: 'Ir al formulario de contacto',
      phoneLabel: 'También por teléfono:',
      h2: 'Cuéntame qué quieres construir y te respondo con una propuesta real.',
      p: 'Escríbeme por el formulario o directamente por email y te respondo con una propuesta adaptada a tu proyecto, sin compromiso.',
    },
  },
  en: {
    brandSubtitle: 'Entrepreneur | Web development',
    nav: {
      servicios: 'Services',
      proyectos: 'Projects',
      blog: 'Blog',
      contacto: 'Contact',
      cta: 'Request a proposal',
    },
    hero: {
      eyebrow: 'Freelance web developer in Seville',
      h1: 'I build websites with strong aesthetics and a solid technical foundation.',
      text: 'I create pages designed to sell your service better, elevate your brand, and load fast from the first click. All in a clean, elegant website ready to grow with you.',
      btnPrimary: 'Start a project',
      btnSecondary: 'See work',
    },
    metrics: [
      { value: 'Custom websites', label: 'Design, code and strategy built to convert' },
      { value: 'Technical SEO', label: 'Clean foundation for better indexing and fast loading' },
      { value: 'Real support', label: 'Guidance before, during and after launch' },
    ],
    heroPanel: {
      intro: "I work with you so your website doesn't look like just another template.",
      items: ['More premium visual design', 'Structured content to sell better', 'Technical SEO ready for indexing'],
    },
    services: {
      saberMas: 'Learn more',
      verTodos: 'See all services and prices',
      eyebrow: 'Services',
      h2: "An attractive website isn't enough if it's not built with purpose.",
      p: 'The goal is to combine design, structure and performance so the result has a strong presence and also works to capture real opportunities.',
      cards: [
        { href: '/paginas-web-empresas-sevilla/', title: 'Corporate website with a serious presence', price: 'From €249', description: 'Design and development of fast, elegant websites built to convey trust from the very first visit.' },
        { href: '/landing-pages/', title: 'Landing pages that convert', price: 'From €199', description: 'Pages focused on capturing leads, selling a service or validating an offer without unnecessary noise.' },
        { href: '/diseno-tiendas-online-sevilla/', title: 'Online stores and funnels', price: 'From €299', description: 'E-commerce and sales pages with a clear structure, solid performance and a focus on conversion.' },
        { href: '/seo-sevilla/', title: 'SEO and performance improvements', price: 'SEO audit from €99', description: 'Optimization of structure, metadata, speed, images and indexing so Google understands your project better.' },
      ],
    },
    portfolio: {
      eyebrow: 'Selected projects',
      h2: 'Real work with different approaches, but the same level of detail.',
      verProyecto: 'View site',
      verCaso: 'Read case study',
      verTodos: 'See all projects',
      region: 'Featured projects',
      prev: 'Previous project',
      next: 'Next project',
      goTo: 'Go to project',
    },
    softwares: {
      verMas: 'See custom software',
      eyebrow: 'Software',
      h2: 'Tools I build to help businesses go digital.',
      p: 'Beyond custom websites, I develop my own software solutions designed to solve real management problems.',
      appointdate: {
        description: 'A complete appointment and booking management system for businesses. Schedule, clients, billing and a public booking portal, all in one.',
        cta: 'Learn more',
      },
    },
    projects: [
      { title: 'I.E.S. Margarita Salas', image: '/images/Cap_MargaritaSalas-800.webp', description: 'Informational site for a school with a clear architecture, simple navigation and a focus on enrollment.', url: 'https://ies-margarita-salas.vercel.app/', caseStudy: '/proyectos/ies-margarita-salas/' },
      { title: 'Licencia de Armas Fácil', image: '/images/Cap_licencia-800.webp', description: 'Online training and sales platform with a direct visual proposal and an experience designed to convert.', url: 'https://licenciadearmasfacil.es/', caseStudy: '/proyectos/licencia-de-armas-facil/' },
      { title: 'Enreo Corbatas', image: '/images/Cap_enreo-1600.webp', description: 'WordPress and WooCommerce online store for a brand of handmade silk ties, which the owners manage on their own.', url: 'https://enreocorbatas.com/', caseStudy: '/proyectos/enreo-corbatas/' },
      { title: 'Romina Zambrano', image: '/images/Cap_romina-1600.webp', description: 'WordPress and Elementor redesign for a dancer who teaches creative dance, yoga and flamenco in Seville.', url: 'https://rominazambrano.com/', caseStudy: '/proyectos/romina-zambrano/' },
      { title: 'FXPro Trading Course', image: '/images/Cap_fxpro-800.webp', description: 'Commercial project for a digital product with a clear structure to present value, authority and a call to action.', url: 'https://programafxpro.infinityfreeapp.com/' },
      { title: 'The Shelter', image: '/images/Cap_TheShelter-800.webp', description: 'Full platform for an animal shelter with animal management, applications and an admin panel.', url: 'https://theshelter.es/', caseStudy: '/proyectos/the-shelter/' },
    ],
    proceso: {
      eyebrow: 'Process',
      cta: 'Start a project',
      h2: 'Less back and forth, more clarity.',
      steps: [
        { num: '01', title: 'We define the approach', desc: 'What you want to sell, who to and what feeling the website should convey.' },
        { num: '02', title: 'Design and development', desc: 'I build the visual and technical proposal on a fast, publish-ready foundation.' },
        { num: '03', title: 'SEO and indexing', desc: 'I deliver the site with metadata, sitemap, robots and a clean structure for Google.' },
        { num: '04', title: 'Launch', desc: 'I hand it over ready to upload to your hosting with the contact form connected.' },
      ],
    },
    about: {
      eyebrow: 'Profile',
      h2: 'Web development with a business mindset and an eye for visual detail.',
      p: "I'm not looking to build a generic website. I want people who visit to notice there's a carefully crafted brand, a well-thought-out structure, and someone who knows what they're doing.",
      stackLabel: 'Technologies and approach',
    },
    reviews: { eyebrow: 'Reviews', h2: 'What my clients say.' },
    quotes: [
      { id: 'romina', quote: '“From the beginning he understood exactly what I needed and was present and available for every detail of the process, always with great patience and commitment.”', author: 'Romina Zambrano · Google review (translated)' },
      { id: 'angel', quote: '“He built our website on time and as agreed, always willing to make the necessary changes to the site, and always with a very good attitude and willingness.”', author: 'Ángel, Enreo Corbatas · Google review (translated)' },
      { id: 'lucia', quote: '“A few weeks ago I contacted Rafael to digitalise my business and he helped me with a website. Very happy with his work, very kind, I recommend him.”', author: 'Lucía · Google review (translated)' },
    ],
    faq: {
      eyebrow: 'FAQ',
      h2: 'Before hiring a web designer in Seville.',
      more: 'See website prices in Seville (in Spanish)',
      items: [
        { q: 'How much does website design cost?', a: 'Corporate websites start at €249, landing pages at €199 and online stores at €299. Before we start, I send you a fixed proposal with what is included, the timeline and the price. Maintenance is separate.' },
        { q: 'How long does a website take?', a: 'A corporate website with 4 to 6 pages usually takes two or three weeks once we have the content. For larger projects, the proposal includes the timeline.' },
        { q: 'Who will I deal with during the project?', a: 'Always me. I am a freelance web designer in Seville and I handle both design and development, with no intermediaries.' },
        { q: 'Do you only work with businesses in Seville?', a: 'No. I am based in Seville, but I work with businesses across Spain and we can meet by video call.' },
        { q: 'Does web design include SEO?', a: 'It includes the technical foundation Google needs to read and index the site. Rankings also depend on competition and content; in-depth SEO is a separate service.' },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      ctaForm: 'Go to the contact form',
      phoneLabel: 'Or by phone:',
      h2: "Tell me what you want to build and I'll get back to you with a real proposal.",
      p: 'Write to me through the form or directly by email and I will reply with a proposal tailored to your project, with no commitment.',
    },
  },
}

const stack = ['React', 'JavaScript', 'PHP', 'HTML', 'CSS', 'SEO On-Page', 'Vite', 'Responsive Design']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState('es')

  const t = translations[lang]

  useEffect(() => {
    document.title = 'Diseño web en Sevilla | Rafael Verdugo, diseñador freelance'
  }, [])

  // ── Scroll reveal refs ──────────────────────────────
  const heroCopyRef      = useScrollReveal()
  const heroVisualRef    = useScrollReveal()
  const metricsGridRef   = useStaggerReveal(100)
  const servicesTitleRef = useScrollReveal()
  const servicesGridRef  = useStaggerReveal(120)
  const portfolioTitleRef  = useScrollReveal()
  const projectsGridRef    = useScrollReveal()
  const softwaresTitleRef  = useScrollReveal()
  const softwaresGridRef   = useStaggerReveal(120)
  const processTitleRef    = useScrollReveal()
  const processGridRef     = useStaggerReveal(110)
  const aboutCopyRef     = useScrollReveal()
  const stackPanelRef    = useScrollReveal()
  const quotesTitleRef   = useScrollReveal()
  const quotesRef        = useStaggerReveal(150)
  const faqTitleRef      = useScrollReveal()
  const contactTitleRef  = useScrollReveal()
  const contactLayoutRef = useScrollReveal()

  // El menú lleva a páginas; la portada se lee haciendo scroll y cada sección enlaza a la suya
  const navItems = [
    { href: '/servicios/', label: t.nav.servicios },
    { href: '/proyectos/', label: t.nav.proyectos },
    { href: '/blog/',      label: t.nav.blog },
    { href: '/contacto/',  label: t.nav.contacto },
  ]

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="Ir al inicio" onClick={() => setMenuOpen(false)}>
          <img className="brand-photo" src="/images/Yo.webp" alt="Rafael Verdugo" width="46" height="46" />
          <span className="brand-copy">
            <strong>Rafael Verdugo</strong>
            <small>{t.brandSubtitle}</small>
          </span>
        </a>

        <nav className="nav">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="topbar-right">
          {/* Selector de idioma */}
          <button
            type="button"
            className="lang-toggle"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
            aria-label="Cambiar idioma"
          >
            <span className={lang === 'es' ? 'lang-active' : ''}>ES</span>
            <span className="lang-sep">|</span>
            <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
          </button>

          <a className="nav-cta" href="/contacto/">
            {t.nav.cta}
          </a>
        </div>

        <button
          type="button"
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="button button-primary mobile-menu-cta" href="/contacto/" onClick={() => setMenuOpen(false)}>
            {t.nav.cta}
          </a>
          {/* Lang toggle mobile */}
          <button
            type="button"
            className="lang-toggle lang-toggle-mobile"
            onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
          >
            <span className={lang === 'es' ? 'lang-active' : ''}>ES</span>
            <span className="lang-sep">|</span>
            <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
          </button>
        </div>
      </header>

      <main>
        {/* ── Hero ── */}
        <section className="hero-section" id="inicio">
          <div ref={heroCopyRef} className="hero-copy reveal-left">
            <p className="eyebrow">{t.hero.eyebrow}</p>
            <h1>{t.hero.h1}</h1>
            <p className="hero-text">{t.hero.text}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="/contacto/">
                {t.hero.btnPrimary}
              </a>
              <a className="button button-secondary" href="/proyectos/">
                {t.hero.btnSecondary}
              </a>
            </div>

            <div ref={metricsGridRef} className="metric-grid stagger-children">
              {t.metrics.map((item, i) => (
                <article className="metric-card" key={i}>
                  <h3>{item.value}</h3>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>
          </div>

          <div ref={heroVisualRef} className="hero-visual reveal-right">
            <div className="hero-image-wrap">
              <img
                src="/images/Yo.webp"
                alt="Rafael Verdugo, desarrollador web freelance en Sevilla"
                className="hero-image"
                width="967"
                height="1290"
                fetchPriority="high"
              />
            </div>

            <div className="hero-panel">
              <p>{t.heroPanel.intro}</p>
              <ul>
                {t.heroPanel.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Servicios ── */}
        <section className="section intro-section" id="servicios">
          <div ref={servicesTitleRef} className="section-heading reveal">
            <p className="eyebrow">{t.services.eyebrow}</p>
            <h2>{t.services.h2}</h2>
            <p>{t.services.p}</p>
          </div>

          <div ref={servicesGridRef} className="service-grid stagger-children">
            {t.services.cards.map((service) => (
              <article className="service-card" key={service.href}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p className="service-card-price">{service.price}</p>
                <a className="card-link" href={service.href}>
                  {t.services.saberMas} →
                </a>
              </article>
            ))}
          </div>

          <p className="section-more">
            <a href="/servicios/">{t.services.verTodos} →</a>
          </p>
          {lang === 'es' ? (
            <p className="section-more">
              <a href="/revision-gratis-web-sevilla/">¿No sabes por dónde empezar? Revisión gratuita de tu web y tu ficha de Google →</a>
            </p>
          ) : null}
        </section>

        {/* ── Portfolio ── */}
        <section className="section portfolio-section" id="proyectos">
          <div ref={portfolioTitleRef} className="section-heading reveal">
            <p className="eyebrow">{t.portfolio.eyebrow}</p>
            <h2>{t.portfolio.h2}</h2>
          </div>

          <div ref={projectsGridRef} className="reveal">
            <ProjectCarousel projects={t.projects} labels={t.portfolio} startIndex={2} />
          </div>
        </section>

        <p className="section-more">
          <a href="/proyectos/">{t.portfolio.verTodos} →</a>
        </p>

        {/* ── Softwares ── */}
        <section className="section softwares-section" id="softwares">
          <div ref={softwaresTitleRef} className="section-heading reveal">
            <p className="eyebrow">{t.softwares.eyebrow}</p>
            <h2>{t.softwares.h2}</h2>
            <p>{t.softwares.p}</p>
          </div>

          <div ref={softwaresGridRef} className="softwares-grid stagger-children">
            <article className="software-card">
              <div className="software-card-inner">
                <div className="software-logo-wrap">
                  <img
                    src="/images/AppointDate.webp"
                    alt="Logo de AppointDate, software de gestión de citas"
                    className="software-logo"
                    width="677"
                    height="369"
                    loading="lazy"
                  />
                </div>
                <div className="software-body">
                  <h3>AppointDate</h3>
                  <p>{t.softwares.appointdate.description}</p>
                  <Link to="/AppointDate/" className="software-cta">
                    {t.softwares.appointdate.cta} →
                  </Link>
                </div>
              </div>
            </article>
          </div>
          <p className="section-more">
            <a href="/software-a-medida/">{t.softwares.verMas} →</a>
          </p>
        </section>

        {/* ── Proceso ── */}
        <section className="section process-section" id="proceso">
          <div ref={processTitleRef} className="section-heading reveal">
            <p className="eyebrow">{t.proceso.eyebrow}</p>
            <h2>{t.proceso.h2}</h2>
          </div>

          <div ref={processGridRef} className="process-grid stagger-children">
            {t.proceso.steps.map((step) => (
              <article key={step.num}>
                <span>{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </article>
            ))}
          </div>

          <p className="section-more">
            <a href="/contacto/">{t.proceso.cta} →</a>
          </p>
        </section>

        {/* ── Sobre mí / Stack ── */}
        <section className="section about-strip">
          <div ref={aboutCopyRef} className="about-copy reveal-left">
            <p className="eyebrow">{t.about.eyebrow}</p>
            <h2>{t.about.h2}</h2>
            <p>{t.about.p}</p>
          </div>

          <div ref={stackPanelRef} className="stack-panel reveal-right">
            <p>{t.about.stackLabel}</p>
            <div className="stack-list">
              {stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Opiniones ── */}
        <section className="section" id="opiniones">
          <div ref={quotesTitleRef} className="section-heading reveal">
            <p className="eyebrow">{t.reviews.eyebrow}</p>
            <h2>{t.reviews.h2}</h2>
          </div>

          <div ref={quotesRef} className="quotes-section stagger-children">
            {t.quotes.map((item) => (
              <blockquote className="quote-card" key={item.id}>
                <p>{item.quote}</p>
                <footer>{item.author}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* ── Preguntas frecuentes ── */}
        <section className="section" id="preguntas">
          <div ref={faqTitleRef} className="section-heading reveal">
            <p className="eyebrow">{t.faq.eyebrow}</p>
            <h2>{t.faq.h2}</h2>
          </div>

          {t.faq.items.map((item) => (
            <details className="faq" key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}

          <p className="section-more">
            <a href="/blog/cuanto-cuesta-una-pagina-web-en-sevilla/">{t.faq.more} →</a>
          </p>
        </section>

        {/* ── Contacto ── */}
        <section className="section contact-section" id="contacto">
          <div ref={contactTitleRef} className="section-heading contact-heading reveal">
            <p className="eyebrow">{t.contact.eyebrow}</p>
            <h2>{t.contact.h2}</h2>
            <p>{t.contact.p}</p>
          </div>

          <div ref={contactLayoutRef} className="hero-actions contact-cta-actions reveal">
            <a className="button button-primary" href="/contacto/">
              {t.contact.ctaForm}
            </a>
            <a className="button button-secondary" href="mailto:rafa@rafaelverdugo.com">
              rafa@rafaelverdugo.com
            </a>
          </div>
          <p className="section-more">
            {t.contact.phoneLabel}{' '}
            <a href="tel:+34621000706">621 000 706</a> ·{' '}
            <a href="https://wa.me/34621000706" target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
