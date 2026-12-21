// Páginas de servicio. Cada una apunta a una búsqueda concreta y enlaza con
// proyectos y artículos relacionados. `pending: true` = no se publica todavía.

export const services = [
  {
    slug: 'paginas-web-empresas-sevilla',
    lastmod: '2026-11-30',
    priceFrom: 249,
    price: 'Web corporativa desde 249 €',
    maintenanceFrom: 49,
    path: '/paginas-web-empresas-sevilla/',
    navLabel: 'Páginas web para empresas',
    serviceType: 'Diseño de páginas web para empresas',
    seo: {
      title: 'Páginas web para empresas en Sevilla | Rafael Verdugo',
      description:
        'Creo la web corporativa de tu empresa en Sevilla: diseño a medida, textos que venden, formulario y SEO incluido. Desde 249 €, con trato directo.',
    },
    eyebrow: 'Páginas web para empresas',
    h1: 'Páginas web para empresas de Sevilla que quieren clientes, no solo una web bonita.',
    intro:
      'Diseño y programo la página web de tu empresa o negocio: webs corporativas a medida para pymes, comercios y profesionales de Sevilla, rápidas, claras, adaptadas al móvil y preparadas desde el primer día para que Google las entienda.',
    highlights: [
      { title: 'Trato directo', text: 'Hablas siempre conmigo, de principio a fin. Sin intermediarios ni cuentas que pasan de mano en mano.' },
      { title: 'Diseño a medida', text: 'Nada de plantillas genéricas: la web se diseña alrededor de tu negocio y de lo que tus clientes necesitan ver.' },
      { title: 'Lista para Google', text: 'Estructura, metadatos, velocidad y datos estructurados incluidos en el precio, no como extra.' },
    ],
    blocks: [
      { h2: 'Qué incluye una web conmigo' },
      {
        p: 'Cada proyecto es distinto, pero una web corporativa estándar sale de mis manos con todo lo necesario para empezar a funcionar:',
      },
      {
        ul: [
          '**Diseño a medida** de todas las páginas, pensado primero para móvil, que es desde donde entra la mayoría de tus visitas.',
          '**Textos ordenados para vender**: te ayudo a estructurar qué decir, en qué orden y con qué llamadas a la acción.',
          '**Formulario de contacto funcional** que llega directamente a tu correo, con protección básica contra spam.',
          '**SEO técnico de base**: títulos y descripciones por página, sitemap, robots.txt, datos estructurados y URLs limpias.',
          '**Velocidad**: imágenes optimizadas, código ligero y carga rápida, también con conexiones móviles lentas.',
          '**Analítica** (Google Analytics) y aviso de cookies para que sepas cuántas visitas recibes y de dónde vienen.',
          '**Publicación en tu hosting** con tu dominio y certificado SSL, o te ayudo a contratarlos si aún no los tienes.',
        ],
      },
      { h2: 'Para quién es este servicio' },
      {
        p: 'Trabajo sobre todo con negocios y profesionales de Sevilla y alrededores que necesitan una web seria para captar clientes: clínicas, centros de formación, despachos, comercios, restaurantes, asociaciones o profesionales independientes. También con proyectos de cualquier punto de España, porque todo el proceso se puede hacer en remoto.',
      },
      {
        p: 'Si lo que necesitas es una sola página para una campaña o un lanzamiento, quizá te encaje mejor una [landing page](/landing-pages/). Y si vas a vender productos online, mira el servicio de [tiendas online](/diseno-tiendas-online-sevilla/).',
      },
      { h2: 'Cómo trabajo' },
      {
        ol: [
          '**Llamada inicial**: me cuentas tu negocio, tus clientes y qué esperas de la web. Te digo qué haría y te paso una propuesta cerrada.',
          '**Estructura y contenidos**: definimos las páginas y qué va en cada una. Si no tienes textos, te ayudo a prepararlos.',
          '**Diseño y desarrollo**: te enseño la web en una dirección de pruebas para que la revises antes de publicarla.',
          '**Publicación y SEO**: la subo a tu dominio, la doy de alta en Google Search Console y compruebo que se indexa bien.',
          '**Acompañamiento**: después del lanzamiento sigo disponible para cambios, dudas y mejoras.',
        ],
      },
      { h2: '¿Por qué un freelance y no una agencia?' },
      {
        p: 'Una agencia puede tener sentido para proyectos muy grandes. Para la mayoría de negocios, trabajar con un freelance significa hablar siempre con la persona que hace el trabajo, decisiones más rápidas y un precio que no tiene que cubrir la estructura de una empresa. A cambio, yo me comprometo a una cosa: que la web funcione para tu negocio, no solo que quede bien en una captura.',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto tarda en estar lista una web?',
        a: 'Una web corporativa de entre 4 y 6 páginas suele estar lista en dos o tres semanas desde que tenemos los contenidos. Los proyectos más grandes o con funcionalidades a medida llevan más tiempo, y siempre te doy un plazo cerrado en la propuesta.',
      },
      {
        q: '¿Podré cambiar textos e imágenes yo mismo?',
        a: 'Sí, si lo necesitas. Según el proyecto puedo preparar la web para que edites contenidos sin tocar código, o encargarme yo de los cambios cuando me los pidas.',
      },
      {
        q: '¿Trabajas solo en Sevilla?',
        a: 'Estoy en Sevilla y me gusta conocer en persona a los clientes de aquí, pero trabajo con negocios de toda España. Las reuniones se pueden hacer por videollamada.',
      },
      {
        q: '¿La web aparecerá en Google?',
        a: 'La entrego con todo lo técnico listo para que Google la indexe y la entienda, y la doy de alta en Search Console. Aparecer en las primeras posiciones depende también de la competencia y del contenido; si quieres trabajarlo a fondo, tengo un servicio específico de [SEO técnico](/seo-sevilla/).',
      },
    ],
    relatedProjects: ['romina-zambrano', 'the-shelter', 'licencia-de-armas-facil', 'ies-margarita-salas'],
    relatedPosts: ['rediseno-web-sin-perder-posiciones', 'pagina-web-academia-baile-yoga-sevilla', 'disenador-web-freelance-o-agencia-en-sevilla', 'pagina-web-para-restaurantes-en-sevilla', 'cuanto-cuesta-una-pagina-web-en-sevilla', 'que-preguntar-antes-de-contratar-un-disenador-web'],
  },
  {
    slug: 'diseno-tiendas-online-sevilla',
    lastmod: '2026-12-14',
    priceFrom: 299,
    price: 'Tienda online desde 299 €',
    maintenanceFrom: 69,
    path: '/diseno-tiendas-online-sevilla/',
    navLabel: 'Tiendas online',
    serviceType: 'Desarrollo de tiendas online',
    seo: {
      title: 'Diseño de tiendas online en Sevilla | Rafael Verdugo',
      description:
        'Diseño de tiendas online en Sevilla con WooCommerce o a medida: catálogo, pago seguro y gestión de pedidos. Desde 299 €, con un caso real.',
    },
    eyebrow: 'Tiendas online en Sevilla',
    h1: 'Diseño de tiendas online en Sevilla pensadas para vender, con una compra sin fricciones.',
    intro:
      'Desarrollo tiendas online y páginas de venta para negocios que quieren vender por internet sin depender de una agencia. Me encargo del diseño, de la parte técnica y de que el proceso de compra sea rápido y fiable, desde el móvil y desde el ordenador.',
    highlights: [
      { title: 'Pago seguro', text: 'Integración con pasarelas de pago para que tus clientes paguen con tarjeta de forma segura.' },
      { title: 'Rápida en móvil', text: 'Cada segundo de carga cuenta en una compra. La tienda se optimiza para cargar rápido.' },
      { title: 'Fácil de gestionar', text: 'Productos, pedidos y clientes desde un panel, sin necesitar conocimientos técnicos.' },
    ],
    blocks: [
      { h2: 'Qué tipo de tiendas hago' },
      {
        ul: [
          '**Tiendas de catálogo**: productos físicos con variantes, stock y envíos.',
          '**Venta de productos digitales e infoproductos**: cursos, guías o accesos a una plataforma, con pago único o recurrente.',
          '**Páginas de venta y funnels**: una página enfocada en vender un único producto o servicio, con su proceso de pago integrado.',
        ],
      },
      {
        p: 'Dos ejemplos reales: [Enreo Corbatas](/proyectos/enreo-corbatas/), una tienda en WordPress y WooCommerce para una marca de corbatas hechas a mano, y [Licencia de Armas Fácil](/proyectos/licencia-de-armas-facil/), una plataforma de formación con venta online, pago único y área privada para los alumnos.',
      },
      { h2: 'Lo que cuido en cada tienda' },
      {
        ul: [
          '**Fichas de producto que venden**: fotos bien optimizadas, beneficios claros, precio visible y botón de compra donde se espera.',
          '**Proceso de compra corto**: los pasos justos para pagar, sin formularios eternos ni registros obligatorios innecesarios.',
          '**Confianza**: políticas de envío y devolución claras, datos de contacto visibles y pago seguro.',
          '**SEO para e-commerce**: URLs limpias, categorías bien estructuradas y datos estructurados de producto para que Google muestre precio y disponibilidad.',
          '**Medición**: analítica configurada para saber de dónde vienen las ventas.',
        ],
      },
      { h2: 'Caso real: la tienda de Enreo Corbatas' },
      {
        p: 'Enreo Corbatas vende corbatas de seda de diseño propio y hechas a mano. Les hice su tienda online con **WordPress y WooCommerce**: portada con la personalidad de la marca, catálogo con fichas de producto, carrito y proceso de compra. Además, les enseñé a gestionarla ellos mismos, para que puedan subir productos y hacer cambios sin depender de nadie.',
      },
      {
        note: '«Siempre dispuesto a hacer los cambios necesarios […] Aparte te explica cómo gestionar tu mismo los cambios y resuelve dudas cuando han hecho falta. 100% recomendable sin duda.» Ángel, de Enreo Corbatas (reseña en Google).',
      },
      {
        p: 'Tienes el proyecto completo en el [caso de estudio de Enreo Corbatas](/proyectos/enreo-corbatas/).',
      },
      { h2: 'WooCommerce, Shopify o tienda a medida' },
      {
        ul: [
          '**WooCommerce** (sobre WordPress): la tienda es tuya, en tu propio hosting, sin cuota mensual de plataforma. Es la opción que usé en la tienda de Enreo.',
          '**Shopify**: muy cómodo, pero pagas una cuota mensual a la plataforma y dependes de sus aplicaciones para muchas funciones.',
          '**A medida**: tiene sentido cuando lo que vendes no encaja en una tienda estándar, como accesos a una plataforma de formación o reservas con pago.',
        ],
      },
      {
        p: 'Si quieres comparar con calma, lo explico en [cómo crear una tienda online: Shopify, WooCommerce o a medida](/blog/como-crear-una-tienda-online/).',
      },
      { h2: 'Cuánto cuesta una tienda online en Sevilla' },
      {
        p: 'Mis tiendas online parten de **299 €**, con un mantenimiento desde **69 €/mes**. Es un precio de partida: el precio final depende de lo que necesite tu tienda, y siempre te lo doy cerrado en la propuesta antes de empezar.',
      },
      {
        ul: [
          '**Lo que hace subir el precio**: muchos productos o variantes (tallas, colores), integraciones con otros programas, varios idiomas o funciones especiales como suscripciones.',
          '**Gastos aparte**: el dominio, el hosting y las comisiones que cobra la pasarela de pago por cada venta.',
        ],
      },
      {
        p: 'Tienes todos mis precios en [cuánto cuesta una página web en Sevilla](/blog/cuanto-cuesta-una-pagina-web-en-sevilla/).',
      },
      { h2: 'Cómo trabajamos' },
      {
        p: 'Empezamos por entender qué vendes, a quién y cómo gestionas hoy los pedidos. Con eso te propongo la solución que mejor encaja: a veces es una tienda completa y otras, para empezar a validar, basta con una página de venta bien hecha. Te paso una propuesta cerrada con plazos y precio antes de empezar.',
      },
    ],
    faqs: [
      {
        q: '¿Qué pasarelas de pago puedo usar?',
        a: 'Las habituales en España: pago con tarjeta a través de Stripe o de la pasarela de tu banco (Redsys), y otras opciones como PayPal o Bizum según la plataforma y tu banco.',
      },
      {
        q: '¿Puedo empezar con pocos productos?',
        a: 'Sí, y muchas veces es lo más sensato. La tienda se construye para poder crecer: empezar con un catálogo pequeño te permite validar antes de invertir más.',
      },
      {
        q: '¿Cuánto cuesta una tienda online?',
        a: 'Mis tiendas online parten de 299 €, más un mantenimiento desde 69 €/mes. El precio final depende del número de productos y de las funciones que necesites, y te lo doy cerrado antes de empezar.',
      },
      {
        q: '¿Qué plataforma usas, WooCommerce o Shopify?',
        a: 'Para tiendas de catálogo suelo recomendar WooCommerce sobre WordPress, porque la tienda queda en tu hosting y no pagas cuota mensual a una plataforma. Si tu caso encaja mejor con Shopify o con algo a medida, te lo digo en la propuesta.',
      },
      {
        q: '¿Puedo vender a toda España?',
        a: 'Sí. Se configuran zonas de envío con sus tarifas (por ejemplo, península, Baleares o envío local), y puedes cambiarlas tú cuando quieras desde el panel.',
      },
      {
        q: '¿Me encargo yo de los pedidos?',
        a: 'Tú gestionas los pedidos desde el panel de la tienda; yo te dejo todo configurado y te enseño a usarlo. Si algo falla o quieres una mejora, me escribes.',
      },
    ],
    relatedProjects: ['enreo-corbatas', 'licencia-de-armas-facil', 'the-shelter'],
    relatedPosts: ['vender-online-comercio-pequeno-sevilla', 'como-crear-una-tienda-online', 'cuanto-cuesta-una-pagina-web-en-sevilla', 'landing-page-o-web-corporativa'],
  },
  {
    slug: 'landing-pages',
    priceFrom: 199,
    price: 'Landing page desde 199 €',
    maintenanceFrom: 40,
    path: '/landing-pages/',
    navLabel: 'Landing pages',
    serviceType: 'Diseño de landing pages',
    seo: {
      title: 'Diseño de landing pages que convierten | Rafael Verdugo',
      description:
        'Diseño de landing pages para captar contactos, vender un servicio o lanzar una campaña: rápidas, con un solo objetivo y medibles. Desde 199 €.',
    },
    eyebrow: 'Diseño de landing pages',
    h1: 'Landing pages con un solo objetivo: que el visitante dé el siguiente paso.',
    intro:
      'Una landing page es una página diseñada para una única acción: pedir presupuesto, reservar, apuntarse o comprar. Las diseño y programo para que carguen rápido, se entiendan en segundos y conviertan las visitas de tus campañas en contactos reales.',
    highlights: [
      { title: 'Un objetivo', text: 'Todo en la página empuja hacia la misma acción. Sin menús que distraigan ni ruido.' },
      { title: 'Rápida', text: 'Si pagas por anuncios, cada segundo de carga es dinero perdido. Código ligero e imágenes optimizadas.' },
      { title: 'Medible', text: 'Analítica y eventos de conversión configurados para saber qué funciona.' },
    ],
    blocks: [
      { h2: 'Cuándo necesitas una landing page' },
      {
        ul: [
          'Vas a lanzar una **campaña de anuncios** en Google, Instagram o Facebook y necesitas una página a la que enviar el tráfico.',
          'Quieres **validar un servicio o un producto** nuevo antes de invertir en una web completa.',
          'Organizas un **evento, una formación o un lanzamiento** con fecha y plazas limitadas.',
          'Tienes una web general pero quieres una página específica para **captar un tipo concreto de cliente**.',
        ],
      },
      {
        p: 'Si lo que buscas es presentar tu negocio completo, con varias secciones y servicios, probablemente necesitas una [web corporativa](/paginas-web-empresas-sevilla/). Lo explico con más detalle en [landing page o web corporativa: qué necesita tu negocio](/blog/landing-page-o-web-corporativa/).',
      },
      { h2: 'Cómo construyo una landing que convierte' },
      {
        ol: [
          '**Un mensaje principal claro** en la primera pantalla: qué ofreces, para quién y por qué elegirte.',
          '**Beneficios antes que características**: lo que gana el cliente, no la lista técnica.',
          '**Pruebas de confianza**: opiniones, casos, logos, garantías o cifras reales si las tienes.',
          '**Una llamada a la acción repetida** en los puntos clave, siempre con el mismo objetivo.',
          '**Formulario corto**: solo los datos imprescindibles. Cada campo de más reduce los envíos.',
          '**Medición**: Analytics y, si haces anuncios, los eventos de conversión para optimizar las campañas.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Una landing page sirve para posicionar en Google?',
        a: 'Puede posicionar para búsquedas muy concretas, pero su función principal es convertir el tráfico que ya le llega, normalmente de anuncios, redes o email. Para posicionar de forma amplia es mejor una web con varias páginas y contenido.',
      },
      {
        q: '¿Puedo tener la landing en mi dominio?',
        a: 'Sí. Puede ir en tu dominio principal (por ejemplo, tudominio.com/oferta) o en un subdominio, según cómo esté montada tu web actual.',
      },
      {
        q: '¿Cuánto tarda?',
        a: 'Una landing page suele estar lista en una o dos semanas desde que tenemos claro el mensaje y los contenidos.',
      },
    ],
    relatedProjects: ['licencia-de-armas-facil'],
    relatedPosts: ['que-debe-tener-una-landing-page', 'cuanto-cuesta-una-landing-page', 'landing-page-o-web-corporativa'],
  },
  {
    slug: 'seo-sevilla',
    priceFrom: 99,
    price: 'Auditoría SEO desde 99 €',
    maintenanceFrom: 149,
    monthlyLabel: 'plan SEO mensual',
    // Auditoría y plan mensual son alternativas, no se suman
    priceJoin: 'o',
    path: '/seo-sevilla/',
    lastmod: '2026-12-21',
    navLabel: 'Posicionamiento web',
    serviceType: 'Posicionamiento web y SEO local',
    seo: {
      title: 'Consultor SEO en Sevilla | Posicionamiento en Google',
      description:
        'Consultor SEO freelance en Sevilla: posicionamiento web y SEO local. Auditoría SEO desde 99 € o plan desde 149 €/mes. Pide presupuesto sin compromiso.',
    },
    eyebrow: 'Consultor SEO en Sevilla',
    h1: 'Posicionamiento web en Sevilla para que Google te muestre a quien te está buscando.',
    intro:
      'Muchas webs no aparecen en Google por problemas técnicos que nadie ha revisado: páginas que no se indexan, títulos repetidos, contenido que solo existe tras ejecutar JavaScript o una velocidad que espanta a las visitas. Reviso tu web a fondo, te explico qué falla en lenguaje claro y lo arreglo.',
    highlights: [
      { title: 'Auditoría clara', text: 'Un informe con los problemas ordenados por impacto, sin jerga innecesaria.' },
      { title: 'Cambios aplicados', text: 'No me quedo en el informe: si quieres, implemento yo las mejoras.' },
      { title: 'SEO local', text: 'Para negocios de Sevilla: ficha de Google Business, datos locales y búsquedas de tu zona.' },
    ],
    blocks: [
      { h2: 'Qué reviso en una auditoría SEO' },
      {
        ul: [
          '**Indexación**: qué páginas ve Google, cuáles no y por qué. Errores 404, redirecciones, duplicados y canonicals.',
          '**Contenido visible para buscadores**: si tu web depende de JavaScript, compruebo que Google y los buscadores con IA pueden leerla.',
          '**Títulos, descripciones y encabezados** de cada página, y si responden a lo que busca tu cliente.',
          '**Velocidad y Core Web Vitals**: tiempos de carga, peso de imágenes y estabilidad visual en móvil.',
          '**Datos estructurados** (Schema.org) para que Google entienda quién eres, qué ofreces y dónde.',
          '**SEO local**: coherencia de nombre, dirección y teléfono, ficha de Google Business y páginas por servicio y zona.',
          '**Visibilidad en buscadores con IA** como ChatGPT o Perplexity: acceso de sus rastreadores y contenido fácil de citar.',
        ],
      },
      { h2: 'Posicionamiento en Google y en buscadores en Sevilla' },
      {
        p: 'Cuando alguien busca «fontanero», «dentista» o «abogado» en Sevilla, Google le enseña primero el mapa con negocios cercanos y después las webs. Trabajo las dos cosas: el posicionamiento de tu web en los resultados normales y el de tu ficha de Google Business en el mapa. Y como cada vez más gente busca también en Bing o pregunta a asistentes como ChatGPT, preparo tu web para que la entiendan todos los buscadores, no solo Google.',
      },
      { h2: 'Consultor SEO en Sevilla: trabajas directamente conmigo' },
      {
        p: 'No soy una agencia con cuentas que pasan de mano en mano: soy un consultor SEO freelance en Sevilla y hago yo mismo la auditoría, las recomendaciones y los cambios. Eso significa que sabes en todo momento quién está tocando tu web, qué se ha hecho y por qué, y que el plan SEO se adapta a tu negocio y a tu zona en lugar de ser una plantilla.',
      },
      {
        ul: [
          '**Auditoría y plan SEO** con prioridades claras: qué arreglar primero y qué puede esperar.',
          '**Posicionamiento SEO local**: ficha de Google Business, reseñas, datos locales y páginas por servicio.',
          '**Implementación**: no te dejo un PDF; los cambios los aplico yo o junto a quien mantenga tu web.',
        ],
      },
      { h2: 'Presupuesto de posicionamiento web en Sevilla: auditoría y plan mensual' },
      // Mismo texto que la publicación de la ficha de Google del 30 nov 2026
      {
        p: '¿Cuánto cuesta mejorar el posicionamiento de tu web en Sevilla? Mi auditoría SEO parte de 99 €: reviso tu web, tu Search Console y tu ficha de Google, y te explico qué arreglar primero en una videollamada de 30 minutos. Si prefieres que me encargue yo, el plan mensual parte de 149 €.',
      },
      {
        ul: [
          '**Auditoría SEO básica: desde 99 €.** Reviso tu web en Search Console (indexación, errores y búsquedas por las que ya apareces), los títulos y descripciones, la velocidad en móvil, los datos estructurados y tu ficha de Google Business. Te entrego un informe corto con las mejoras ordenadas por impacto y te lo explico en una videollamada de 30 minutos.',
          '**Plan SEO mensual: desde 149 €/mes.** Aplico las mejoras, trabajo el SEO local (ficha de Google, reseñas y directorios), el contenido y hago seguimiento cada mes con los datos de Search Console.',
        ],
      },
      {
        note: 'Precios de partida, en euros. La auditoría básica no incluye aplicar los cambios: puedes hacerlo tú, encargármelo aparte o pasar al plan mensual.',
      },
      {
        p: 'Para darte un presupuesto cerrado necesito la dirección de tu web, a qué te dedicas y en qué zona trabajas. Si aún no sabes qué necesitas, empieza por la [revisión gratuita de tu web y tu ficha de Google](/revision-gratis-web-sevilla/). Y si vendes productos por internet, el SEO empieza por cómo está montada la tienda: lo explico en [tiendas online en Sevilla](/diseno-tiendas-online-sevilla/).',
      },
      { h2: 'Un ejemplo: mi propia web' },
      {
        p: 'Esta misma web es el mejor ejemplo. Estaba hecha en React y el HTML que recibía Google llegaba vacío; cualquier dirección inventada devolvía la portada en lugar de un error, y la versión con www no redirigía. Lo corregí con pre-renderizado, errores 404 reales, redirecciones 301, imágenes de 2 MB reducidas a menos de 40 KB y datos estructurados completos. Es el mismo trabajo que hago en las webs de mis clientes.',
      },
      {
        p: 'Y el trabajo no acaba al publicar. En las semanas siguientes, revisando Search Console, encontré y corregí otros problemas que también veo a menudo en las webs de mis clientes:',
      },
      {
        ul: [
          '**Una página que Google no llegaba a leer.** La de tiendas online llevaba dos meses sin que Google la rastreara, aunque no tenía ningún bloqueo. Le cambié la dirección con una redirección 301 y quedó indexada en dos días.',
          '**Una ficha de Google mal configurada.** La zona de servicio incluía «España» entera en lugar de las zonas en las que de verdad trabajo, y el horario decía «abierto 24 horas». Ahora coinciden con la realidad y con la web.',
          '**Artículos que suben semana a semana.** Revisando qué búsquedas traían visitas, mejoré los títulos y el contenido de las páginas que estaban cerca de la primera página. Una de ellas ya aparece en primera página para «cómo anunciarse en Google Maps».',
        ],
      },
      { h2: 'Cómo trabajamos' },
      {
        ol: [
          '**Auditoría** de tu web y de tu situación en Google (con acceso a Search Console si lo tienes).',
          '**Informe priorizado**: qué está bloqueando tu posicionamiento, qué es mejorable y qué puede esperar.',
          '**Implementación** de los cambios, por mi parte o junto a quien mantenga tu web.',
          '**Seguimiento** de la indexación y de la evolución en las semanas siguientes.',
        ],
      },
      {
        p: 'Si quieres entender primero por qué tu web podría no estar apareciendo, empieza por este artículo: [por qué mi web no aparece en Google](/blog/por-que-mi-web-no-aparece-en-google/).',
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta una auditoría SEO en Sevilla?',
        a: 'Mi auditoría SEO básica cuesta desde 99 €: reviso tu web, tu Search Console y tu ficha de Google y te explico las mejoras en una videollamada. Si prefieres que me encargue de todo, el plan SEO mensual es desde 149 €/mes.',
      },
      {
        q: '¿En cuánto tiempo se notan los resultados?',
        a: 'Los arreglos técnicos (indexación, errores, velocidad) suelen notarse en unas semanas, cuando Google vuelve a rastrear la web. Subir posiciones en búsquedas competidas es un trabajo de meses que depende también del contenido y de la competencia.',
      },
      {
        q: '¿Qué incluye un plan SEO?',
        a: 'Una auditoría de tu web y de tu presencia en Google, una lista de mejoras ordenadas por impacto, la implementación de los cambios técnicos y de contenido, el trabajo de SEO local (ficha de Google, reseñas, directorios) y un seguimiento con datos de Search Console. Te paso un presupuesto cerrado según lo que necesite tu web.',
      },
      {
        q: '¿Me garantizas el primer puesto en Google?',
        a: 'No, y desconfía de quien lo haga: nadie controla el algoritmo de Google. Lo que sí te garantizo es que tu web no tendrá problemas técnicos que te impidan competir y que sabrás exactamente qué se ha hecho y por qué.',
      },
      {
        q: '¿Sirve si mi web está hecha con WordPress u otra plataforma?',
        a: 'Sí. La auditoría vale para cualquier web. La implementación depende de la plataforma, pero la mayoría de mejoras se pueden aplicar en WordPress, Shopify, webs a medida y otras.',
      },
    ],
    relatedProjects: ['ies-margarita-salas'],
    relatedPosts: ['zona-de-servicio-google-business', 'que-hace-un-consultor-seo', 'cuanto-cuesta-el-seo', 'cuanto-tarda-el-seo-en-dar-resultados', 'como-aparecer-en-google-maps'],
  },
  {
    slug: 'software-a-medida',
    priceFrom: 99,
    price: 'Software a medida desde 99 €',
    maintenanceFrom: 69,
    path: '/software-a-medida/',
    navLabel: 'Software a medida',
    serviceType: 'Desarrollo de software a medida',
    seo: {
      title: 'Software a medida en Sevilla para empresas | Rafael Verdugo',
      description:
        'Desarrollo de software a medida en Sevilla: paneles de gestión, reservas y áreas privadas adaptados a cómo trabaja tu negocio. Desde 99 €.',
    },
    eyebrow: 'Software a medida',
    h1: 'Software a medida para que tu negocio deje de depender de hojas de cálculo y procesos a mano.',
    intro:
      'Desarrollo aplicaciones web a medida para negocios: herramientas que se adaptan a cómo trabajas tú, y no al revés. Gestión de clientes, reservas, pedidos, paneles internos o portales para tus clientes, accesibles desde cualquier navegador y sin instalar nada.',
    highlights: [
      { title: 'Hecho para tu proceso', text: 'Partimos de cómo trabajas hoy y construimos solo lo que necesitas, sin pagar por funciones que no vas a usar.' },
      { title: 'Desde cualquier dispositivo', text: 'Aplicaciones web que funcionan en ordenador, tablet y móvil, con acceso por usuario y contraseña.' },
      { title: 'Crece contigo', text: 'Empezamos por lo esencial y añadimos funciones a medida que el negocio las necesita.' },
    ],
    featured: {
      title: 'AppointDate: un ejemplo de software que he desarrollado',
      text: 'AppointDate es mi sistema de gestión de citas y reservas para negocios: agenda, clientes, agenda de empleados, facturación y un portal para que tus clientes reserven online. Es el mejor ejemplo de lo que puedo construir para tu negocio, y también puedes usarlo tal cual.',
      href: '/AppointDate/',
      linkLabel: 'Conocer AppointDate',
      image: '/images/AppointDate.webp',
      imageAlt: 'Logo de AppointDate, software de gestión de citas',
    },
    blocks: [
      { h2: 'Qué tipo de software desarrollo' },
      {
        ul: [
          '**Paneles de gestión internos**: clientes, pedidos, inventario, presupuestos o cualquier dato que hoy está repartido en hojas de cálculo.',
          '**Sistemas de reservas y citas** con disponibilidad en tiempo real, como [AppointDate](/AppointDate/).',
          '**Áreas privadas y portales de clientes**: que tus clientes consulten su información, descarguen documentos o hagan solicitudes.',
          '**Plataformas con panel de administración**, como la de [The Shelter](/proyectos/the-shelter/), donde la protectora gestiona animales y solicitudes de adopción.',
          '**Integraciones** con las herramientas que ya usas: email, pagos, calendarios o facturación.',
        ],
      },
      { h2: '¿Cuándo merece la pena un software a medida?' },
      {
        p: 'No siempre hace falta. Si existe una herramienta estándar que encaja con tu negocio, te lo diré. Un software a medida tiene sentido cuando:',
      },
      {
        ul: [
          'Pierdes horas cada semana en **tareas repetitivas** o copiando datos de un sitio a otro.',
          'Las herramientas del mercado **te obligan a cambiar tu forma de trabajar** o te cobran por funciones que no usas.',
          'Tu información está **repartida** entre hojas de cálculo, emails y notas, y nadie tiene una visión completa.',
          'Quieres ofrecer a tus clientes algo que **te diferencie**, como reservar o consultar su información online.',
        ],
      },
      {
        p: 'Si lo que buscas es algo más pequeño, como enviar avisos automáticos o conectar dos herramientas, quizá te basta con una automatización (desde 79 €). Cuéntamelo y te digo qué encaja mejor.',
      },
      { h2: 'Cómo trabajamos' },
      {
        ol: [
          '**Entendemos el proceso**: me cuentas cómo trabajas hoy y dónde se pierde el tiempo.',
          '**Propuesta cerrada**: qué haría el software, qué quedaría para más adelante, plazo y precio.',
          '**Desarrollo por fases**: te enseño avances en una versión de pruebas para que lo uses y lo ajustemos.',
          '**Puesta en marcha**: lo publico y te enseño a usarlo.',
          '**Mantenimiento**: desde 69 €/mes, adaptado a cada proyecto y detallado en la propuesta.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta un software a medida?',
        a: 'Desde 99 € para herramientas sencillas, más un mantenimiento mensual desde 69 €/mes. Un sistema más completo cuesta más; siempre te paso un precio cerrado antes de empezar. Lo explico en [cuánto cuesta una página web](/blog/cuanto-cuesta-una-pagina-web-en-sevilla/).',
      },
      {
        q: '¿Hace falta instalar algo?',
        a: 'No. Son aplicaciones web: se usan desde el navegador del ordenador, la tablet o el móvil, con acceso por usuario y contraseña.',
      },
    ],
    relatedProjects: ['the-shelter', 'licencia-de-armas-facil'],
    relatedPosts: ['pagina-web-para-clinicas-en-sevilla', 'software-a-medida-o-estandar', 'cuanto-cuesta-una-pagina-web-en-sevilla', 'cuanto-cuesta-mantener-una-pagina-web'],
  },
]

// Servicios sin página propia (por ahora): aparecen en /servicios/ y en el artículo de precios
export const extraServices = [
  {
    name: 'Automatizaciones',
    priceFrom: 79,
    text: 'Elimina tareas repetitivas: avisos y emails automáticos, conexión entre las herramientas que ya usas, formularios que guardan los datos donde los necesitas.',
    href: '/contacto/',
    linkLabel: 'Cuéntame qué quieres automatizar',
  },
]
