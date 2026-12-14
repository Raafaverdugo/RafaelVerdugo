// Artículos del blog. `pending: true` = falta información de Rafael y no se publica
// (el build falla si una página publicada contiene [[PENDIENTE: …]]).

export const posts = [
  {
    slug: 'vender-online-comercio-pequeno-sevilla',
    path: '/blog/vender-online-comercio-pequeno-sevilla/',
    title: 'Vender online desde Sevilla: qué necesita un comercio pequeño antes de abrir su tienda',
    seo: {
      title: 'Vender online desde un comercio pequeño en Sevilla',
      description: 'Qué preparar antes de abrir la tienda online de tu comercio en Sevilla: productos, fotos, envíos, pagos, devoluciones y quién la lleva cada día.',
    },
    excerpt:
      'Antes de elegir plataforma hay que decidir qué vendes, cómo lo envías y quién se ocupa cada día. Lo que conviene tener claro, con un ejemplo real.',
    datePublished: '2026-12-14',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Cuando un comercio pequeño piensa en vender por internet, suele empezar por la pregunta equivocada: qué plataforma usar. Eso importa, pero llega después. Lo que decide si la tienda funciona en el día a día es más sencillo: **qué vendes, cómo lo envías y quién se encarga**. Esto es lo que yo dejaría claro antes de empezar.',
      },
      { h2: '1. Empieza con pocos productos' },
      {
        p: 'No hace falta subir todo lo que tienes en la tienda. Cada producto necesita fotos, texto, precio y stock al día, y eso lleva tiempo. Empieza con los que **mejor se venden, se envían sin problemas y te dejan margen** después de pagar el embalaje y el transporte. Ya añadirás más cuando tengas la rutina cogida.',
      },
      { h2: '2. Fotos y textos propios' },
      {
        p: 'En tu local, el cliente toca el producto y te pregunta. En internet solo tiene la ficha. Haz fotos con buena luz, enseña los detalles y la escala, y responde en el texto a lo que te preguntan siempre en el mostrador: **medidas, materiales, cuidados y para quién es**. Si copias la descripción del fabricante, tendrás el mismo texto que muchas otras tiendas.',
      },
      { h2: '3. Calcula los envíos antes de poner precios' },
      {
        ul: [
          '**Pesa y mide** tus productos ya embalados, porque el transporte depende de eso.',
          '**Decide hasta dónde envías**: solo Sevilla, la península o también Baleares, Canarias, Ceuta y Melilla, que tienen otros costes y trámites.',
          '**Ofrece recogida en tienda** si tienes local. Te ahorra envíos y trae al cliente a tu puerta.',
          '**Enseña los gastos de envío pronto**, no al final de la compra.',
        ],
      },
      { h2: '4. Stock: que no vendas lo que ya no tienes' },
      {
        p: 'Si vendes lo mismo en el local y en la web, necesitas una forma de que las unidades coincidan. Con pocos productos puede bastar con reservar unas unidades para la web y actualizarlas cada día. Si tienes muchas referencias o ya usas un programa de caja, pregunta **antes de hacer la tienda** si se pueden conectar.',
      },
      {
        cta: {
          title: '¿Quieres vender online desde tu comercio?',
          text: 'Cuéntame qué vendes y cómo trabajas, y te digo qué tienda te encaja y qué preparar primero.',
        },
      },
      { h2: '5. Pagos y devoluciones' },
      {
        p: 'La tarjeta es lo mínimo, y según tu público puede interesarte añadir Bizum o PayPal. Mira la comisión de cada uno y tenla en cuenta en el precio. Prepara también cómo gestionarás las devoluciones: en las ventas a distancia el consumidor tiene, por norma general, **14 días naturales para desistir de la compra**, con excepciones como los productos hechos a medida.',
      },
      {
        note: 'Esto es un resumen, no asesoramiento legal ni fiscal. Antes de empezar a vender, consulta con un profesional las condiciones de venta, los impuestos y lo que necesite tu actividad.',
      },
      { h2: '6. Decide quién la lleva cada día' },
      {
        p: 'Alguien tiene que mirar los pedidos, prepararlos, contestar dudas y actualizar productos. Pon nombre a esa persona y un rato fijo al día. Y pide que te enseñen a **cambiar precios, fotos y existencias tú mismo**: si para cada cambio dependes de otro, la tienda se queda vieja enseguida.',
      },
      { h2: 'Un ejemplo real: Enreo Corbatas' },
      {
        p: 'Enreo Corbatas vende corbatas de seda de diseño propio hechas a mano, y algunas salen en unidades limitadas. Hice su tienda con WordPress y WooCommerce: cada diseño tiene su ficha y su precio a la vista, y la portada enseña lo que los distingue. También les enseñé a **subir productos y hacer cambios ellos mismos**. Puedes verla, con su opinión, en el [caso de Enreo Corbatas](/proyectos/enreo-corbatas/).',
      },
      { h2: 'Y ahora sí: qué plataforma elegir' },
      {
        p: 'Con todo lo anterior claro, elegir es mucho más fácil. Comparo las opciones en [Shopify, WooCommerce o tienda a medida](/blog/como-crear-una-tienda-online/). Mis [tiendas online en Sevilla](/diseno-tiendas-online-sevilla/) parten de **299 €**, y el precio final depende del catálogo, los pagos y las conexiones que necesites.',
      },
      { h2: 'Lista rápida antes de abrir' },
      {
        ol: [
          'Productos elegidos, con fotos, textos y precio.',
          'Tarifas de envío calculadas con el paquete ya preparado.',
          'Formas de pago activadas y probadas con un pedido real.',
          'Condiciones de venta, devoluciones, privacidad y cookies publicadas.',
          'Una persona encargada de los pedidos y del stock.',
          'Una compra de prueba completa hecha desde el móvil.',
        ],
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[BOE: Ley General para la Defensa de los Consumidores y Usuarios](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555)',
          '[Google Search Central: prácticas recomendadas para sitios de comercio electrónico](https://developers.google.com/search/docs/specialty/ecommerce?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'zona-de-servicio-google-business',
    path: '/blog/zona-de-servicio-google-business/',
    title: 'Google Business sin local: cómo configurar la zona de servicio (y el error que cometí)',
    seo: {
      title: 'Zona de servicio en Google Business: cómo configurarla',
      description: 'Cómo configurar la zona de servicio de tu ficha de Google si trabajas sin local: qué zonas añadir, qué evitar y el error que cometí con la mía.',
    },
    excerpt:
      'Si trabajas sin local abierto al público, tu ficha de Google funciona con una zona de servicio. Te cuento cómo definirla y qué me pasó con la mía.',
    datePublished: '2026-12-07',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Si trabajas desde casa, vas a casa del cliente o trabajas en remoto, tu ficha de Google Business no muestra una dirección: muestra una **zona de servicio**. Es un ajuste que se rellena en un minuto y que casi nadie vuelve a mirar. Yo tampoco lo hice hasta que, revisando mi ficha, encontré un error en la mía.',
      },
      { h2: 'Qué es la zona de servicio' },
      {
        p: 'Google distingue entre negocios con un local al que van los clientes y negocios de servicios, que atienden en casa del cliente o a distancia. Los segundos deben ocultar su dirección y, en su lugar, indicar en qué zonas trabajan. Esa lista es la que ven tus clientes en la ficha. Si tienes local y además te desplazas, puedes mostrar las dos cosas.',
      },
      {
        note: 'Si los clientes no pueden ir a tu dirección, no la muestres. Google no permite oficinas «virtuales» ni direcciones donde no se atiende al público.',
      },
      { h2: 'El error que cometí' },
      {
        p: 'Cuando creé mi ficha, añadí mi ciudad y varios barrios y municipios cercanos. Y, como trabajo en remoto con clientes de toda España, añadí también **«España»**. Parecía lógico, pero no describía dónde atiendo de verdad, que es Sevilla y alrededores.',
      },
      {
        p: 'Al revisar mi ficha en Google Maps vi otra cosa curiosa: el punto interno que Google le asignaba no estaba en Sevilla, sino en mitad del océano. Lo comparé con otros negocios y algunos tenían ese mismo punto y aun así salían en las búsquedas, así que **no puedo afirmar que fuera eso lo que me frenaba**. Lo que sí sé es que la zona no era precisa, y eso es justo lo que Google pide.',
      },
      {
        p: 'Quité «España», dejé solo Sevilla y las zonas cercanas en las que de verdad trabajo, y Google aprobó el cambio en menos de un día. Que trabajo con clientes de otras ciudades lo sigo explicando en la descripción de la ficha.',
      },
      {
        cta: {
          title: '¿Quieres que revise tu ficha de Google?',
          text: 'Te digo si la zona de servicio, la categoría y el resto de datos están bien configurados.',
        },
      },
      { h2: 'Cómo configurarla bien' },
      {
        ol: [
          'Entra en tu ficha y abre **Editar perfil → Ubicación → Zona de servicio**.',
          'Añade **las ciudades, barrios o códigos postales** en los que atiendes de verdad. Google no permite definirla como una distancia alrededor de tu dirección.',
          '**Quita las zonas que no correspondan**, como un país entero, una comunidad autónoma completa o ciudades a las que no irías.',
          'Si trabajas en remoto con clientes de cualquier sitio, dilo en la **descripción** de la ficha y en tu web, no en la zona de servicio.',
          'Guarda y comprueba que el cambio queda aprobado. Google puede tardar desde unos minutos hasta varios días en revisarlo.',
        ],
      },
      { h2: 'Qué puedes esperar' },
      {
        p: 'La zona de servicio indica a tus clientes dónde trabajas, pero **no garantiza que aparezcas en todas esas zonas**. Para las búsquedas locales Google tiene en cuenta la relevancia, la distancia a quien busca y lo conocido que es tu negocio. Una zona bien puesta es un paso más, junto a una ficha completa y [reseñas de clientes reales](/blog/como-conseguir-resenas-en-google/).',
      },
      {
        p: 'Tienes el resto de pasos para crear y completar la ficha en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/). Si prefieres que lo revise yo, pide la [revisión gratuita de tu web y tu ficha de Google](/revision-gratis-web-sevilla/) o mira el servicio de [posicionamiento web en Sevilla](/seo-sevilla/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Ayuda de Google Business Profile: gestionar zonas de servicio](https://support.google.com/business/answer/9157481?hl=es)',
          '[Ayuda de Google Business Profile: directrices para mostrar tu empresa](https://support.google.com/business/answer/3038177?hl=es)',
          '[Ayuda de Google Business Profile: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'pagina-web-para-clinicas-en-sevilla',
    path: '/blog/pagina-web-para-clinicas-en-sevilla/',
    title: 'Página web para clínicas y centros de salud en Sevilla: citas online, datos y Google Maps',
    seo: {
      title: 'Página web para clínicas en Sevilla: qué debe tener',
      description: 'Qué debe tener la web de una clínica o centro de salud en Sevilla: cita online, cuidado con los datos de los pacientes, profesionales y Google Maps.',
    },
    excerpt:
      'Cita online, cuidado con los datos de salud, información clara de cada tratamiento y una ficha de Google bien configurada: lo que necesita la web de una clínica.',
    datePublished: '2026-12-07',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Quien busca un fisioterapeuta, un dentista o un psicólogo en Sevilla suele tener prisa y alguna duda concreta: si tratan su problema, cuándo hay hueco y dónde está la consulta. Pero la web de una clínica tiene algo que no tienen otras: **maneja información de salud**, y eso obliga a cuidar más algunos detalles. Esto es lo que no puede faltar.',
      },
      { h2: '1. Pedir cita sin dar vueltas' },
      {
        p: 'El botón de **pedir cita** debe verse en todas las páginas, sobre todo en el móvil. Según tu forma de trabajar, puede llevar a un teléfono, a WhatsApp o a un sistema de citas online en el que el paciente elige día y hora. Si recibes muchas citas, un sistema así te ahorra llamadas y reduce los olvidos con recordatorios automáticos. Explico qué mirar antes de elegir uno en [cómo elegir un software de gestión de citas](/blog/como-elegir-software-gestion-citas/).',
      },
      { h2: '2. Cuidado con los datos de los pacientes' },
      {
        p: 'Los datos de salud son una **categoría especial de datos** según el Reglamento General de Protección de Datos, y su tratamiento tiene más exigencias que el de un simple email. Desde el punto de vista de la web, hay cosas sencillas que ayudan:',
      },
      {
        ul: [
          '**Pide solo lo necesario** para dar la cita: nombre, forma de contacto y, como mucho, el motivo general. El historial y los detalles clínicos no deberían ir en un formulario web.',
          'Que toda la web vaya por **HTTPS** y que los formularios lleguen a un sitio seguro, no a una cuenta de correo compartida por varias personas.',
          'Ten una **política de privacidad** que explique para qué usas los datos y cómo ejercer los derechos.',
          'Si usas un sistema de citas o un chat externo, comprueba **dónde guarda los datos** y qué garantías ofrece.',
        ],
      },
      {
        note: 'Esto no es asesoramiento legal. Las obligaciones concretas dependen de tu actividad: consúltalas con un especialista en protección de datos. Si además eres un centro sanitario, revisa si hay normas sobre la publicidad sanitaria que te afecten.',
      },
      {
        cta: {
          title: '¿Tienes una clínica o una consulta en Sevilla?',
          text: 'Te ayudo a tener una web clara, con cita online y preparada para aparecer en Google Maps.',
        },
      },
      { h2: '3. Cada tratamiento, explicado' },
      {
        p: 'Una página por cada servicio importante, explicada en lenguaje sencillo: para quién es, cómo es la primera sesión, cuánto suele durar y, si puedes, el precio o un «desde». Ayuda al paciente a decidir y a Google a entender qué ofreces. Evita prometer resultados y las fotos de «antes y después» sin el permiso expreso de cada paciente.',
      },
      { h2: '4. Quién te va a atender' },
      {
        p: 'En salud, la confianza lo es todo. Presenta a cada profesional con su **titulación, su número de colegiado si corresponde y su experiencia**, con una foto real. Las fotos de bancos de imágenes con batas impecables se notan y restan credibilidad.',
      },
      { h2: '5. Dirección, horario y Google Maps' },
      {
        p: 'Muchos pacientes te van a encontrar en el mapa. Usa en tu web **el mismo nombre, dirección y teléfono** que en tu ficha de Google, indica cómo llegar y dónde aparcar, y mantén el horario al día, también en festivos. Te lo explico paso a paso en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/), y si trabajas a domicilio, en [cómo configurar la zona de servicio](/blog/zona-de-servicio-google-business/).',
      },
      { h2: '6. Rápida y legible para todos' },
      {
        p: 'Muchos pacientes son personas mayores o entran con prisa desde el móvil. Usa textos con buen tamaño y contraste, botones grandes y una web que cargue rápido. Esos detalles también facilitan que más personas puedan usar la web.',
      },
      { h2: '¿Cuánto cuesta la web de una clínica?' },
      {
        p: 'Mis [webs para empresas en Sevilla](/paginas-web-empresas-sevilla/) parten de **249 €**. Si necesitas cita online, puedes conectar la web con un sistema de reservas: yo desarrollo [AppointDate](/AppointDate/), un software de gestión de citas con portal de reservas. Tienes todos mis precios en [cuánto cuesta una página web en Sevilla](/blog/cuanto-cuesta-una-pagina-web-en-sevilla/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Agencia Española de Protección de Datos](https://www.aepd.es/)',
          '[BOE: Ley Orgánica 3/2018 de Protección de Datos Personales](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)',
          '[Ayuda de Google Business Profile: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'rediseno-web-sin-perder-posiciones',
    path: '/blog/rediseno-web-sin-perder-posiciones/',
    title: 'Rediseño web: cuándo renovar tu página y cómo no perder posiciones en Google',
    seo: {
      title: 'Rediseño web: cuándo hacerlo sin perder posiciones',
      description: 'Señales de que tu web necesita un rediseño y qué revisar antes, durante y después del cambio para proteger tus posiciones en Google.',
    },
    excerpt:
      'Cómo saber si tu web necesita un rediseño o solo unos retoques, y la lista de comprobaciones para cambiarla cuidando lo que ya has ganado en Google.',
    datePublished: '2026-11-30',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Renovar una web no es solo cambiarle el aspecto. Si tu página ya recibe visitas desde Google, un rediseño hecho sin cuidado puede borrar contenidos o direcciones que estaban funcionando. Te cuento cuándo merece la pena, cuándo bastan unos retoques y qué revisar para hacer el cambio con el menor riesgo posible.',
      },
      { h2: 'Señales de que tu web necesita un rediseño' },
      {
        ul: [
          '**Se ve o se usa mal en el móvil**: hay que ampliar para leer, los botones están muy juntos o el menú no funciona bien.',
          '**Ya no explica lo que haces**: has cambiado de servicios, de público o de forma de trabajar, y la web se ha quedado atrás.',
          '**Cuesta contactar contigo**: el teléfono, el WhatsApp o el formulario no están a mano.',
          '**No puedes actualizarla** sin romper algo, o dependes de herramientas que ya no tienen soporte.',
          '**Es lenta** y las mejoras sencillas, como reducir las imágenes, no lo arreglan.',
        ],
      },
      { h2: 'Cuándo no hace falta empezar de cero' },
      {
        p: 'Si el diseño funciona y el problema son unos textos antiguos, unas fotos pesadas o un formulario que falla, suele ser mejor **arreglar eso y mantener lo demás**. Que una web no aparezca en Google tampoco significa que haya que rehacerla: a veces es un problema de indexación, como explico en [por qué mi web no aparece en Google](/blog/por-que-mi-web-no-aparece-en-google/).',
      },
      { h2: 'Antes del rediseño: guarda lo que ya funciona' },
      {
        ol: [
          '**Haz una copia de seguridad completa** de los archivos y, si la hay, de la base de datos. Comprueba que puedes restaurarla.',
          '**Apunta todas las direcciones actuales**, incluidas las páginas antiguas que no salen en el menú. El sitemap y Search Console te ayudan a encontrarlas.',
          '**Mira en Search Console** qué páginas reciben clics e impresiones y con qué búsquedas. Exporta esos datos para poder comparar después.',
          '**Guarda los títulos, descripciones y textos** de esas páginas. Que un texto sea antiguo no significa que sobre.',
          '**Revisa qué páginas reciben enlaces** desde otras webs en el informe de enlaces de Search Console, para no perderlas de vista.',
        ],
      },
      {
        cta: {
          title: '¿No sabes si tu web necesita un rediseño?',
          text: 'Cuéntame qué te falla y te digo si conviene renovarla o basta con unos cambios.',
        },
      },
      { h2: 'Durante el rediseño: conserva las direcciones' },
      {
        p: 'Lo más seguro es **mantener las mismas direcciones** siempre que sigan teniendo sentido. Si una página se llamaba /servicios/ y va a tratar de lo mismo, no hay motivo para cambiarle la dirección solo porque cambie el diseño.',
      },
      {
        p: 'Cuando tengas que cambiar una, crea una **redirección permanente (301)** desde la dirección antigua a la página nueva que mejor la sustituya. No mandes todas las páginas antiguas a la portada: quien busca un servicio concreto espera llegar a ese servicio. Si una página desaparece y nada la sustituye, es normal que devuelva un error 404.',
      },
      {
        ul: [
          '**Conserva el contenido útil**: puedes ordenarlo mejor y actualizarlo, pero no borres información que responde a lo que busca tu cliente.',
          '**Trabaja en una versión de pruebas** protegida con contraseña, para no enseñar una web a medias a tus clientes ni a Google.',
          '**Actualiza los enlaces internos** para que vayan directos a las direcciones nuevas, sin pasar por redirecciones.',
        ],
      },
      { h2: 'El día de la publicación' },
      {
        ol: [
          'Comprueba que las páginas públicas **no tienen «noindex»** ni están bloqueadas en robots.txt. En WordPress, revisa en los ajustes de lectura que no esté marcada la opción de pedir a los buscadores que no indexen el sitio.',
          'Abre las **direcciones antiguas** y confirma que cada una carga o redirige a donde toca.',
          'Prueba **formularios, teléfono y WhatsApp** desde un móvil de verdad.',
          'Revisa que las **URL canónicas** apunten a la web definitiva y no a la versión de pruebas.',
          'Envía el **sitemap actualizado** en Search Console e inspecciona las páginas más importantes.',
          'Comprueba que la **analítica** sigue funcionando y respeta el consentimiento de cookies.',
        ],
      },
      { h2: 'Después: compara con los datos de antes' },
      {
        p: 'Durante las semanas siguientes, revisa en Search Console los errores 404, la indexación y las páginas que más visitas recibían. Es normal que las posiciones se muevan mientras Google vuelve a rastrear la web. Si una página importante cae y no se recupera, compara su contenido, su dirección y sus enlaces con los que tenía antes.',
      },
      {
        note: 'Nadie puede garantizarte que un rediseño no mueva ninguna posición. Lo que sí se puede hacer es evitar los errores que provocan caídas innecesarias.',
      },
      { h2: 'Un ejemplo real de rediseño: Romina Zambrano' },
      {
        p: 'Romina Zambrano, bailarina y profesora en Sevilla, ya tenía una web y la remodelamos en WordPress y Elementor. Hoy sus clases, sus encuentros y su creación escénica tienen cada uno su propia página, y el botón de WhatsApp está en la cabecera. Puedes ver el resultado y su opinión en el [caso de Romina Zambrano](/proyectos/romina-zambrano/).',
      },
      { h2: '¿Cuánto cuesta un rediseño web?' },
      {
        p: 'Depende de cuántas páginas haya, de qué contenido se pueda aprovechar y de si hay que cambiar direcciones o funciones. Como referencia, mis [webs para empresas](/paginas-web-empresas-sevilla/) parten de **249 €**; para un rediseño, primero veo tu web y después te paso un presupuesto cerrado. Si solo quieres saber por dónde empezar, pide la [revisión gratuita de tu web y tu ficha de Google](/revision-gratis-web-sevilla/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google Search Central: cambiar de sitio con cambios de URL](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes?hl=es)',
          '[Google Search Central: redirecciones y la Búsqueda de Google](https://developers.google.com/search/docs/crawling-indexing/301-redirects?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'pagina-web-academia-baile-yoga-sevilla',
    path: '/blog/pagina-web-academia-baile-yoga-sevilla/',
    title: 'Página web para academias de baile y centros de yoga en Sevilla: qué debe tener',
    seo: {
      title: 'Web para academias de baile y yoga en Sevilla',
      description: 'Qué debe tener la web de una academia de baile o un centro de yoga en Sevilla: clases, horarios, WhatsApp, fotos y Google Maps, con un ejemplo real.',
    },
    excerpt:
      'Qué necesita ver un futuro alumno antes de escribirte y cómo organizar las clases, los horarios y el contacto, con un ejemplo real de Sevilla.',
    datePublished: '2026-11-30',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Quien busca clases de flamenco, danza o yoga suele tener dudas muy concretas: si hay grupo para su nivel, qué días son las clases, dónde se dan y cómo apuntarse. Las redes sociales enseñan muy bien el ambiente, pero esa información se pierde entre publicaciones. Tu web debe tenerla **ordenada y siempre al día**. Esto es lo que no puede faltar.',
      },
      { h2: '1. Cada clase, bien explicada' },
      {
        p: 'No basta con una lista de nombres. Alguien que empieza puede no saber en qué se diferencia una clase de otra. Para cada una, explica:',
      },
      {
        ul: [
          '**Para quién es**: edad, nivel y si hace falta experiencia.',
          '**Qué se hace en la clase**, con palabras sencillas.',
          '**Si es presencial u online**, en grupo o individual.',
          '**Qué hay que llevar** el primer día: ropa, calzado o esterilla.',
        ],
      },
      {
        p: 'Si das disciplinas muy distintas y tienes suficiente información útil de cada una, dales **su propia página**. Así, quien busca flamenco no tiene que leer antes todo lo de yoga, y Google entiende mejor de qué trata cada página. Si solo tienes un par de líneas por clase, es mejor una única página bien ordenada.',
      },
      { h2: '2. Horarios fáciles de leer y de actualizar' },
      {
        p: 'Pon los horarios como **texto o en una tabla que se lea bien en el móvil**, no solo en una imagen o un PDF. Indica desde cuándo son válidos y cambia los del curso anterior en cuanto dejen de servir. Revísalos también en verano, Navidad, Semana Santa y Feria. Si el horario cambia a menudo, pide que puedas actualizarlo tú sin tocar código.',
      },
      { h2: '3. Precios y clase de prueba, si la ofreces' },
      {
        p: 'Si puedes, publica los precios o un «desde», y explica qué incluyen: clases por semana, bonos o matrícula. Si ofreces **clase de prueba**, di si es gratis, cuánto cuesta y cómo se reserva. Si el precio depende de cada caso, explica de qué depende y cómo consultarlo.',
      },
      { h2: '4. Apuntarse por WhatsApp o con un formulario corto' },
      {
        p: 'Pon un botón visible para **preguntar por las plazas**. WhatsApp funciona bien para dudas rápidas, y el mensaje puede llevar ya escrito el nombre de la clase. Si prefieres un formulario, pide solo lo necesario para responder. Si llevas muchas plazas, pagos o reservas, valora un sistema de reservas; si tienes pocos grupos, quizá no lo necesites.',
      },
      {
        cta: {
          title: '¿Tienes una academia o das clases en Sevilla?',
          text: 'Te ayudo a ordenar tus clases en una web clara, con contacto directo y preparada para Google.',
        },
      },
      { h2: '5. Quién da las clases y fotos reales' },
      {
        p: 'Mucha gente elige por el profesor. Presenta a cada persona con su **formación y su experiencia reales** y cuenta cómo son sus clases. Acompáñalo con fotos de la sala, de los profesores y del ambiente. Pide permiso a las personas que salgan y, si hay menores, la autorización de sus padres o tutores antes de publicar ninguna imagen. Reduce el peso de las fotos y los vídeos para que la web cargue rápido.',
      },
      { h2: '6. Dónde estás, también en Google Maps' },
      {
        p: 'Si tienes un local, indica la dirección, el barrio y cómo llegar. Usa el mismo nombre, dirección y teléfono que en tu **ficha de Google**, y enlaza la ficha con tu web. Si das clases en salas de otros, aclara dónde es cada una, pero **no registres esas salas como si fueran tu local** sin comprobar antes las normas de Google. Tienes los pasos en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/).',
      },
      { h2: '7. Talleres y eventos, separados de las clases' },
      {
        p: 'Los talleres, retiros y espectáculos no tienen el mismo público ni las mismas fechas que las clases semanales. Dales su propio espacio, con **fecha, lugar, precio y forma de apuntarse**. Cuando terminen, quita el botón de reserva o deja claro que ya se han celebrado.',
      },
      { h2: 'Un ejemplo real en Sevilla: la web de Romina Zambrano' },
      {
        p: 'Romina Zambrano es bailarina y da clases de danza creativa, yoga y flamenco en Sevilla y online. En su web, que rediseñé en WordPress y Elementor, las propuestas se organizan con tres palabras: **Respira, Juega y Baila**. La página de clases indica qué es presencial y qué es online, y los encuentros de Mujer AlBaile tienen su propia página. El botón de WhatsApp está en la cabecera. Lo tienes todo, con su opinión, en el [caso de Romina Zambrano](/proyectos/romina-zambrano/).',
      },
      { h2: '¿Cuánto cuesta la web de una academia?' },
      {
        p: 'Mis [webs para empresas en Sevilla](/paginas-web-empresas-sevilla/) parten de **249 €**. El precio final depende de las páginas y de si necesitas reservas, pagos o un área para alumnos. Tienes más detalles en [cuánto cuesta una página web en Sevilla](/blog/cuanto-cuesta-una-pagina-web-en-sevilla/). Y si ya tienes web, antes de rehacerla lee [cómo hacer un rediseño sin perder posiciones](/blog/rediseno-web-sin-perder-posiciones/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
          '[Google: directrices para mostrar tu empresa en Google](https://support.google.com/business/answer/3038177?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'que-hace-un-consultor-seo',
    path: '/blog/que-hace-un-consultor-seo/',
    title: '¿Qué hace un consultor SEO? Cuándo contratarlo y cuánto cuesta',
    seo: {
      title: '¿Qué hace un consultor SEO? Cuándo contratarlo y cuánto cuesta',
      description: 'Qué hace un consultor SEO en el día a día, en qué se diferencia de una agencia, cuándo merece la pena contratarlo y qué preguntarle antes de hacerlo.',
    },
    excerpt:
      'Las tareas reales de un consultor SEO, cuándo te conviene contratar uno, cuánto suele costar y las señales para detectar a quien no lo hará bien.',
    datePublished: '2026-11-23',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Un consultor SEO es la persona que se encarga de que tu web aparezca en Google cuando tus clientes buscan lo que ofreces. Suena sencillo, pero detrás hay un trabajo bastante concreto. Te explico qué hace exactamente, cuándo merece la pena contratar uno y qué preguntar antes de hacerlo. Me dedico a esto, así que tómalo como la visión de alguien de dentro.',
      },
      { h2: 'Qué hace un consultor SEO' },
      { h3: '1. Diagnosticar: la auditoría' },
      {
        p: 'Lo primero es saber qué está pasando. El consultor revisa en **Search Console** qué páginas tiene Google indexadas y cuáles no, qué errores hay, por qué búsquedas apareces ya y en qué posición. También revisa títulos, velocidad en móvil, datos estructurados y, si eres un negocio local, tu ficha de Google.',
      },
      { h3: '2. Priorizar' },
      {
        p: 'Una auditoría puede sacar decenas de problemas, pero no todos importan igual. Parte del trabajo es decirte **qué arreglar primero** porque mueve la aguja y qué puede esperar. Un buen consultor te ahorra tiempo diciéndote lo que no merece la pena.',
      },
      { h3: '3. Aplicar las mejoras' },
      {
        p: 'Corregir errores técnicos, reescribir títulos y descripciones, mejorar la velocidad, enlazar mejor las páginas entre sí o crear contenido que responda a lo que busca tu cliente. Algunos consultores solo entregan el informe; otros, además, aplican los cambios.',
      },
      { h3: '4. SEO local' },
      {
        p: 'Para un negocio con clientes en su zona, una parte importante es la **ficha de Google Business**: que esté completa, coherente con la web y con reseñas reales. Lo explico en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/).',
      },
      { h3: '5. Medir y ajustar' },
      {
        p: 'Cada mes, revisar en Search Console qué búsquedas suben, cuáles bajan y qué páginas no terminan de entrar en Google, y ajustar el plan con esos datos.',
      },
      {
        cta: {
          title: '¿Quieres saber qué le pasa a tu web?',
          text: 'Reviso tu Search Console y tu ficha de Google y te digo qué arreglar primero.',
        },
      },
      { h2: 'Consultor SEO o agencia' },
      {
        p: 'Con un consultor freelance hablas siempre con quien hace el trabajo, y suele salir más económico porque no hay estructura detrás. Una agencia tiene más manos y puede llevar a la vez SEO, publicidad y redes sociales. Para un negocio local o una pyme, un consultor suele ser suficiente; para una web grande con mucho contenido, puede hacer falta un equipo. Comparo las dos opciones para el diseño web en [diseñador web freelance o agencia](/blog/disenador-web-freelance-o-agencia-en-sevilla/), y la lógica es la misma.',
      },
      { h2: 'Cuándo merece la pena contratar un consultor SEO' },
      {
        ul: [
          '**Tu web no aparece en Google** ni cuando buscan tu nombre, o hay páginas importantes que no se indexan.',
          '**Has rediseñado o cambiado de web** y has perdido visitas.',
          '**Dependes de los anuncios** para conseguir clientes y quieres una fuente que no se apague cuando dejas de pagar.',
          '**Tu competencia sale antes que tú** en las búsquedas de tu zona y no sabes por qué.',
        ],
      },
      {
        p: 'Si tu web tiene pocas semanas, a veces basta con esperar a que Google la descubra. Lo explico en [por qué mi web no aparece en Google](/blog/por-que-mi-web-no-aparece-en-google/).',
      },
      { h2: 'Cuánto cuesta un consultor SEO' },
      {
        p: 'Depende de si contratas un diagnóstico puntual o un trabajo continuado. En mi caso, la **auditoría SEO parte de 99 €** y el **plan SEO mensual, de 149 €/mes**; tienes el detalle en [posicionamiento web en Sevilla](/seo-sevilla/). Explico de qué depende el precio en general en [cuánto cuesta el SEO](/blog/cuanto-cuesta-el-seo/).',
      },
      { h2: 'Qué preguntar antes de contratar' },
      {
        ul: [
          '**¿Qué vas a hacer exactamente el primer mes?** La respuesta debe ser concreta, no «optimizar».',
          '**¿Con qué datos me vas a enseñar los resultados?** Lo normal es Search Console, que es gratis y de Google.',
          '**¿Los cambios los aplicas tú o solo me das el informe?**',
          '**¿Tienes ejemplos reales** o una web propia que posicione?',
        ],
      },
      {
        note: 'Desconfía de quien te garantice el primer puesto en Google o resultados en pocos días. La propia Google advierte de que nadie puede garantizar una posición.',
      },
      {
        p: 'Si buscas un consultor SEO en Sevilla, en [posicionamiento web en Sevilla](/seo-sevilla/) tienes cómo trabajo, qué incluye la auditoría y los precios.',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google Search Central: ¿necesitas un SEO?](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=es)',
          '[Ayuda de Search Console: informe de rendimiento](https://support.google.com/webmasters/answer/7576553?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'pagina-web-para-restaurantes-en-sevilla',
    path: '/blog/pagina-web-para-restaurantes-en-sevilla/',
    title: 'Página web para restaurantes y bares en Sevilla: qué debe tener',
    seo: {
      title: 'Página web para restaurantes y bares en Sevilla: qué debe tener',
      description: 'Qué debe tener la web de un restaurante o bar en Sevilla para llenar mesas: carta legible en el móvil, reservas, ficha de Google, fotos reales y más.',
    },
    excerpt:
      'Lo que de verdad necesita la web de un restaurante o un bar en Sevilla, lo que sobra y cómo conectarla con Google Maps para que te encuentren.',
    datePublished: '2026-11-23',
    readingMinutes: 6,
    blocks: [
      {
        p: 'En Sevilla, mucha gente elige dónde comer o tomar algo con el móvil en la mano y a pocos minutos de decidir: busca «restaurante cerca», mira el mapa, las fotos y las reseñas, y entra en la web para ver la carta. La web de un restaurante no tiene que ser complicada, pero sí tiene que resolver esas dudas en segundos. Esto es lo que no puede faltar.',
      },
      { h2: '1. La carta, fácil de leer en el móvil' },
      {
        p: 'Es lo que más se consulta. Mejor como **texto en la propia web** que como un PDF o una foto de la carta: se lee mejor en el móvil, carga más rápido y Google puede entender qué platos ofreces. Mantén los precios al día: pocas cosas generan peor impresión que un precio distinto al llegar.',
      },
      { h2: '2. Reservar en dos toques' },
      {
        p: 'Un botón de **reservar** siempre visible, que lleve a un formulario corto, a tu sistema de reservas o directamente a **WhatsApp** o a una llamada. Si para reservar hay que buscar el teléfono por la web, parte de esa gente se irá al restaurante de al lado.',
      },
      { h2: '3. Dirección, horario y cómo llegar' },
      {
        p: 'Dirección con mapa, horario real (también en festivos y en **Semana Santa y Feria**, cuando muchos horarios cambian) y, si ayuda, cómo aparcar o qué parada de metro o bus queda cerca. Estos datos deben coincidir exactamente con los de tu ficha de Google.',
      },
      {
        cta: {
          title: '¿Tu restaurante necesita web o mejorar la que tiene?',
          text: 'Te ayudo a tener una web rápida, con carta y reservas, conectada con tu ficha de Google.',
        },
      },
      { h2: '4. Fotos reales' },
      {
        p: 'Fotos de tus platos, del local y de la terraza, hechas con buena luz. Las fotos de banco de imágenes se notan y restan confianza. No hacen falta muchas: unas pocas buenas convencen más que una galería interminable.',
      },
      { h2: '5. Que cargue rápido' },
      {
        p: 'Quien busca dónde comer suele hacerlo en la calle, con datos móviles. Una web lenta, con un vídeo enorme de portada, hace que se vaya antes de ver la carta. Imágenes optimizadas y una web ligera son parte del servicio.',
      },
      { h2: '6. Conectada con tu ficha de Google' },
      {
        p: 'Para un restaurante, la **ficha de Google Business** es casi tan importante como la web: es lo que aparece en el mapa cuando alguien busca dónde comer en tu zona. Completa horario, fotos, carta y enlace a la web y a las reservas, y pide reseñas a tus clientes. Lo explico paso a paso en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/) y en [cómo conseguir reseñas en Google](/blog/como-conseguir-resenas-en-google/).',
      },
      { h2: 'Lo que sobra' },
      {
        ul: [
          '**Música o vídeos que se reproducen solos.**',
          '**Ventanas emergentes** que tapan la carta nada más entrar.',
          '**Textos largos sobre la historia del local** antes de enseñar la carta y el botón de reservar. Pueden estar, pero más abajo.',
        ],
      },
      { h2: '¿Cuánto cuesta?' },
      {
        p: 'La web de un restaurante suele ser una web corporativa sencilla: portada, carta, reservas y contacto. Mis webs corporativas parten de **249 €**; tienes todos los precios en [cuánto cuesta una página web en Sevilla](/blog/cuanto-cuesta-una-pagina-web-en-sevilla/) y el servicio en [páginas web para empresas en Sevilla](/paginas-web-empresas-sevilla/). Si además necesitas gestionar reservas o turnos a medida, mira [software a medida](/software-a-medida/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Ayuda de Google Business Profile: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
          '[Google Search Central: Métricas web principales](https://developers.google.com/search/docs/appearance/core-web-vitals?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'como-anunciarse-en-google-maps',
    path: '/blog/como-anunciarse-en-google-maps/',
    title: 'Cómo anunciarse en Google Maps: gratis y con Google Ads',
    seo: {
      title: 'Publicidad en Google Maps: cómo anunciarse gratis o pagando',
      description: 'Cómo anunciar tu negocio en Google Maps: gratis con tu ficha o pagando con Google Ads. Tipos de anuncio, pasos para crearlo y cómo calcular el presupuesto.',
    },
    excerpt:
      'Las dos formas de anunciar tu negocio en Google Maps, la gratuita y la de pago, cómo crear el anuncio paso a paso y cómo calcular el presupuesto.',
    datePublished: '2026-11-16',
    dateModified: '2026-12-14',
    readingMinutes: 8,
    blocks: [
      {
        p: 'Cuando alguien busca un negocio en Google Maps, ve dos tipos de resultados: las **fichas gratuitas** de los negocios y, a veces, **anuncios** marcados como «Patrocinado». Puedes estar en los dos. Te explico cómo funciona cada uno y por dónde empezar si tienes un negocio local.',
      },
      { h2: 'Opción 1: anunciarte gratis con tu ficha de Google' },
      {
        p: 'La forma gratuita de salir en Google Maps es tener una **ficha de Google Business Profile** creada, verificada y completa. No es un anuncio como tal, pero es lo que hace que tu negocio aparezca en el mapa cuando alguien busca lo que ofreces en tu zona. Es gratis y, además, es el requisito para la mayoría de los anuncios de pago.',
      },
      {
        p: 'Explico el proceso completo en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/). En resumen: crea la ficha, verifícala, rellena servicios, horarios y fotos reales, y consigue reseñas de clientes.',
      },
      { h2: 'Opción 2: publicidad de pago en Google Maps con Google Ads' },
      {
        p: 'Si quieres salir **destacado** por encima de las fichas gratuitas, tienes que anunciarte con **Google Ads**. No existe una plataforma separada «de Google Maps»: los anuncios de Maps se gestionan desde Google Ads, vinculando tu ficha de empresa a la cuenta.',
      },
      { h3: 'Qué tipos de anuncio aparecen en Google Maps' },
      {
        ul: [
          '**Anuncios en los resultados de búsqueda del mapa**: aparecen arriba del todo cuando alguien busca en Maps, con la etiqueta «Patrocinado».',
          '**Marcadores promocionados**: tu negocio aparece en el mapa con un icono destacado mientras la gente explora la zona o navega.',
          '**Sugerencias al escribir**: en la aplicación del móvil, tu negocio puede salir como sugerencia mientras el usuario escribe su búsqueda.',
          '**Anuncios en fichas de otros negocios**: en algunos sectores, tu anuncio puede aparecer dentro de la página de otro establecimiento.',
        ],
      },
      {
        note: 'Según la ayuda de Google Ads, hoy no se pueden publicar anuncios exclusivamente en Google Maps: las campañas se muestran también en otros sitios de Google, como el buscador.',
      },
      { h3: 'Qué necesitas para anunciarte en Maps' },
      {
        ol: [
          'Una **ficha de Google Business verificada**.',
          'Una **cuenta de Google Ads** vinculada a esa ficha.',
          'Los **recursos de ubicación** activados en la cuenta, que son los que añaden tu dirección y la distancia a tus anuncios.',
          'Una **campaña compatible**, como una de búsqueda o una de Máximo rendimiento con objetivo de visitas a tienda, segmentada a tu zona.',
        ],
      },
      {
        cta: {
          title: '¿Quieres salir en Google Maps sin pagar de más?',
          text: 'Reviso tu ficha y te digo si te conviene anunciarte o si primero hay que mejorarla.',
        },
      },
      { h2: 'Cómo crear un anuncio en Google Maps paso a paso' },
      {
        p: 'Los nombres de los menús de Google Ads cambian de vez en cuando, pero el proceso es este:',
      },
      {
        ol: [
          '**Repasa tu ficha**: categoría, horario, teléfono, fotos y reseñas. Es lo que verá quien toque tu anuncio.',
          '**Vincula la ficha con Google Ads** y activa los recursos de ubicación. Sin ellos no puedes usar los formatos de anuncio de Maps.',
          '**Crea la campaña.** Para un negocio que empieza, una de **búsqueda** es la más fácil de controlar, porque eliges por qué búsquedas quieres aparecer. Si tienes tienda física, existe también Máximo rendimiento con objetivos en tiendas.',
          '**Limita la zona** a los sitios de los que de verdad te llegan clientes. Pagar clics de personas que están a dos horas no tiene sentido.',
          '**Elige búsquedas con intención de compra**, como «taller de coches en Triana», y excluye las que no te interesan, como «curso», «empleo» o «gratis».',
          '**Pon un presupuesto diario** pequeño para empezar y revisa la cuenta cada pocos días.',
          '**Mide lo que importa**: llamadas, formularios y solicitudes de cómo llegar, no solo los clics.',
        ],
      },
      {
        note: 'Aunque sigas todos los pasos, Google decide en cada búsqueda si tu anuncio sale en Maps, en el buscador o en ningún sitio. No se puede reservar un puesto en el mapa.',
      },
      { h2: 'Cuánto cuesta anunciarse en Google Maps' },
      {
        p: 'No hay una tarifa fija. Tú decides un **presupuesto diario** y Google cobra **por clic o por visualización**, según el tipo de campaña. El precio de cada clic depende de tu sector y de cuánta competencia haya en tu zona: no cuesta lo mismo anunciar un cerrajero urgente que una tienda de barrio. Lo bueno es que puedes empezar con poco y subir si funciona.',
      },
      {
        ul: [
          '**En campañas de búsqueda** pagas, por lo general, cuando alguien interactúa con el anuncio: pide cómo llegar, llama o entra en tu web. Mirar tus fotos no se cobra.',
          '**En Máximo rendimiento con objetivos en tiendas**, los marcadores con tu logotipo se suelen cobrar por impresiones, es decir, por verse en el mapa.',
        ],
      },
      { h3: 'Cómo calcular tu presupuesto' },
      {
        p: 'Para pasar del gasto diario al mensual, Google multiplica por 30,4, la media de días de un mes. Así, **5 € al día son unos 152 € al mes**. Es una media: unos días puede gastar más y otros menos.',
      },
      {
        p: 'Después haz la cuenta al revés. Imagina que cada clic te cuesta 1 € y que una de cada veinte personas te contacta: cada contacto te saldría por unos 20 €. **Son números inventados para explicar el cálculo**, no precios reales. Cámbialos por los que veas en tu cuenta y compáralos con lo que ganas con un cliente. Si no salen las cuentas, mejora la ficha o la web antes de subir el presupuesto.',
      },
      { h2: '¿Gratis o de pago? Por dónde empezar' },
      {
        ul: [
          '**Empieza siempre por la ficha gratuita.** Si tu ficha está a medias o sin reseñas, el anuncio llevará a la gente a una ficha que no convence, y pagarás clics que no se convierten.',
          '**Añade anuncios si necesitas clientes ya**, por ejemplo al abrir un negocio o en una temporada fuerte, mientras tu ficha gana reseñas y posiciones de forma natural.',
          '**No esperes que el anuncio mejore tu posición gratuita**: son cosas separadas. Si dejas de pagar, el anuncio desaparece y te quedas con lo que hayas trabajado en la ficha.',
        ],
      },
      {
        p: 'Si dudas entre invertir en anuncios o en posicionamiento, lo comparo en [SEO o Google Ads](/blog/seo-o-google-ads/), y si quieres ayuda con tu ficha y tu posicionamiento local, mira el servicio de [posicionamiento web en Sevilla](/seo-sevilla/).',
      },
      { h2: 'Preguntas frecuentes' },
      { h3: '¿Se puede anunciar un negocio en Google Maps gratis?' },
      {
        p: 'Sí, en el sentido de aparecer en el mapa: con una ficha de Google Business verificada y completa, tu negocio sale en Maps sin pagar nada. Para salir destacado como «Patrocinado» hay que usar Google Ads.',
      },
      { h3: '¿Necesito tener local para anunciarme en Google Maps?' },
      {
        p: 'No para tener ficha: los negocios de servicios pueden definir una zona en lugar de una dirección. Algunos formatos de anuncio, como los marcadores en el mapa, están pensados sobre todo para negocios con una ubicación física que se pueda visitar.',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Ayuda de Google Ads: cómo anunciarse en Google Maps](https://support.google.com/google-ads/answer/16388390?hl=es)',
          '[Ayuda de Google Ads: acerca de los recursos de ubicación](https://support.google.com/google-ads/answer/2404182?hl=es)',
          '[Ayuda de Google Ads: elegir la puja y el presupuesto](https://support.google.com/google-ads/answer/2375454?hl=es)',
          '[Ayuda de Google Business Profile: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'disenador-web-freelance-o-agencia-en-sevilla',
    path: '/blog/disenador-web-freelance-o-agencia-en-sevilla/',
    title: 'Diseñador web freelance o agencia en Sevilla: qué te conviene',
    seo: {
      title: 'Diseñador web freelance o agencia en Sevilla: qué te conviene',
      description: 'Diferencias entre contratar a un diseñador web freelance o a una agencia en Sevilla: precio, trato, plazos y riesgos, y cómo elegir según tu negocio.',
    },
    excerpt:
      'Qué cambia entre trabajar con un diseñador web freelance y con una agencia en Sevilla, cuándo encaja cada uno y qué comprobar antes de decidir.',
    datePublished: '2026-11-16',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Si tienes un negocio en Sevilla y necesitas una web, tarde o temprano te toca elegir: **¿un diseñador web freelance o una agencia?** Yo trabajo como freelance, así que tenlo en cuenta al leer, pero voy a intentar ser justo: hay casos en los que una agencia te encaja mejor.',
      },
      { h2: 'Las diferencias principales' },
      { h3: 'Trato y comunicación' },
      {
        p: 'Con un freelance hablas siempre con la persona que diseña y programa tu web. No hay intermediarios ni mensajes que se pierden entre departamentos. En una agencia sueles tener un responsable de cuenta y un equipo detrás, lo que da más estructura pero también más capas.',
      },
      { h3: 'Precio' },
      {
        p: 'Un freelance tiene menos costes fijos (oficina, comerciales, gestores de proyecto), y eso suele notarse en el presupuesto. Para una web corporativa de un negocio local la diferencia puede ser grande. En mi caso, una [web corporativa](/paginas-web-empresas-sevilla/) parte desde 249 €; tienes todos mis precios en [cuánto cuesta una página web](/blog/cuanto-cuesta-una-pagina-web-en-sevilla/).',
      },
      { h3: 'Capacidad y plazos' },
      {
        p: 'Aquí la agencia gana: tiene más gente y puede llevar proyectos grandes o varios a la vez. Un freelance tiene una capacidad limitada, así que pregunta siempre el plazo de entrega y cuándo puede empezar.',
      },
      { h3: 'Especialidades' },
      {
        p: 'Una agencia puede ofrecerte en un mismo sitio diseño, redes sociales, fotografía, publicidad y vídeo. Un freelance suele estar centrado en lo suyo; si necesitas algo más, a veces trabaja con otros profesionales de confianza.',
      },
      {
        cta: {
          title: '¿Buscas diseñador web en Sevilla?',
          text: 'Cuéntame tu proyecto y te digo con sinceridad si encaja conmigo, con precio y plazo cerrados.',
        },
      },
      { h2: 'Cuándo te conviene un freelance' },
      {
        ul: [
          'Eres un **negocio local, una pyme o un profesional** que necesita una web corporativa, una landing page o una [tienda online](/diseno-tiendas-online-sevilla/) de tamaño razonable.',
          'Quieres **hablar siempre con la misma persona** y que las dudas se resuelvan rápido.',
          'Tienes un **presupuesto ajustado** y prefieres que se vaya al trabajo y no a la estructura.',
        ],
      },
      { h2: 'Cuándo te conviene una agencia' },
      {
        ul: [
          'El proyecto es **grande**: muchas secciones, varios idiomas, integraciones complejas o plazos muy cortos.',
          'Necesitas **muchos servicios a la vez** y de forma continua: campañas, redes, contenidos, fotografía…',
          'Tu empresa necesita que **siempre haya alguien disponible**, aunque una persona del equipo esté de vacaciones.',
        ],
      },
      { h2: 'Qué comprobar elijas a quien elijas' },
      {
        ul: [
          '**Trabajos reales** que puedas visitar, no solo capturas.',
          '**Opiniones verificables**, por ejemplo en su ficha de Google.',
          'Que **el dominio y la web queden a tu nombre** y que puedas cambiar de proveedor si quieres.',
          'Qué incluye exactamente el precio y **cuánto cuesta el mantenimiento** después.',
        ],
      },
      {
        p: 'Tienes una lista completa de preguntas en [qué preguntar antes de contratar a un diseñador web](/blog/que-preguntar-antes-de-contratar-un-disenador-web/). Y si quieres ver cómo trabajo yo, echa un vistazo a mis [proyectos](/proyectos/) o [escríbeme](/contacto/).',
      },
    ],
  },
  {
    slug: 'que-debe-tener-una-landing-page',
    path: '/blog/que-debe-tener-una-landing-page/',
    title: 'Qué debe tener una landing page para conseguir clientes',
    seo: {
      title: 'Qué debe tener una landing page para conseguir clientes',
      description: 'Las partes de una landing page que convierte: titular, beneficios, pruebas de confianza, una sola llamada a la acción y formulario corto. Con ejemplos.',
    },
    excerpt:
      'Las partes que no pueden faltar en una landing page, en qué orden ponerlas y los errores que hacen que las visitas se vayan sin contactar.',
    datePublished: '2026-11-10',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Una landing page tiene un único trabajo: que quien llega haga una cosa concreta, como pedir presupuesto, reservar o apuntarse. Todo lo que hay en ella debe empujar hacia esa acción. Estas son las partes que no pueden faltar, en el orden en que suelen funcionar mejor.',
      },
      { h2: '1. Un titular que diga qué ofreces y para quién' },
      {
        p: 'La primera pantalla decide si la visita se queda. El titular tiene que responder en segundos a «¿esto es para mí?». Mejor algo concreto como **«Reformas de baño en Sevilla en 10 días»** que algo genérico como «Calidad y confianza». Debajo, una frase que amplíe la promesa y el botón principal ya visible, sin tener que bajar.',
      },
      { h2: '2. Beneficios, no características' },
      {
        p: 'Al cliente le importa lo que gana, no la lista técnica. «Agenda online para que tus pacientes reserven a cualquier hora» convence más que «sistema de reservas con calendario integrado». Tres o cuatro beneficios claros, con un icono o una imagen cada uno, suelen bastar.',
      },
      { h2: '3. Pruebas de confianza' },
      {
        ul: [
          '**Opiniones reales** de clientes, mejor con nombre y, si puede ser, enlazadas a tus reseñas de Google.',
          '**Casos o ejemplos** de trabajos hechos, con fotos o resultados.',
          '**Datos verificables**: años de experiencia, clientes atendidos, garantías.',
        ],
      },
      {
        p: 'Nunca inventes opiniones ni cifras: además de engañar al cliente, si se descubre pierdes justo lo que querías ganar, la confianza.',
      },
      {
        cta: {
          title: '¿Tienes una campaña en mente?',
          text: 'Te ayudo a diseñar una landing con un objetivo claro y medible. Cuéntame qué quieres conseguir.',
        },
      },
      { h2: '4. Una sola llamada a la acción' },
      {
        p: 'Elige **una acción** y repítela en los puntos clave: después del titular, tras los beneficios y al final. Si pones a la vez «Llámanos», «Descarga el catálogo», «Síguenos en Instagram» y «Pide presupuesto», el visitante duda y no hace ninguna. Por eso las landing pages no suelen llevar el menú completo de la web.',
      },
      { h2: '5. Un formulario corto' },
      {
        p: 'Pide solo lo imprescindible para contactar: nombre, teléfono o email y, como mucho, una pregunta. Cada campo de más reduce los envíos. Añadir un botón de **WhatsApp** junto al formulario suele ayudar en negocios locales, porque mucha gente prefiere escribir por ahí.',
      },
      { h2: '6. Que cargue rápido en el móvil' },
      {
        p: 'La mayoría de visitas llegan desde el móvil, y muchas desde anuncios que estás pagando. Si la página tarda en cargar, parte de esas visitas se van antes de verla. Imágenes optimizadas y código ligero son parte del diseño, no un detalle técnico.',
      },
      { h2: '7. Medición' },
      {
        p: 'Sin datos no sabes si la landing funciona. Como mínimo, mide cuántas visitas recibe y cuántas terminan en contacto. Si haces anuncios, configura las conversiones en la plataforma para que las campañas se optimicen solas.',
      },
      { h2: 'Errores habituales' },
      {
        ul: [
          '**Mandar los anuncios a la portada** de la web en lugar de a una página específica.',
          '**Textos genéricos** que podrían ser de cualquier negocio.',
          '**Demasiadas opciones** y enlaces que sacan al visitante de la página.',
          '**Formularios largos** que piden datos que no necesitas para el primer contacto.',
        ],
      },
      {
        p: 'Si quieres saber cuánto cuesta, lo explico en [precio de una landing page](/blog/cuanto-cuesta-una-landing-page/), y si dudas entre una landing y una web completa, en [landing page o web corporativa](/blog/landing-page-o-web-corporativa/). El servicio completo está en [diseño de landing pages](/landing-pages/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google Search Central: qué es la experiencia en las páginas](https://developers.google.com/search/docs/appearance/page-experience?hl=es)',
          '[Google Search Central: Métricas web principales](https://developers.google.com/search/docs/appearance/core-web-vitals?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'cuanto-tarda-el-seo-en-dar-resultados',
    path: '/blog/cuanto-tarda-el-seo-en-dar-resultados/',
    title: '¿Cuánto tarda el SEO en dar resultados? Un caso real',
    seo: {
      title: '¿Cuánto tarda el SEO en dar resultados? Un caso real',
      description: 'Cuánto tarda el SEO en notarse, qué pasa en cada fase y los datos reales de mi propia web en su primer mes: indexación, impresiones y clics.',
    },
    excerpt:
      'Qué esperar del posicionamiento web semana a semana, con los datos reales de mi propia web desde que la relancé.',
    datePublished: '2026-11-10',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Es la pregunta que más me hacen antes de contratar SEO, y la respuesta honesta es: **depende, pero casi nunca es inmediato**. Para que no se quede en teoría, te enseño lo que ha pasado con mi propia web desde que la relancé a principios de octubre de 2026.',
      },
      { h2: 'Las fases del SEO' },
      { h3: 'Semanas 1 a 4: Google descubre e indexa' },
      {
        p: 'Lo primero es que Google encuentre tus páginas y las guarde en su índice. Con Search Console y un sitemap, una web pequeña puede estar indexada en pocas semanas. Los arreglos técnicos (errores, redirecciones, velocidad) también empiezan a notarse aquí.',
      },
      { h3: 'Meses 1 a 3: aparecen las impresiones' },
      {
        p: 'Google empieza a enseñar tu web en muchas búsquedas, pero en posiciones lejanas: página 3, 4 o 5. Ves impresiones en Search Console pero casi ningún clic. Es normal y es buena señal: Google está probando dónde encajas.',
      },
      { h3: 'A partir del mes 3: subir a la primera página' },
      {
        p: 'Aquí entran el contenido útil, las reseñas, los enlaces de otras webs y la constancia. En búsquedas con poca competencia puede llegar antes; en búsquedas muy disputadas, puede llevar bastante más.',
      },
      { h2: 'Mi caso real: el primer mes y pico' },
      {
        ul: [
          '**Indexación**: tras relanzar la web, a finales de octubre Google tenía 23 páginas indexadas, y a principios de noviembre, 28.',
          '**Artículos nuevos**: los últimos que publiqué, pidiendo la indexación en Search Console, estaban indexados al día siguiente.',
          '**Impresiones**: en los 28 días hasta el 29 de octubre la web tuvo 748 impresiones. En la semana del 2 al 8 de noviembre ya fueron 566, en unas 80 búsquedas distintas.',
          '**Clics**: todavía muy pocos, porque la mayoría de esas búsquedas aún están lejos de la primera página.',
        ],
      },
      {
        p: 'Es decir, estoy justo en la segunda fase: Google ya me conoce y me enseña, pero aún toca trabajo para llegar arriba. Iré actualizando este artículo con la evolución.',
      },
      {
        cta: {
          title: '¿Quieres saber en qué fase está tu web?',
          text: 'Reviso tu Search Console y te digo qué está frenando tu posicionamiento y qué hacer primero.',
        },
      },
      { h2: 'Qué hace que tarde más o menos' },
      {
        ul: [
          '**La competencia** de las búsquedas: no es lo mismo «abogado en Sevilla» que un servicio poco disputado.',
          '**El estado técnico** de la web: si Google no puede leerla bien, nada de lo demás funciona.',
          '**La antigüedad y la confianza**: una web nueva parte de cero; una con años y enlaces, no.',
          '**El contenido**: páginas que respondan de verdad a lo que busca tu cliente.',
          '**Las reseñas y la ficha de Google**, que pesan mucho en las búsquedas locales.',
        ],
      },
      { h2: 'Cómo acelerarlo sin trampas' },
      {
        ul: [
          '**Arregla primero lo técnico** y pide la indexación de las páginas importantes en Search Console.',
          '**Completa tu ficha de Google** y pide reseñas a cada cliente. Lo explico en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/).',
          '**Publica con criterio**: artículos que respondan búsquedas por las que ya empiezas a aparecer.',
          '**Si necesitas clientes ya**, combina con anuncios mientras el SEO madura: [SEO o Google Ads](/blog/seo-o-google-ads/).',
        ],
      },
      {
        p: 'Desconfía de quien te prometa resultados en días o el primer puesto garantizado. Si quieres ver cuánto cuesta hacerlo bien, lo cuento en [cuánto cuesta el SEO](/blog/cuanto-cuesta-el-seo/), y el servicio está en [posicionamiento web en Sevilla](/seo-sevilla/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google Search Central: cómo funciona la Búsqueda de Google](https://developers.google.com/search/docs/fundamentals/how-search-works?hl=es)',
          '[Ayuda de Search Console: herramienta de inspección de URLs](https://support.google.com/webmasters/answer/9012289?hl=es)',
          '[Google Search Central: consejos para contratar a un experto en SEO](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'como-aparecer-en-google',
    path: '/blog/como-aparecer-en-google/',
    title: 'Cómo aparecer en Google con tu negocio: guía paso a paso',
    seo: {
      title: 'Cómo aparecer en Google con tu negocio, paso a paso',
      description: '¿Cómo sales en Google con tu negocio? Las 3 formas de aparecer (resultados, mapa y anuncios), los pasos gratis para empezar y cuánto se tarda.',
    },
    excerpt:
      'Las tres formas de salir en Google (resultados normales, mapa y anuncios) y los pasos para que tu negocio aparezca cuando te buscan.',
    datePublished: '2026-11-09',
    readingMinutes: 7,
    blocks: [
      {
        p: 'Cuando alguien busca lo que vendes, Google le enseña tres cosas: **anuncios**, un **mapa con negocios cercanos** y los **resultados normales** (las webs). Aparecer en el mapa y en los resultados normales es gratis; solo pagas si quieres salir en los anuncios. Esta guía explica qué hacer para aparecer en cada sitio, en el orden en que te recomiendo hacerlo.',
      },
      { h2: '1. Crea y completa tu ficha de Google Business' },
      {
        p: 'Es lo más rápido y lo que más rinde para un negocio local. La ficha es lo que sale en Google Maps y en el mapa de los resultados cuando alguien busca «servicio + ciudad». Es gratis: la creas, la verificas y la completas con categoría, zona, horario, teléfono, web y fotos. Lo explico paso a paso en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/).',
      },
      { h2: '2. Ten una web que Google pueda leer' },
      {
        p: 'Para salir en los resultados normales necesitas una web, y que Google pueda **rastrearla e indexarla**. Muchas webs no aparecen por problemas técnicos que su dueño ni conoce: páginas bloqueadas, contenido que solo carga con JavaScript, errores o una web nueva que Google aún no ha descubierto.',
      },
      {
        ul: [
          '**Da de alta tu web en Google Search Console** (gratis). Es la herramienta de Google para ver qué páginas tiene indexadas y por qué búsquedas apareces.',
          '**Envía tu sitemap**, el archivo con la lista de páginas de tu web, para que Google las encuentre todas.',
          '**Usa la inspección de URLs** para comprobar una página concreta y pedir que la indexen.',
        ],
      },
      {
        p: 'Si tu web ya existe y no sale, repasa las causas más habituales en [por qué mi web no aparece en Google](/blog/por-que-mi-web-no-aparece-en-google/).',
      },
      { h2: '3. Dile a Google qué haces y dónde' },
      {
        p: 'Google tiene que entender, sin dudas, qué ofreces y en qué zona. Para un negocio local esto se traduce en:',
      },
      {
        ul: [
          '**Una página por cada servicio importante**, en lugar de meterlo todo en la portada.',
          '**Títulos claros** que digan el servicio y la ciudad: «Fisioterapia deportiva en Sevilla» funciona mejor que «Bienvenidos».',
          '**Los mismos datos en todas partes**: nombre, teléfono y zona iguales en tu web, tu ficha de Google y los directorios donde aparezcas.',
          '**Datos estructurados**: un código invisible para el visitante que le dice a Google quién eres, qué ofreces y dónde.',
        ],
      },
      {
        p: 'En [qué debe tener la web de un negocio local](/blog/que-debe-tener-la-web-de-un-negocio-local/) tienes la lista completa. Y si vendes productos, lo mismo vale para cada categoría y cada producto: necesitan su propia página con un texto propio, algo que cuido en las [tiendas online que hago en Sevilla](/diseno-tiendas-online-sevilla/).',
      },
      {
        cta: {
          title: '¿Quieres saber por qué no apareces?',
          text: 'Reviso tu web y tu ficha de Google y te digo qué falla y por dónde empezar.',
        },
      },
      { h2: '4. Consigue reseñas de clientes reales' },
      {
        p: 'Para el mapa, las reseñas son de lo que más pesa. Google valora cuántas tienes, su puntuación y que sigan llegando. Pídelas a cada cliente al terminar un trabajo, con el enlace directo de tu ficha. Te cuento cómo hacerlo, y qué no hacer nunca, en [cómo conseguir reseñas en Google](/blog/como-conseguir-resenas-en-google/).',
      },
      { h2: '5. Responde a las preguntas de tus clientes' },
      {
        p: 'Cada pregunta que te hacen tus clientes («¿cuánto cuesta…?», «¿qué es mejor…?», «¿cuánto se tarda…?») es una búsqueda que alguien hace en Google. Si tu web la responde bien, puedes aparecer cuando la buscan y ganarte su confianza antes de que te llamen. No hace falta publicar mucho: es mejor un artículo útil al mes que diez escritos para rellenar.',
      },
      { h2: '6. Si tienes prisa: anuncios de Google' },
      {
        p: 'Con Google Ads puedes salir arriba desde el primer día, pero solo mientras pagas. Lo sensato suele ser combinar: anuncios pequeños y bien acotados a tu zona al principio, mientras los pasos anteriores empiezan a dar resultado. Lo comparo en [SEO o Google Ads](/blog/seo-o-google-ads/).',
      },
      { h2: 'Preguntas frecuentes' },
      { h3: '¿Cuánto tarda mi negocio en aparecer en Google?' },
      {
        p: 'La ficha de Google suele mostrarse en cuanto se verifica. Una web nueva tarda desde unos días hasta varias semanas en indexarse, y subir posiciones en búsquedas con competencia es cuestión de meses.',
      },
      { h3: '¿Cuesta dinero aparecer en Google?' },
      {
        p: 'No. Aparecer en los resultados normales y en Google Maps es gratis. Solo pagas si te anuncias con Google Ads o si encargas a alguien el trabajo de web y posicionamiento.',
      },
      { h3: '¿Cómo hago para que salga mi negocio cuando buscan mi nombre?' },
      {
        p: 'Con la ficha de Google verificada y una web con tu nombre en el título de la portada, lo normal es aparecer en pocas semanas al buscar el nombre exacto. Lo difícil no es eso, sino aparecer cuando buscan tu servicio sin conocerte.',
      },
      { h3: '¿Puedo pagar a Google para salir el primero sin anuncios?' },
      {
        p: 'No. Los resultados normales y el mapa no se pueden comprar; desconfía de quien te lo prometa. Lo único que se paga son los anuncios, que salen marcados como «Patrocinado».',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google Search Central: cómo aparecer en Google](https://developers.google.com/search/docs/fundamentals/get-on-google?hl=es)',
          '[Google Search Central: cómo funciona la Búsqueda de Google](https://developers.google.com/search/docs/fundamentals/how-search-works?hl=es)',
          '[Google: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'cuanto-cuesta-el-seo',
    path: '/blog/cuanto-cuesta-el-seo/',
    title: '¿Cuánto cuesta el SEO? Precio del posicionamiento web',
    seo: {
      title: 'Cuánto cuesta el SEO: precio del posicionamiento web',
      description: 'Cuánto cuesta el SEO: formas de cobro, qué sube el precio y señales de alarma. Mis precios: auditoría SEO desde 99 € y plan mensual desde 149 €/mes.',
    },
    excerpt:
      'Cómo se cobra el posicionamiento web, qué hace que el precio suba, qué señales deben hacerte desconfiar y cuánto cuesta conmigo.',
    datePublished: '2026-11-09',
    readingMinutes: 6,
    blocks: [
      {
        p: 'El precio del SEO varía muchísimo porque bajo el mismo nombre se venden cosas muy distintas: desde un informe automático hasta meses de trabajo técnico y de contenido. Antes de comparar presupuestos, conviene saber qué estás comprando.',
      },
      { h2: 'Cómo se cobra el SEO' },
      {
        ul: [
          '**Auditoría puntual**: un pago único por revisar tu web y decirte qué falla y qué arreglar primero. Útil para saber dónde estás.',
          '**Cuota mensual**: un trabajo continuo de mejoras, contenido, SEO local y seguimiento. Es la forma más habitual, porque el posicionamiento se construye mes a mes.',
          '**Proyecto cerrado**: un precio por un trabajo concreto, como migrar una web sin perder posiciones o corregir problemas técnicos.',
          '**Por horas**: para consultas o ajustes sueltos.',
        ],
      },
      { h2: 'Mis precios de SEO' },
      {
        ul: [
          '**Auditoría SEO básica: desde 99 €.** Reviso tu web en Search Console (indexación, errores y búsquedas por las que ya apareces), los títulos y descripciones, la velocidad en móvil, los datos estructurados y tu ficha de Google Business. Te entrego un informe corto con las mejoras ordenadas por impacto y te lo explico en una videollamada de 30 minutos.',
          '**Plan SEO mensual: desde 149 €/mes.** Aplico las mejoras, trabajo el SEO local (ficha de Google, reseñas y directorios), el contenido y hago seguimiento cada mes con los datos de Search Console.',
        ],
      },
      {
        p: 'Son precios de partida, en euros: el precio final depende de tu web y te lo doy cerrado antes de empezar. Tienes todos los detalles en el servicio de [posicionamiento web en Sevilla](/seo-sevilla/).',
      },
      {
        cta: {
          title: '¿Quieres saber cuánto costaría en tu caso?',
          text: 'Cuéntame qué negocio tienes y en qué zona trabajas, y te paso un precio cerrado sin compromiso.',
        },
      },
      { h2: 'Qué hace que el precio suba' },
      {
        ul: [
          '**El tamaño de la web**: no es lo mismo revisar una web de cinco páginas que una tienda con cientos de productos.',
          '**El estado técnico**: si la web tiene errores graves de indexación o velocidad, hay más trabajo al principio.',
          '**La competencia**: posicionar «abogado en Sevilla» exige más trabajo que un servicio poco disputado en un pueblo.',
          '**El alcance**: SEO local para una ciudad no es lo mismo que competir en toda España.',
          '**El contenido**: si hay que escribir páginas y artículos nuevos o si ya los tienes.',
        ],
      },
      { h2: 'Señales de alarma al contratar SEO' },
      {
        ul: [
          '**Te garantizan el primer puesto.** Nadie controla el algoritmo de Google; la propia Google lo advierte en su guía para contratar SEO.',
          '**Venden cientos de enlaces por poco dinero.** Comprar enlaces va contra las normas de Google y puede hundir tu web.',
          '**No te explican qué hacen.** Cada mes deberías saber qué se ha cambiado y qué resultados ha tenido.',
          '**Te piden permanencias largas** sin un plan claro ni informes.',
        ],
      },
      { h2: '¿Merece la pena pagar por SEO?' },
      {
        p: 'Si tus clientes te buscan en Google, sí: una vez que tu web está bien posicionada, las visitas siguen llegando sin pagar por cada clic. Pero no es inmediato. Los arreglos técnicos se notan en semanas y las posiciones en búsquedas competidas tardan meses. Si necesitas contactos ya, lo explico en [SEO o Google Ads](/blog/seo-o-google-ads/). Y si antes quieres hacer tú lo básico, empieza por [cómo aparecer en Google](/blog/como-aparecer-en-google/).',
      },
      { h2: 'Preguntas frecuentes' },
      { h3: '¿Cuánto cuesta una auditoría SEO?' },
      {
        p: 'Conmigo, desde 99 €. El precio depende del tamaño de la web y de si incluye solo el informe o también aplicar los cambios.',
      },
      { h3: '¿Cuánto cuesta el SEO al mes?' },
      {
        p: 'Mi plan SEO mensual empieza desde 149 €/mes. Desconfía tanto de precios muy bajos, que suelen ser informes automáticos, como de cuotas altas sin un plan claro de qué se va a hacer.',
      },
      { h3: '¿Puedo hacer el SEO yo mismo?' },
      {
        p: 'Lo básico, sí: crear tu ficha de Google, dar de alta la web en Search Console, pedir reseñas y escribir sobre lo que preguntan tus clientes. La parte técnica y la estrategia es donde un profesional ahorra más tiempo y errores.',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google Search Central: consejos para contratar a un experto en SEO](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=es)',
          '[Google Search Central: políticas de spam de la Búsqueda](https://developers.google.com/search/docs/essentials/spam-policies?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'como-conseguir-resenas-en-google',
    path: '/blog/como-conseguir-resenas-en-google/',
    title: 'Cómo conseguir reseñas en Google para tu negocio',
    seo: {
      title: 'Cómo conseguir reseñas en Google para tu negocio',
      description: 'Cómo pedir reseñas en Google a tus clientes, cuándo hacerlo, cómo responderlas y qué no hacer nunca para que Google no te penalice la ficha.',
    },
    excerpt:
      'Cómo pedir reseñas en Google a tus clientes de forma sencilla, cómo responderlas y los errores que te pueden costar la ficha.',
    datePublished: '2026-10-26',
    dateModified: '2026-11-04',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Las reseñas son una de las señales que más pesan para aparecer en Google Maps y en las búsquedas de tu zona. Y, además de a Google, convencen a quien está dudando entre tu negocio y el de al lado. La buena noticia es que conseguirlas no requiere trucos: requiere pedirlas bien y de forma constante.',
      },
      { h2: '1. Consigue tu enlace para pedir reseñas' },
      {
        p: 'En el panel de tu ficha de Google Business, pulsa **«Pedir una reseña»**. Google te da un enlace corto que abre directamente la ventana para puntuar y escribir. Guárdalo a mano: lo vas a usar mucho. Si aún no tienes ficha, empieza por [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/).',
      },
      { h2: '2. Pide la reseña en el mejor momento' },
      {
        p: 'El mejor momento es **justo después de terminar un trabajo**, cuando el cliente acaba de comprobar el resultado y está contento. Si dejas pasar semanas, la probabilidad de que la escriba cae mucho.',
      },
      { h2: '3. Pídela de forma personal y sencilla' },
      {
        p: 'Un mensaje corto por WhatsApp o email, con el enlace, funciona mejor que cualquier campaña. Por ejemplo:',
      },
      {
        note: '«¡Hola, Marta! Me alegra mucho que te haya gustado el resultado. Si tienes un minuto, me ayudaría mucho que dejaras una reseña en Google contando tu experiencia: [enlace]. ¡Gracias!»',
      },
      {
        ul: [
          '**Usa su nombre** y menciona el trabajo concreto.',
          '**Pon el enlace directo**: cada paso de más hace que la gente lo deje para luego.',
          'Si no contesta, **un único recordatorio** amable pasados unos días es suficiente.',
        ],
      },
      { h2: '4. Ponlo fácil en tu negocio y en tu web' },
      {
        ul: [
          '**Código QR** con el enlace de reseñas en el mostrador, en la factura o en la tarjeta de visita.',
          '**Enlace en tu web**, por ejemplo en la página de contacto o en el pie, con un texto del tipo «¿Ya hemos trabajado juntos? Déjame una reseña».',
          '**En la firma de tu email**, si tratas mucho con clientes por correo.',
        ],
      },
      {
        cta: {
          title: '¿Quieres que tu ficha y tu web trabajen juntas?',
          text: 'Te ayudo a dejar la ficha completa y la web preparada para que las reseñas se noten en Google.',
        },
      },
      { h2: '5. Responde a todas las reseñas' },
      {
        p: 'Responder demuestra que hay alguien detrás y anima a otros clientes a escribir. A las positivas, basta con agradecer de forma personal. A las negativas, responde con calma, sin discutir, reconociendo lo que haya que reconocer y ofreciendo una solución por privado. Quien lea la respuesta valorará más cómo reaccionas que la propia crítica.',
      },
      { h2: 'Lo que nunca debes hacer' },
      {
        ul: [
          '**Comprar reseñas** o pedirlas a familiares y amigos que no son clientes.',
          '**Ofrecer algo a cambio**: descuentos, regalos o sorteos por dejar una reseña van contra las normas de Google.',
          '**Pedirlas solo a quien sabes que pondrá cinco estrellas** después de filtrar a los descontentos.',
          '**Escribirlas tú** desde otras cuentas.',
        ],
      },
      {
        p: 'Google detecta estos patrones y puede borrar las reseñas o suspender la ficha. Diez reseñas reales valen mucho más que cincuenta sospechosas.',
      },
      { h2: '¿Cuántas reseñas necesito?' },
      {
        p: 'No hay un número mágico. Lo que importa es tener **más y más recientes que tus competidores directos** en tu zona, y que sigan llegando con regularidad. Busca en Google tu servicio y tu ciudad, mira cuántas tienen los negocios del mapa y marca ese número como primer objetivo. Si quieres trabajar el posicionamiento de tu negocio a fondo, mira el servicio de [posicionamiento web en Sevilla](/seo-sevilla/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google: consejos para conseguir más reseñas](https://support.google.com/business/answer/3474122?hl=es)',
          '[Google: contenido prohibido y restringido en las reseñas de Maps](https://support.google.com/contributionpolicy/answer/7400114?hl=es)',
          '[Google: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'seo-o-google-ads',
    path: '/blog/seo-o-google-ads/',
    title: 'SEO o Google Ads: qué le conviene a un negocio local',
    seo: {
      title: 'SEO o Google Ads: qué le conviene a un negocio local',
      description: 'Diferencias entre SEO y Google Ads para un negocio local: coste, plazos y resultados de cada uno, y cuándo conviene combinarlos.',
    },
    excerpt:
      'Qué ofrece cada uno, cuánto tardan en dar resultados y cuándo merece la pena combinarlos si tienes un negocio local.',
    datePublished: '2026-10-26',
    dateModified: '2026-11-04',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Cuando quieres que tu negocio aparezca en Google, hay dos caminos: el **SEO**, que es trabajar tu web y tu ficha para aparecer en los resultados gratuitos, y **Google Ads**, que es pagar para aparecer en los anuncios. No son excluyentes, pero funcionan de forma muy distinta.',
      },
      { h2: 'Qué es cada uno' },
      {
        ul: [
          '**SEO (posicionamiento orgánico)**: optimizas tu web, tu contenido y tu ficha de Google Business para que Google te muestre en los resultados normales y en el mapa. No pagas por cada visita.',
          '**Google Ads**: pagas para que tu anuncio salga en las búsquedas que eliges, marcado como «Patrocinado». Pagas cada vez que alguien hace clic.',
        ],
      },
      { h2: 'Comparativa rápida' },
      {
        ul: [
          '**Rapidez**: Ads da visitas desde el primer día; el SEO tarda semanas o meses en notarse.',
          '**Coste a largo plazo**: con Ads, si dejas de pagar, desapareces; con el SEO, lo conseguido se mantiene si cuidas la web.',
          '**Confianza**: mucha gente se salta los anuncios y hace clic en los resultados orgánicos y en el mapa.',
          '**Control**: con Ads eliges exactamente por qué búsquedas sales y cuándo; con el SEO dependes de que Google te considere relevante.',
          '**Medición**: Ads te dice al céntimo cuánto te cuesta cada contacto; el SEO se mide con Search Console y Analytics.',
        ],
      },
      {
        cta: {
          title: '¿No sabes por cuál empezar?',
          text: 'Cuéntame tu negocio y tu situación y te digo qué te conviene más ahora mismo.',
        },
      },
      { h2: 'Cuándo empezar por el SEO' },
      {
        ul: [
          'Tu negocio es **local** y la gente te busca por «servicio + ciudad».',
          'No tienes prisa extrema y quieres construir algo que **no dependa de pagar cada mes**.',
          'Tu presupuesto es ajustado: una buena web y una ficha completa son la base de todo.',
        ],
      },
      { h2: 'Cuándo tiene sentido Google Ads' },
      {
        ul: [
          'Necesitas **contactos ya**, por ejemplo al abrir el negocio o lanzar un servicio.',
          'Quieres **probar** qué búsquedas traen clientes antes de invertir en contenido.',
          'Tienes una **oferta o temporada concreta**: rebajas, campaña de verano, plazas limitadas.',
        ],
      },
      { h2: 'La combinación que suele funcionar' },
      {
        p: 'Para un negocio local que empieza, lo más sensato suele ser: **primero, una web rápida y una ficha de Google completa** (sin eso, los anuncios rinden peor), y después, si necesitas contactos mientras el SEO madura, una campaña de Ads pequeña y bien acotada a tu zona. Cuando el SEO empieza a traer clientes, puedes reducir lo que inviertes en anuncios.',
      },
      {
        p: 'Si te interesa la parte de Google Maps, lo explico en [cómo aparecer en Google Maps](/blog/como-aparecer-en-google-maps/), y si quieres trabajar el SEO de tu web, mira [posicionamiento web en Sevilla](/seo-sevilla/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google Search Central: guía de SEO para principiantes](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=es)',
          '[Google: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'que-preguntar-antes-de-contratar-un-disenador-web',
    path: '/blog/que-preguntar-antes-de-contratar-un-disenador-web/',
    title: 'Qué preguntar antes de contratar a un diseñador web',
    seo: {
      title: 'Qué preguntar antes de contratar a un diseñador web',
      description: '10 preguntas para hacer antes de contratar a un diseñador web o una agencia: qué incluye el precio, de quién es la web, plazos, SEO y mantenimiento.',
    },
    excerpt:
      'Las preguntas que conviene hacer antes de encargar tu web para evitar sorpresas con el precio, los plazos o la propiedad de la web.',
    datePublished: '2026-10-26',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Encargar una web es una inversión, y la mayoría de problemas aparecen por cosas que no se hablaron al principio: qué incluía el precio, de quién es el dominio o quién hace los cambios después. Estas son las preguntas que yo haría, también si me fueras a contratar a mí.',
      },
      { h2: '1. ¿Puedo ver trabajos reales?' },
      {
        p: 'Pide **webs publicadas**, no solo capturas. Entra en ellas desde el móvil, comprueba que cargan rápido y que se ven bien. Si puedes, habla con alguno de esos clientes.',
      },
      { h2: '2. ¿Quién va a hacer el trabajo?' },
      {
        p: 'Con un freelance hablas con quien hace la web. En una agencia, conviene saber quién será tu interlocutor y si parte del trabajo se subcontrata.',
      },
      { h2: '3. ¿Qué incluye exactamente el precio?' },
      {
        p: 'Número de páginas, si los textos los escribes tú o te ayudan, formulario de contacto, adaptación a móvil, SEO básico, analítica, textos legales… Cuanto más detallada sea la propuesta, menos sorpresas habrá después.',
      },
      { h2: '4. ¿El dominio y la web serán míos?' },
      {
        p: 'Es la pregunta más importante y la que menos se hace. Asegúrate de que el **dominio está a tu nombre** y de qué pasa con la web si un día quieres cambiar de proveedor.',
      },
      { h2: '5. ¿Cuánto tarda y qué necesitas de mí?' },
      {
        p: 'Un plazo realista y claro, y qué tienes que aportar tú (textos, fotos, logotipo, accesos). Muchos retrasos vienen de que el cliente no sabía qué tenía que entregar.',
      },
      {
        cta: {
          title: '¿Quieres hacerme estas preguntas a mí?',
          text: 'Escríbeme y te respondo a cada una con claridad, antes de que decidas nada.',
        },
      },
      { h2: '6. ¿La web estará preparada para Google?' },
      {
        p: 'Pregunta si incluye títulos y descripciones por página, sitemap, velocidad, datos estructurados y alta en Google Search Console. Una web bonita que Google no encuentra no te traerá clientes. Si quieres entender por qué, lo explico en [por qué mi web no aparece en Google](/blog/por-que-mi-web-no-aparece-en-google/).',
      },
      { h2: '7. ¿Podré cambiar cosas yo?' },
      {
        p: 'Según el proyecto, puede interesarte editar textos y fotos tú mismo o que te los cambie el profesional. Lo importante es saberlo antes y que encaje con cómo quieres trabajar.',
      },
      { h2: '8. ¿Qué pasa después del lanzamiento?' },
      {
        p: 'Mantenimiento, actualizaciones, copias de seguridad, soporte y cambios. Pregunta qué cubre la cuota mensual, si la hay, y qué se cobra aparte. Tienes más detalle en [cuánto cuesta mantener una página web](/blog/cuanto-cuesta-mantener-una-pagina-web/).',
      },
      { h2: '9. ¿Con qué tecnología trabajas y por qué?' },
      {
        p: 'No necesitas entender de código, pero sí saber si la web será en WordPress, en una plataforma como Shopify o a medida, y qué implica cada opción para ti. Lo comparo en [WordPress o web a medida](/blog/wordpress-o-web-a-medida/).',
      },
      { h2: '10. ¿Qué opinan otros clientes?' },
      {
        p: 'Mira sus **reseñas en Google** y en otras plataformas. Unas pocas opiniones reales y recientes dicen mucho más que cualquier promesa en la web.',
      },
      { h2: 'Una última recomendación' },
      {
        p: 'Desconfía de quien te promete el primer puesto en Google en pocas semanas o de un precio muy por debajo del resto sin explicar qué incluye. Y si tienes dudas sobre qué tipo de web necesitas, empieza por [landing page o web corporativa](/blog/landing-page-o-web-corporativa/).',
      },
    ],
  },
  {
    slug: 'como-elegir-software-gestion-citas',
    path: '/blog/como-elegir-software-gestion-citas/',
    title: 'Cómo elegir un software de gestión de citas para tu negocio',
    seo: {
      title: 'Cómo elegir un software de gestión de citas para tu negocio',
      description: 'Qué debe tener un software de gestión de citas: reservas online 24/7, agenda por empleado, ficha de clientes, facturación y precio. Guía para elegir.',
    },
    excerpt:
      'Las funciones que de verdad importan en un programa de citas para clínicas, centros de estética, peluquerías y cualquier negocio con cita previa.',
    datePublished: '2026-10-18',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Si tu negocio trabaja con cita previa, seguramente conoces el problema: la agenda en papel o en una hoja de cálculo, llamadas y WhatsApps a todas horas para reservar, citas que se solapan y clientes que no se presentan. Un software de gestión de citas resuelve buena parte de esto, pero no todos sirven para todos los negocios. Esto es lo que conviene mirar antes de elegir.',
      },
      {
        note: 'Aviso: desarrollo mi propio software de citas, [AppointDate](/AppointDate/). Lo menciono al final, pero los criterios de esta guía sirven para comparar cualquier programa.',
      },
      { h2: '1. Reservas online sin intervención' },
      {
        p: 'Lo primero es que tus clientes puedan **reservar solos, a cualquier hora**, desde el móvil y sin descargar ninguna aplicación. Comprueba que el portal de reservas muestre solo los huecos realmente libres y que puedas compartirlo fácilmente: en tu web, en tu ficha de Google o por WhatsApp.',
      },
      { h2: '2. Disponibilidad automática' },
      {
        p: 'El sistema debe calcular los huecos libres teniendo en cuenta la duración de cada servicio, tu horario, tus vacaciones y los días especiales. Si tienes que bloquear huecos a mano, el programa no te está ahorrando trabajo.',
      },
      { h2: '3. Agenda por empleado' },
      {
        p: 'Si trabajáis varias personas, cada una necesita su agenda y su horario, y el cliente debería poder elegir con quién reserva o dejar que el sistema asigne a quien esté libre. Revisa también si puedes ver la agenda de todo el equipo de un vistazo.',
      },
      { h2: '4. Ficha de cliente con historial' },
      {
        p: 'Más allá de nombre y teléfono, es muy útil tener el **historial de citas**, notas y preferencias de cada cliente. En sectores como el sanitario o el estético, comprueba además que el programa permita guardar la información que necesitas para tu trabajo y que trate los datos personales con la seguridad que exige la ley.',
      },
      {
        cta: {
          title: '¿Quieres ver si AppointDate encaja en tu negocio?',
          text: 'Cuéntame cómo trabajas hoy y te digo si te encaja o qué habría que adaptar.',
        },
      },
      { h2: '5. Facturación integrada' },
      {
        p: 'Si al terminar cada cita tienes que pasar los datos a otro programa para facturar, perderás tiempo y cometerás errores. Un buen sistema genera la factura o el ticket a partir de la propia cita.',
      },
      { h2: '6. Avisos al cliente' },
      {
        p: 'Los recordatorios por email o mensaje antes de la cita reducen las ausencias. Comprueba qué tipo de avisos envía el programa y si puedes configurar cuándo se envían.',
      },
      { h2: '7. Precio, permanencia y soporte' },
      {
        ul: [
          '**Cuota mensual** y si cambia según el número de empleados o de citas.',
          '**Coste de alta o instalación**, si lo hay.',
          '**Permanencia**: cuánto tiempo te comprometes.',
          '**Soporte**: si hay una persona a la que escribir cuando algo no funciona, y en tu idioma.',
          '**Tus datos**: si puedes exportarlos si un día decides cambiar de programa.',
        ],
      },
      { h2: 'Programa estándar o hecho a medida' },
      {
        p: 'Para la mayoría de negocios, un programa estándar bien elegido es suficiente. Si tu forma de trabajar es muy particular, quizá te compense algo adaptado; lo explico en [software a medida o estándar](/blog/software-a-medida-o-estandar/).',
      },
      { h2: 'Mi propuesta: AppointDate' },
      {
        p: '[AppointDate](/AppointDate/) es el sistema que he desarrollado para negocios con cita previa: gestión de citas, ficha de clientes, agenda de empleados, disponibilidad automática, facturación y un portal para que tus clientes reserven online. Si quieres comprobar si cumple lo que necesitas, en su página tienes las funciones y los planes, y puedes escribirme para resolver cualquier duda.',
      },
    ],
  },
  {
    slug: 'como-crear-una-tienda-online',
    path: '/blog/como-crear-una-tienda-online/',
    title: 'Cómo crear una tienda online: Shopify, WooCommerce o a medida',
    seo: {
      title: 'Crear una tienda online: Shopify, WooCommerce o a medida',
      description: 'Cómo crear una tienda online paso a paso y qué opción elegir: Shopify, WooCommerce o una tienda a medida. Ventajas, inconvenientes y errores comunes.',
    },
    excerpt:
      'Los pasos para montar una tienda online y cómo decidir entre Shopify, WooCommerce o una tienda a medida según tu negocio.',
    datePublished: '2026-10-18',
    readingMinutes: 7,
    blocks: [
      {
        p: 'Vender por internet está al alcance de cualquier negocio, pero entre «tener una tienda online» y «vender con una tienda online» hay mucha distancia. En esta guía te explico los pasos y, sobre todo, cómo elegir la herramienta adecuada para tu caso. Si tienes un comercio y aún no sabes por dónde empezar, lee antes [qué preparar para vender online](/blog/vender-online-comercio-pequeno-sevilla/).',
      },
      { h2: 'Antes de elegir herramienta: 4 preguntas' },
      {
        ol: [
          '**¿Qué vendes?** Productos físicos con envío, productos digitales, cursos, reservas…',
          '**¿Cuántos productos y variantes?** No es lo mismo vender 10 productos que 2.000 con tallas y colores.',
          '**¿Cómo gestionas hoy el stock y los pedidos?** Si ya tienes un programa de gestión, la tienda debería conectarse con él.',
          '**¿Quién va a mantenerla?** Si vas a hacerlo tú, prioriza la facilidad de uso.',
        ],
      },
      { h2: 'Opción 1: Shopify' },
      {
        p: 'Es una plataforma «todo incluido»: pagas una cuota mensual y te olvidas del alojamiento, la seguridad y las actualizaciones.',
      },
      {
        ul: [
          '**A favor**: rápida de poner en marcha, estable y fácil de gestionar sin conocimientos técnicos.',
          '**En contra**: cuota mensual fija, comisiones según el plan y la pasarela de pago, y muchas funciones extra dependen de aplicaciones de pago.',
          '**Ideal para**: catálogos pequeños o medianos y quien quiere empezar rápido sin preocuparse de la parte técnica.',
        ],
      },
      { h2: 'Opción 2: WooCommerce (WordPress)' },
      {
        p: 'Es un complemento gratuito que convierte una web WordPress en una tienda. Necesitas tu propio alojamiento y alguien que la mantenga actualizada.',
      },
      {
        ul: [
          '**A favor**: muy flexible, sin comisiones de la plataforma y con contenido y tienda en un mismo sitio, lo que ayuda al SEO.',
          '**En contra**: requiere mantenimiento (actualizaciones, seguridad, copias de seguridad) y, si se llena de plugins, puede volverse lenta.',
          '**Ideal para**: negocios que ya tienen web en WordPress o que quieren combinar tienda y contenido.',
        ],
      },
      { h2: 'Opción 3: tienda a medida' },
      {
        p: 'Se programa para tu negocio concreto, sin las limitaciones de una plataforma genérica.',
      },
      {
        ul: [
          '**A favor**: control total del diseño, del proceso de compra y de las integraciones; muy rápida y sin pagar por funciones que no usas.',
          '**En contra**: la inversión inicial es mayor y dependes de quien la desarrolla para los cambios.',
          '**Ideal para**: procesos de venta particulares (por ejemplo, venta de cursos con área de alumnos) o integraciones que las plataformas no resuelven bien.',
        ],
      },
      {
        cta: {
          title: '¿Quieres tu tienda online sin complicarte?',
          text: 'Cuéntame qué vendes y te digo qué opción te conviene y cómo lo haría.',
        },
      },
      { h2: 'Los pasos para crearla' },
      {
        ol: [
          '**Dominio y plataforma**: elige el nombre y la opción que mejor encaje.',
          '**Catálogo**: fotos propias y bien optimizadas, descripciones que respondan a las dudas del cliente y precios claros.',
          '**Pagos**: tarjeta como mínimo; según tu público, PayPal o Bizum.',
          '**Envíos y devoluciones**: tarifas, plazos y política de devoluciones visibles antes de pagar.',
          '**Textos legales**: aviso legal, privacidad, cookies y condiciones de venta.',
          '**SEO desde el principio**: URLs limpias, categorías bien pensadas y una ficha de producto por producto, no textos copiados del fabricante.',
          '**Medición**: analítica para saber de dónde vienen las ventas.',
        ],
      },
      { h2: 'Errores que más ventas cuestan' },
      {
        ul: [
          'Obligar a registrarse para comprar.',
          'Mostrar los gastos de envío solo al final del proceso.',
          'Fotos pesadas que hacen la tienda lenta en el móvil.',
          'No dejar claro cómo contactar si hay un problema con el pedido.',
        ],
      },
      {
        p: 'Si prefieres que me encargue yo, en [diseño de tiendas online en Sevilla](/diseno-tiendas-online-sevilla/) tienes cómo trabajo, y un ejemplo real de venta online en el caso de [Licencia de Armas Fácil](/proyectos/licencia-de-armas-facil/).',
      },
    ],
  },
  {
    slug: 'software-a-medida-o-estandar',
    path: '/blog/software-a-medida-o-estandar/',
    title: 'Software a medida o estándar: cuándo merece la pena cada uno',
    seo: {
      title: 'Software a medida o estándar: ¿cuál te conviene?',
      description: 'Diferencias entre un software a medida y uno estándar, ventajas e inconvenientes de cada uno y señales de que tu negocio necesita algo hecho a medida.',
    },
    excerpt:
      'Cuándo basta con un programa del mercado y cuándo compensa uno hecho para tu negocio, explicado sin tecnicismos.',
    datePublished: '2026-10-18',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Tarde o temprano, casi todos los negocios se hacen la misma pregunta: ¿seguimos con hojas de cálculo, contratamos un programa del mercado o encargamos uno a medida? No hay una respuesta única, pero sí señales claras para decidir.',
      },
      { h2: 'Qué es cada uno' },
      {
        ul: [
          '**Software estándar**: un programa hecho para muchos negocios a la vez (un CRM, un programa de facturación, una agenda de citas). Pagas una licencia o una cuota y lo usas tal y como está.',
          '**Software a medida**: una herramienta diseñada para tu forma concreta de trabajar. Hace lo que necesitas y nada más.',
        ],
      },
      { h2: 'Ventajas del software estándar' },
      {
        ul: [
          'Lo tienes funcionando **en poco tiempo**.',
          'La inversión inicial suele ser **menor**.',
          'El fabricante se encarga de las **actualizaciones** y del soporte.',
        ],
      },
      {
        p: 'Su punto débil: **te adaptas tú al programa**. Si tu proceso no encaja, acabas con trucos, tareas manuales o pagando por funciones que no usas.',
      },
      { h2: 'Ventajas del software a medida' },
      {
        ul: [
          'Se adapta **a cómo trabajas tú**, no al revés.',
          'Solo incluye **lo que necesitas**, así que es más sencillo de usar.',
          'Puede **conectarse** con las herramientas que ya utilizas.',
          'Puede convertirse en una **ventaja frente a tu competencia**, por ejemplo un portal para tus clientes.',
        ],
      },
      {
        p: 'Su punto débil: requiere una **inversión inicial** y depender de quien lo desarrolla para las mejoras.',
      },
      {
        cta: {
          title: '¿No sabes qué opción te conviene?',
          text: 'Cuéntame cómo trabajáis hoy y te digo con sinceridad si te basta un programa estándar.',
        },
      },
      { h2: 'Señales de que te conviene algo a medida' },
      {
        ul: [
          'Pierdes **horas cada semana** copiando datos de un sitio a otro.',
          'Has probado varios programas y **ninguno encaja** con tu proceso.',
          'Usas **tres o cuatro herramientas** distintas para algo que debería estar en una.',
          'Tus datos están **repartidos** entre hojas de cálculo, emails y notas.',
          'Quieres ofrecer a tus clientes algo que **te diferencie**.',
        ],
      },
      { h2: 'Y señales de que te basta uno estándar' },
      {
        ul: [
          'Tu proceso es **parecido al de la mayoría** de negocios de tu sector.',
          'Existe un programa que cubre el **80 % de lo que necesitas** y el resto no es crítico.',
          'Necesitas empezar **ya** y no puedes esperar a un desarrollo.',
        ],
      },
      { h2: 'La opción intermedia' },
      {
        p: 'No siempre hay que elegir entre todo o nada. A veces lo más rentable es usar un programa estándar y **automatizar** las tareas que se le escapan, o empezar con una herramienta a medida pequeña e ir ampliándola. Un ejemplo de software que he desarrollado es [AppointDate](/AppointDate/), mi sistema de gestión de citas.',
      },
      {
        p: 'Si quieres ver qué tipo de herramientas desarrollo, tienes ejemplos en [software a medida en Sevilla](/software-a-medida/) y en el caso de [The Shelter](/proyectos/the-shelter/).',
      },
    ],
  },
  {
    slug: 'wordpress-o-web-a-medida',
    path: '/blog/wordpress-o-web-a-medida/',
    title: 'WordPress o web a medida: qué le conviene a tu negocio',
    seo: {
      title: 'WordPress o web a medida: qué le conviene a tu negocio',
      description: 'WordPress o web programada a medida: ventajas, inconvenientes, velocidad, mantenimiento y SEO de cada opción para elegir la web de tu negocio.',
    },
    excerpt:
      'Las diferencias reales entre una web en WordPress y una web a medida en velocidad, mantenimiento, autonomía y SEO.',
    datePublished: '2026-10-18',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Cuando pides presupuesto para una web, casi siempre aparece la misma duda: ¿WordPress o una web hecha a medida? Las dos opciones pueden dar muy buen resultado. La clave está en qué necesita tu negocio y en quién va a mantener la web.',
      },
      { h2: 'Qué es cada opción' },
      {
        ul: [
          '**WordPress**: un gestor de contenidos muy extendido. La web se monta sobre una plantilla o un constructor visual y se amplía con plugins.',
          '**Web a medida**: se diseña y se programa específicamente para tu negocio, sin plantilla de base.',
        ],
      },
      { h2: 'WordPress: a favor y en contra' },
      {
        ul: [
          '**Autonomía**: puedes editar textos, fotos y entradas del blog desde un panel.',
          '**Ecosistema enorme**: hay plugins para casi todo.',
          '**Pero**: las plantillas y los plugins añaden peso y la web puede volverse lenta.',
          '**Pero**: necesita actualizaciones frecuentes; si se descuida, es un objetivo habitual de ataques.',
          '**Pero**: muchas webs en WordPress se parecen entre sí.',
        ],
      },
      { h2: 'Web a medida: a favor y en contra' },
      {
        ul: [
          '**Velocidad**: solo lleva el código que necesita, así que carga muy rápido, algo que valoran tanto tus visitas como Google.',
          '**Diseño único**: no parte de una plantilla, se construye alrededor de tu marca.',
          '**Menos mantenimiento de seguridad**: sin plugins de terceros que actualizar.',
          '**Pero**: para cambiar algo, dependes de quien la desarrolló, salvo que se prepare para que edites contenidos.',
          '**Pero**: ampliarla con funciones nuevas requiere desarrollo.',
        ],
      },
      {
        cta: {
          title: '¿Dudas entre una opción y otra?',
          text: 'Cuéntame qué necesitas y te digo cuál te conviene, aunque al final no trabajemos juntos.',
        },
      },
      { h2: '¿Y para el SEO, cuál es mejor?' },
      {
        p: 'Google no premia una tecnología concreta: premia webs **rápidas, bien estructuradas y con buen contenido**. Un WordPress bien optimizado puede posicionar muy bien, y una web a medida mal hecha puede no aparecer. Dicho esto, una web a medida parte con ventaja en velocidad y te da control total sobre títulos, datos estructurados y código. Lo que sí importa es comprobar que Google puede leer el contenido sin problemas, algo que repaso en [por qué mi web no aparece en Google](/blog/por-que-mi-web-no-aparece-en-google/).',
      },
      { h2: 'Cómo decidir' },
      {
        ul: [
          '**Elige WordPress** si vas a publicar contenido a menudo y quieres hacerlo tú, o si necesitas funciones que ya resuelve un plugin conocido.',
          '**Elige una web a medida** si te importan la velocidad y un diseño propio, si no quieres preocuparte de actualizaciones de plugins o si tu web necesita funciones particulares.',
        ],
      },
      {
        p: 'Esta misma web está hecha a medida. Puedes ver cómo trabajo en [páginas web para empresas en Sevilla](/paginas-web-empresas-sevilla/), y el coste de mantenerlas en [cuánto cuesta mantener una página web](/blog/cuanto-cuesta-mantener-una-pagina-web/).',
      },
    ],
  },
  {
    slug: 'cuanto-cuesta-mantener-una-pagina-web',
    path: '/blog/cuanto-cuesta-mantener-una-pagina-web/',
    title: '¿Cuánto cuesta mantener una página web al mes?',
    seo: {
      title: '¿Cuánto cuesta mantener una página web al mes? (2026)',
      description: 'Cuánto cuesta mantener una página web: mantenimiento desde 40 €/mes para una landing, desde 49 €/mes para una web y desde 69 €/mes para una tienda.',
    },
    excerpt:
      'Mis cuotas de mantenimiento desde, qué suele incluir un mantenimiento web, qué gastos hay si lo haces tú y cuándo merece la pena.',
    datePublished: '2026-10-18',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Una web no termina el día que se publica. Hay que pagar el dominio y el alojamiento, mantenerla actualizada y segura, y hacer cambios de vez en cuando. Por eso, además del precio de crearla, conviene saber cuánto cuesta tenerla funcionando cada mes.',
      },
      { h2: 'Mis cuotas de mantenimiento' },
      {
        ul: [
          '[Landing page](/landing-pages/): desde **40 €/mes**.',
          '[Web corporativa](/paginas-web-empresas-sevilla/): desde **49 €/mes**.',
          '[Tienda online](/diseno-tiendas-online-sevilla/): desde **69 €/mes**.',
          '[Software a medida](/software-a-medida/): desde **69 €/mes**.',
        ],
      },
      {
        note: 'Son precios de partida, en euros. Cada mantenimiento es un mundo: no es lo mismo una landing que una tienda con pedidos diarios o un software que usa tu equipo cada día. En la propuesta te detallo qué cubre la cuota de tu proyecto y cuánto es al mes.',
      },
      { h2: 'Qué suele incluir un mantenimiento web' },
      {
        p: 'Cada profesional lo plantea a su manera, así que pregunta siempre qué entra exactamente. Lo habitual es que cubra parte de esto:',
      },
      {
        ul: [
          '**Alojamiento (hosting)** y, a veces, el dominio.',
          '**Actualizaciones** del sistema, plugins o librerías, para que la web siga funcionando y sea segura.',
          '**Copias de seguridad** para poder recuperar la web si algo falla.',
          '**Vigilancia**: que la web siga en línea, que el formulario siga enviando y que no haya errores.',
          '**Pequeños cambios**: textos, fotos, precios o una sección nueva.',
          '**Soporte**: alguien a quien escribir cuando tienes una duda o algo no va bien.',
        ],
      },
      {
        cta: {
          title: '¿Quieres saber cuánto te costaría a ti?',
          text: 'Cuéntame qué web tienes o necesitas y te digo qué mantenimiento le hace falta y desde cuánto.',
        },
      },
      { h2: '¿Y si lo hago yo?' },
      {
        p: 'Se puede, sobre todo con webs sencillas. En ese caso, los gastos mínimos son:',
      },
      {
        ul: [
          '**Dominio**: unos 10–20 € al año para un .com o .es.',
          '**Hosting**: desde unos pocos euros al mes para una web pequeña.',
          '**Tu tiempo**: actualizar, revisar que todo funcione y resolver los problemas cuando aparecen.',
        ],
      },
      {
        p: 'El riesgo no es el precio, sino el descuido: una web sin actualizar ni copias de seguridad puede dejar de funcionar o ser atacada justo cuando más la necesitas, y un formulario roto puede hacerte perder clientes durante semanas sin que te enteres.',
      },
      { h2: 'Cuándo merece la pena pagar un mantenimiento' },
      {
        ul: [
          'Si **la web te trae clientes** y que se caiga te cuesta dinero.',
          'Si tienes una **tienda online** o un **software** que se usa a diario.',
          'Si **no tienes tiempo** o no quieres preocuparte de la parte técnica.',
          'Si quieres que alguien haga los **cambios** por ti cuando los necesites.',
        ],
      },
      {
        p: 'Si todavía no tienes web, mira también [cuánto cuesta una página web](/blog/cuanto-cuesta-una-pagina-web-en-sevilla/): ahí tienes mis precios de partida para crearla.',
      },
    ],
  },
  {
    slug: 'como-aparecer-en-google-maps',
    path: '/blog/como-aparecer-en-google-maps/',
    title: 'Cómo aparecer en Google Maps con tu negocio: guía paso a paso',
    seo: {
      title: 'Cómo aparecer en Google Maps como empresa, paso a paso',
      description: 'Cómo aparecer en Google Maps con tu empresa gratis: crea y verifica tu ficha de Google, complétala, consigue reseñas y evita los errores más comunes.',
    },
    excerpt:
      'Cómo crear, verificar y completar tu ficha de Google Business para que tu negocio salga en Google Maps y en las búsquedas de tu zona.',
    datePublished: '2026-10-18',
    dateModified: '2026-11-16',
    readingMinutes: 7,
    blocks: [
      {
        p: 'Cuando alguien busca «servicio + ciudad» en Google, lo primero que ve muchas veces no son webs, sino un mapa con tres negocios. Esos resultados salen de **Google Business Profile**, la ficha gratuita de Google para empresas. Te explico cómo crearla y completarla paso a paso; es el mismo proceso que he seguido con mi propia ficha.',
      },
      { h2: 'Antes de empezar: ¿qué tipo de negocio eres?' },
      {
        p: 'Google distingue entre dos tipos de negocio y es importante elegir bien, porque cambia lo que se publica:',
      },
      {
        ul: [
          '**Con local abierto al público** (una tienda, una clínica, un restaurante): tu dirección aparece en el mapa y la gente puede ir.',
          '**De servicios** (vas tú al cliente o trabajas en remoto, como un fontanero, un fotógrafo o un diseñador web): defines una **zona de servicio** y tu dirección no se muestra. Te explico cómo configurarla en [zona de servicio en Google Business](/blog/zona-de-servicio-google-business/).',
        ],
      },
      {
        note: 'No marques que tienes local si trabajas desde casa. Google suspende fichas por indicar una dirección que los clientes no pueden visitar.',
      },
      { h2: '1. Crea la ficha' },
      {
        ol: [
          'Entra en **business.google.com** con la cuenta de Google que quieras usar para el negocio.',
          'Escribe el **nombre de tu negocio** tal y como lo usas en la vida real, sin añadir palabras clave.',
          'Elige la **categoría principal**: la que mejor describe lo que haces. Es uno de los datos que más pesa para aparecer en las búsquedas.',
          'Indica si tienes local o si eres un negocio de servicios, y en ese caso añade tu **zona de servicio** (ciudades o códigos postales).',
          'Añade **teléfono** y **web**.',
        ],
      },
      { h2: '2. Verifica la ficha' },
      {
        p: 'Hasta que Google no verifica que el negocio es real, la ficha no aparece. Lo habitual hoy es la verificación por **vídeo**: grabas un vídeo corto en el que se vea dónde trabajas, alguna herramienta de trabajo y algo que demuestre que el negocio es tuyo. Después Google lo revisa, y puede tardar **hasta cinco días**.',
      },
      {
        p: 'Mientras está en revisión, **no cambies el nombre, la categoría ni la zona de servicio**: cualquier cambio en esos datos puede reiniciar la verificación.',
      },
      {
        cta: {
          title: '¿Prefieres que te ayude con la ficha?',
          text: 'Te la dejo configurada y coherente con tu web para que Google te muestre en tu zona.',
        },
      },
      { h2: '3. Completa todo lo que puedas' },
      {
        p: 'Una ficha a medias compite peor que una completa. Una vez verificada, rellena:',
      },
      {
        ul: [
          '**Descripción**: qué haces, para quién y dónde, en lenguaje natural. Sin URLs ni frases promocionales del tipo «¡oferta!».',
          '**Servicios** y **productos**, con su descripción y, si quieres, su precio.',
          '**Horario** real de atención.',
          '**Fotos reales**: tu logo o una foto tuya, una portada y fotos de tu trabajo. Evita imágenes de bancos de fotos.',
          '**Botón de chat**: puedes enlazar tu WhatsApp para que te escriban directamente desde la ficha.',
        ],
      },
      { h2: '4. Consigue reseñas (y respóndelas)' },
      {
        p: 'Las reseñas son una de las señales que más influyen en el mapa. En el panel de tu ficha, el botón **«Pedir una reseña»** te da un enlace que puedes enviar por WhatsApp o email a tus clientes.',
      },
      {
        ul: [
          'Pídelas **solo a clientes reales** y sin ofrecer nada a cambio: Google penaliza las reseñas falsas o incentivadas.',
          'Pídelas **justo después de terminar un trabajo**, que es cuando el cliente está más contento.',
          '**Responde a todas**, también a las negativas, con educación y sin discutir.',
        ],
      },
      { h2: '5. Que tu web y tu ficha digan lo mismo' },
      {
        p: 'Google cruza los datos de tu ficha con los de tu web y con los directorios en los que aparezcas. **Nombre, teléfono y zona** deben coincidir en todos los sitios. En tu web, además, conviene incluir esos datos en los datos estructurados (Schema.org) y enlazar la ficha.',
      },
      {
        p: 'Si tu web tiene problemas para aparecer en Google, en [este artículo](/blog/por-que-mi-web-no-aparece-en-google/) repaso las causas más habituales.',
      },
      { h2: '6. Mantén la ficha viva' },
      {
        p: 'Publica de vez en cuando desde la sección **«Publicaciones»**: un trabajo terminado, una novedad o un artículo de tu blog. Sube fotos nuevas y revisa cada mes la sección **«Rendimiento»** para ver cuántas personas te encuentran, te llaman o visitan tu web desde la ficha.',
      },
      { h2: '¿Se puede pagar para anunciarse en Google Maps?' },
      {
        p: 'Sí. Aparecer en Google Maps con tu ficha es **gratis**, pero también puedes **anunciarte** para salir destacado. Se hace desde **Google Ads**, vinculando tu ficha de Google Business a una campaña (mediante los recursos de ubicación). Tu anuncio puede aparecer en Maps y en las búsquedas locales con la etiqueta «Patrocinado», y pagas cuando alguien hace clic.',
      },
      {
        ul: [
          '**Cuándo tiene sentido**: si necesitas contactos ya, mientras tu ficha gana reseñas y posiciones de forma gratuita.',
          '**Qué no hace**: no mejora tu posición gratuita. Si dejas de pagar, el anuncio desaparece y te quedas con lo que hayas conseguido con la ficha.',
          '**Consejo**: no empieces a pagar con una ficha a medias. Completa primero la ficha y consigue tus primeras reseñas; el anuncio funcionará mejor.',
        ],
      },
      {
        p: 'Explico los tipos de anuncio, los requisitos y el coste en [cómo anunciarse en Google Maps](/blog/como-anunciarse-en-google-maps/).',
      },
      { h2: 'Errores que te pueden costar la ficha' },
      {
        ul: [
          'Añadir palabras clave al nombre («Nombre + diseño web barato Sevilla») si no es tu nombre comercial real.',
          'Indicar una dirección falsa o una oficina virtual en la que no atiendes.',
          'Comprar reseñas o pedir a familiares que dejen opiniones como si fueran clientes.',
          'Crear varias fichas para el mismo negocio.',
        ],
      },
      { h2: '¿Cuánto tarda en notarse?' },
      {
        p: 'Que la ficha aparezca cuando te buscan por tu nombre suele llevar días o pocas semanas. Aparecer en el mapa para búsquedas competidas, como «servicio + ciudad», depende sobre todo de las reseñas, de lo completa que esté la ficha y de tu cercanía a quien busca, y suele llevar meses. Si quieres trabajarlo a fondo, mira el servicio de [posicionamiento web en Sevilla](/seo-sevilla/).',
      },
      { h2: 'Preguntas frecuentes' },
      { h3: '¿Cuánto cuesta salir en Google Maps?' },
      {
        p: 'Nada. Crear y mantener la ficha de Google Business es gratis. Solo pagas si decides anunciarte con Google Ads.',
      },
      { h3: '¿Puedo salir en Google Maps si no tengo local?' },
      {
        p: 'Sí. Si eres un negocio de servicios, defines una zona de servicio y Google no muestra tu dirección. Es lo que hago yo.',
      },
      { h3: '¿Cómo salgo el primero en Google Maps?' },
      {
        p: 'No hay atajos: una ficha completa, la categoría correcta, reseñas reales y frecuentes, y una web que confirme los mismos datos. La cercanía de quien busca también influye, y esa no la controlas.',
      },
      { h3: '¿Cómo hago que mi negocio aparezca en Google Maps si ya tengo ficha?' },
      {
        p: 'Comprueba que esté **verificada** (si no, no aparece), que no tenga datos incompletos y que la categoría principal sea la adecuada. Si todo está bien, el siguiente paso son las reseñas.',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
          '[Google: directrices para mostrar tu empresa en Google](https://support.google.com/business/answer/3038177?hl=es)',
          '[Google: consejos para conseguir más reseñas](https://support.google.com/business/answer/3474122?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'cuanto-cuesta-una-landing-page',
    path: '/blog/cuanto-cuesta-una-landing-page/',
    title: '¿Cuánto cuesta el diseño de una landing page?',
    seo: {
      title: 'Precio de una landing page: ¿cuánto cuesta? Desde 199 €',
      description: 'Precio de una landing page: desde 199 € más mantenimiento desde 40 €/mes. Qué incluye, qué hace que suba el precio y cómo pedir presupuesto.',
    },
    excerpt:
      'Mi precio de partida para una landing page, qué incluye, qué hace que el precio suba y qué gastos tiene una vez publicada.',
    datePublished: '2026-10-18',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Si vas a lanzar una campaña, un servicio nuevo o un evento, necesitas una página que convierta las visitas en contactos. Antes de pedir presupuestos, esto es lo que conviene saber sobre el precio de una landing page.',
      },
      { h2: 'Precio de una landing page: desde 199 €' },
      {
        p: 'Diseño y desarrollo landing pages **desde 199 €**. Es un precio de partida: el precio final depende de lo que necesite tu página, y siempre te lo doy cerrado en la propuesta antes de empezar. Como el resto de mis proyectos, lleva además un **mantenimiento mensual desde 40 €/mes**, que te detallo en la propuesta. Lo explico en [cuánto cuesta mantener una página web](/blog/cuanto-cuesta-mantener-una-pagina-web/).',
      },
      { h2: 'Qué incluye una landing page conmigo' },
      {
        ul: [
          '**Diseño a medida**, pensado primero para móvil.',
          '**Estructura orientada a la conversión**: un mensaje claro en la primera pantalla, beneficios, pruebas de confianza y una sola llamada a la acción.',
          '**Formulario o botón de contacto** (también por WhatsApp) que te llega directamente.',
          '**Carga rápida**: código ligero e imágenes optimizadas, importante si pagas por anuncios.',
          '**Analítica** para saber cuántas visitas se convierten en contactos.',
        ],
      },
      {
        p: 'Puedes ver el servicio completo en [diseño de landing pages](/landing-pages/), y las partes que no pueden faltar en [qué debe tener una landing page](/blog/que-debe-tener-una-landing-page/).',
      },
      {
        cta: {
          title: '¿Quieres un precio cerrado para tu landing?',
          text: 'Cuéntame qué quieres conseguir y te paso una propuesta con precio y plazo, sin compromiso.',
        },
      },
      { h2: 'Qué hace que el precio suba' },
      {
        ul: [
          '**Textos**: si los aportas tú o hay que escribirlos desde cero.',
          '**Secciones y contenido**: no es lo mismo una página corta para un evento que una larga para vender un servicio caro.',
          '**Integraciones**: conectar el formulario con tu CRM, tu herramienta de email marketing o un sistema de pago.',
          '**Varias versiones**: por ejemplo, una por campaña o por tipo de cliente.',
          '**Plazos urgentes**.',
        ],
      },
      { h2: 'Gastos aparte' },
      {
        ul: [
          '**Dominio y hosting**, si la landing no va dentro de una web que ya tienes.',
          '**Publicidad**: si vas a hacer anuncios en Google o en redes, el presupuesto de la campaña se paga aparte, directamente a la plataforma.',
        ],
      },
      { h2: '¿Landing page o web completa?' },
      {
        p: 'Si lo que necesitas es presentar todo tu negocio y aparecer en Google por varios servicios, quizá te conviene más una web corporativa (desde 249 €). Lo explico en [landing page o web corporativa: ¿cuál necesitas?](/blog/landing-page-o-web-corporativa/), y tienes todos mis precios en [cuánto cuesta una página web](/blog/cuanto-cuesta-una-pagina-web-en-sevilla/).',
      },
    ],
  },
  {
    slug: 'por-que-mi-web-no-aparece-en-google',
    path: '/blog/por-que-mi-web-no-aparece-en-google/',
    title: '¿Por qué mi web no aparece en Google? 9 causas habituales y cómo solucionarlas',
    seo: {
      title: '¿Por qué mi web no aparece en Google? 9 causas',
      description:
        'Si tu web no aparece en Google, casi siempre es por una de estas causas: no está indexada, bloquea a Google, depende de JavaScript o es lenta.',
    },
    excerpt:
      'Las causas técnicas y de contenido más habituales por las que una web no sale en Google, cómo comprobar cada una y qué hacer para solucionarlo.',
    datePublished: '2026-10-05',
    dateModified: '2026-11-04',
    readingMinutes: 7,
    blocks: [
      {
        p: 'Es una de las preguntas que más me hacen: «tengo web desde hace meses y no aparece en Google ni buscando el nombre de mi negocio». La buena noticia es que casi siempre tiene explicación, y muchas veces es un problema técnico que se arregla en poco tiempo. Estas son las causas más habituales, de la más grave a la más sutil.',
      },
      { h2: 'Primero, comprueba si Google conoce tu web' },
      {
        p: 'Escribe en Google **site:tudominio.com** (con tu dominio, sin espacios). Si no aparece ningún resultado, Google no tiene ninguna página de tu web en su índice y el problema es de indexación. Si aparecen páginas pero no te encuentran por las búsquedas que te interesan, el problema es de posicionamiento. Son dos cosas distintas y se arreglan de forma diferente.',
      },
      { h2: '1. La web es nueva y Google aún no la ha rastreado' },
      {
        p: 'Una web recién publicada puede tardar desde unos días hasta varias semanas en aparecer. Para acelerarlo, da de alta tu web en **Google Search Console**, envía el sitemap (normalmente tudominio.com/sitemap.xml) y solicita la indexación de la portada.',
      },
      { h2: '2. Algo le está diciendo a Google que no la indexe' },
      {
        p: 'Es más común de lo que parece, sobre todo en webs que se desarrollaron en una dirección de pruebas. Revisa estos tres puntos:',
      },
      {
        ul: [
          'Una etiqueta **noindex** en el código de las páginas (en WordPress, la casilla «Disuadir a los motores de búsqueda» en Ajustes → Lectura).',
          'Un archivo **robots.txt** que bloquea todo el sitio con «Disallow: /».',
          'Una contraseña o un modo de mantenimiento que impide el acceso a los buscadores.',
        ],
      },
      { h2: '3. El contenido solo existe después de ejecutar JavaScript' },
      {
        p: 'Muchas webs modernas hechas con React, Vue o similares envían al navegador una página vacía y la rellenan con JavaScript. Google puede ejecutarlo, pero más tarde y no siempre bien; y los buscadores con inteligencia artificial, como ChatGPT o Perplexity, directamente no lo ejecutan. Para comprobarlo, haz clic derecho en tu web, elige **Ver código fuente** y busca tus textos. Si no están, tu web necesita pre-renderizado o renderizado en servidor. Es exactamente lo que tuve que corregir en mi propia web.',
      },
      { h2: '4. Errores que confunden a Google' },
      {
        ul: [
          '**Páginas inexistentes que no devuelven error 404**, sino la portada. Google lo interpreta como contenido duplicado.',
          '**Versiones duplicadas** de la web: con y sin www, o con http y https, sin redirigir a una sola.',
          '**Etiquetas canonical** mal configuradas que apuntan todas a la portada, haciendo que Google ignore el resto de páginas.',
        ],
      },
      { h2: '5. Todas las páginas tienen el mismo título' },
      {
        p: 'El título de cada página (la línea azul que aparece en Google) es una de las señales más importantes. Si todas tus páginas se llaman igual, o el título no contiene lo que la gente busca, Google no sabrá para qué búsquedas mostrarte. Un buen título dice qué ofreces y dónde: «Fisioterapia deportiva en Sevilla | Nombre de la clínica» funciona mucho mejor que «Inicio».',
      },
      { h2: '6. La web no responde a lo que busca la gente' },
      {
        p: 'Puedes tener una web técnicamente perfecta y no aparecer porque no habla de lo que tus clientes escriben en Google. Si ofreces cinco servicios y todos están resumidos en una sola página, solo podrás competir por una búsqueda. Lo habitual es dedicar **una página a cada servicio importante**, con su propio título y contenido útil.',
      },
      {
        cta: {
          title: '¿Prefieres que revise tu web yo?',
          text: 'Te digo qué está frenando tu web en Google y cómo arreglarlo, en lenguaje claro.',
        },
      },
      { h2: '7. Es lenta, sobre todo en el móvil' },
      {
        p: 'Google usa la versión móvil de tu web para decidir cómo posicionarla, y la velocidad forma parte de la experiencia que evalúa. La causa más habitual de lentitud son las imágenes: fotos de varios megas mostradas en un hueco pequeño. Convertirlas a formatos como WebP y redimensionarlas suele reducir su peso más de un 90 %.',
      },
      { h2: '8. Nadie enlaza a tu web' },
      {
        p: 'Los enlaces desde otras webs son una señal de confianza. Para un negocio local no hace falta nada sofisticado: tu ficha de Google Business, directorios de tu sector, asociaciones a las que perteneces, proveedores o clientes que puedan mencionarte.',
      },
      { h2: '9. Tu negocio no tiene ficha de Google Business' },
      {
        p: 'Si tu cliente busca «servicio + Sevilla», lo primero que ve muchas veces es el mapa con tres negocios. Esos resultados salen de **Google Business Profile**, no de tu web. Crear y completar la ficha, con categorías correctas, fotos, horario y reseñas, es de lo más rentable que puede hacer un negocio local. Lo explico en [qué debe tener la web de un negocio local](/blog/que-debe-tener-la-web-de-un-negocio-local/).',
      },
      { h2: '¿Y ahora qué?' },
      {
        p: 'Si has encontrado alguna de estas causas en tu web, ya sabes por dónde empezar. Si prefieres que la revise yo, en el servicio de [SEO técnico](/seo-sevilla/) hago una auditoría completa, te explico qué falla en lenguaje claro y, si quieres, lo arreglo.',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google Search Central: cómo funciona la Búsqueda de Google](https://developers.google.com/search/docs/fundamentals/how-search-works?hl=es)',
          '[Ayuda de Search Console: herramienta de inspección de URLs](https://support.google.com/webmasters/answer/9012289?hl=es)',
          '[Google Search Central: guía de SEO para principiantes](https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'landing-page-o-web-corporativa',
    path: '/blog/landing-page-o-web-corporativa/',
    title: 'Landing page o web corporativa: ¿qué necesita tu negocio?',
    seo: {
      title: 'Landing page o web corporativa: ¿cuál necesitas?',
      description:
        'Diferencias entre una landing page y una web corporativa, cuándo conviene cada una y por qué muchas veces lo mejor es combinarlas.',
    },
    excerpt:
      'Qué es cada una, para qué sirve, cuándo te conviene y por qué muchas veces la respuesta es «las dos, pero no a la vez».',
    datePublished: '2026-10-05',
    dateModified: '2026-11-16',
    readingMinutes: 5,
    blocks: [
      {
        p: 'Antes de pedir presupuesto para una web conviene tener clara una decisión: ¿necesitas una web corporativa completa o una landing page? No es una cuestión de precio, sino de objetivo. Elegir mal significa pagar por algo que no hace lo que necesitas.',
      },
      { h2: 'Qué es una web corporativa' },
      {
        p: 'Es la web «de toda la vida» de un negocio: varias páginas que presentan quién eres, qué servicios ofreces, tu trabajo, cómo contactarte y, a menudo, un blog. Su objetivo es **dar confianza y ser encontrada**: que alguien que te busca en Google, o que te conoce por otra vía, encuentre todo lo que necesita para decidirse.',
      },
      {
        ul: [
          'Tiene **varias páginas**, normalmente una por servicio importante.',
          'Sirve para **posicionar en Google** por distintas búsquedas.',
          'Acompaña al negocio durante años y crece con él.',
        ],
      },
      { h2: 'Qué es una landing page' },
      {
        p: 'Es una sola página diseñada para **una única acción**: pedir presupuesto, reservar una cita, apuntarse a un evento o comprar un producto. Elimina todo lo que distrae (menús, enlaces a otras secciones) y concentra el mensaje en convencer y convertir.',
      },
      {
        ul: [
          'Tiene **un solo objetivo** y una sola llamada a la acción, repetida.',
          'Suele recibir tráfico de **anuncios, redes sociales o email**, no tanto de búsquedas en Google.',
          'Puede ser temporal (una campaña) o permanente (un servicio estrella).',
        ],
      },
      { h2: 'Cuándo te conviene cada una' },
      { h3: 'Te conviene una web corporativa si…' },
      {
        ul: [
          'Ofreces **varios servicios** y quieres que te encuentren por cada uno.',
          'Tus clientes **comparan antes de decidir** y necesitan ver experiencia, trabajos y confianza.',
          'Quieres que la web sea tu **carta de presentación** a largo plazo.',
        ],
      },
      { h3: 'Te conviene una landing page si…' },
      {
        ul: [
          'Vas a hacer **publicidad pagada** y necesitas una página que convierta ese tráfico.',
          'Quieres **validar un producto o servicio** nuevo antes de invertir más.',
          'Tienes un **lanzamiento o evento** con fecha.',
          'Vendes **un único producto** y todo gira alrededor de él.',
        ],
      },
      { h2: 'La opción que más recomiendo: combinarlas' },
      {
        p: 'En la práctica, muchos negocios terminan necesitando las dos cosas: una web corporativa que posiciona y da confianza, y landing pages específicas para cada campaña. Si el presupuesto es ajustado, mi consejo suele ser este:',
      },
      {
        ul: [
          'Si tu cliente llega sobre todo **buscando en Google**, empieza por una web corporativa bien hecha.',
          'Si vas a invertir en **anuncios desde el primer día**, empieza por una landing y amplía después.',
        ],
      },
      {
        p: 'Puedes ver en qué consiste cada servicio en [páginas web para empresas](/paginas-web-empresas-sevilla/) y [landing pages](/landing-pages/), y qué debe llevar una landing para funcionar en [qué debe tener una landing page](/blog/que-debe-tener-una-landing-page/). Y si sigues con dudas, [escríbeme](/contacto/): te digo cuál encaja con tu caso, aunque al final no trabajemos juntos.',
      },
    ],
  },
  {
    slug: 'que-debe-tener-la-web-de-un-negocio-local',
    path: '/blog/que-debe-tener-la-web-de-un-negocio-local/',
    title: 'Qué debe tener la web de un negocio local en 2026 (checklist)',
    seo: {
      title: 'Qué debe tener la web de un negocio local (checklist)',
      description:
        'Checklist para la web de un negocio local: contacto visible, una página por servicio, velocidad en móvil, SEO local, reseñas y textos legales.',
    },
    excerpt:
      'Una lista práctica para revisar tu web: lo que tus clientes esperan encontrar, lo que necesita Google y lo que exige la ley.',
    datePublished: '2026-10-05',
    dateModified: '2026-11-04',
    readingMinutes: 6,
    blocks: [
      {
        p: 'Una clínica, una academia, un taller o un restaurante no necesitan la misma web que una gran empresa, pero sí comparten una lista de imprescindibles. Esta es la que uso cuando reviso la web de un negocio local. Puedes ir marcando lo que ya tienes.',
      },
      { h2: '1. Lo que el cliente necesita ver en segundos' },
      {
        ul: [
          '**Qué haces y dónde**, en la primera pantalla y sin adornos: «Clínica dental en Triana», no «Tu sonrisa, nuestra pasión».',
          '**Cómo contactarte**: teléfono que se pueda pulsar desde el móvil, WhatsApp si lo usas, email y formulario.',
          '**Dirección, horario y mapa**, si atiendes en un local.',
          '**Precios o, al menos, «desde»**. No tienen que ser exactos, pero ayudan a filtrar y generan confianza.',
          '**Pruebas de confianza**: reseñas, fotos reales del equipo y del local, trabajos realizados.',
        ],
      },
      { h2: '2. Lo que necesita Google' },
      {
        ul: [
          '**Una página por cada servicio importante**, con un título que diga el servicio y la ciudad.',
          '**Títulos y descripciones únicos** en cada página.',
          '**Datos estructurados** de negocio local (LocalBusiness), con el mismo nombre, dirección y teléfono que en tu ficha de Google.',
          '**Sitemap** enviado a Google Search Console y errores revisados de vez en cuando.',
          '**HTTPS** y una sola versión de la web (con o sin www, pero no las dos).',
        ],
      },
      {
        p: 'Si tu web no aparece cuando te buscan, en [este artículo](/blog/por-que-mi-web-no-aparece-en-google/) repaso las causas más habituales.',
      },
      { h2: '3. Velocidad y móvil' },
      {
        p: 'La mayoría de búsquedas locales se hacen desde el móvil, muchas veces con prisa y con mala cobertura. Tu web debe cargar rápido, leerse sin hacer zoom y tener los botones al alcance del pulgar. Revisa sobre todo el peso de las imágenes: es la causa número uno de webs lentas.',
      },
      {
        cta: {
          title: '¿Tu web no cumple la lista?',
          text: 'Cuéntame qué tienes ahora y te digo qué le falta para conseguir más clientes.',
        },
      },
      { h2: '4. Google Business Profile y reseñas' },
      {
        p: 'Para búsquedas como «fisioterapeuta Sevilla» o «academia de inglés cerca de mí», Google muestra primero un mapa con tres negocios. Esos resultados dependen de tu **ficha de Google Business**: categoría principal correcta, horario, fotos, servicios y, sobre todo, **reseñas**. Pide reseña a tus clientes satisfechos de forma sistemática y responde a todas, también a las negativas.',
      },
      { h2: '5. Lo que exige la ley en España' },
      {
        ul: [
          '**Aviso legal** con tus datos identificativos (LSSI).',
          '**Política de privacidad** si recoges datos personales, por ejemplo en un formulario (RGPD).',
          '**Política de cookies y banner de consentimiento** si usas cookies de analítica o publicidad, que no deben activarse hasta que el visitante acepte.',
        ],
      },
      { h2: '6. Medir para mejorar' },
      {
        p: 'Instala una herramienta de analítica (Google Analytics u otra respetuosa con la privacidad) y revisa al menos una vez al mes cuántas visitas recibes, desde dónde llegan y cuántas terminan en contacto. Sin datos, cualquier decisión sobre la web es una suposición.',
      },
      { h2: '¿Te falta algo de la lista?' },
      {
        p: 'Si has marcado menos de la mitad, tu web probablemente te esté haciendo perder clientes. Puedo ayudarte tanto a [diseñar una web nueva](/paginas-web-empresas-sevilla/) como a [mejorar la que ya tienes](/seo-sevilla/).',
      },
      { h2: 'Fuentes oficiales' },
      {
        ul: [
          '[Google: consejos para mejorar el posicionamiento local](https://support.google.com/business/answer/7091?hl=es)',
          '[Google Search Central: indexación centrada en móviles](https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing?hl=es)',
          '[Google Search Central: Métricas web principales](https://developers.google.com/search/docs/appearance/core-web-vitals?hl=es)',
          '[Google Search Central: datos estructurados de empresa local](https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=es)',
        ],
      },
    ],
  },
  {
    slug: 'cuanto-cuesta-una-pagina-web-en-sevilla',
    path: '/blog/cuanto-cuesta-una-pagina-web-en-sevilla/',
    title: '¿Cuánto cuesta una página web en Sevilla? Precios 2026',
    seo: {
      title: '¿Cuánto cuesta una página web en Sevilla? Precios 2026',
      description:
        'Cuánto cuesta una página web: landing page desde 199 €, web corporativa desde 249 €, tienda online desde 299 €. Qué influye en el precio.',
    },
    excerpt:
      'Mis precios de partida para landing pages, webs corporativas, tiendas online, software a medida y automatizaciones, qué hace que suban y cómo funciona el mantenimiento.',
    datePublished: '2026-10-05',
    readingMinutes: 5,
    blocks: [
      {
        p: '«¿Cuánto cuesta una web?» es como preguntar cuánto cuesta un coche: depende. Pero eso no ayuda a nadie a decidir, así que aquí tienes mis precios de partida, qué incluye cada uno y qué hace que un proyecto cueste más o menos.',
      },
      { h2: 'Mis precios de partida' },
      {
        ul: [
          '[Landing page](/landing-pages/): desde **199 €**.',
          '[Web corporativa](/paginas-web-empresas-sevilla/): desde **249 €**.',
          '[Tienda online](/diseno-tiendas-online-sevilla/): desde **299 €**.',
          '[Software a medida](/software-a-medida/): desde **99 €**. Si buscas un sistema de citas ya hecho, mira [AppointDate](/AppointDate/).',
          '**Automatizaciones** (tareas repetitivas, conexiones entre herramientas, avisos automáticos…): desde **79 €**.',
          '[Auditoría SEO](/seo-sevilla/): desde **99 €**, y plan SEO mensual desde **149 €/mes**.',
        ],
      },
      {
        note: 'Todos los precios son en euros. Son precios de partida: el precio final depende de lo que necesite tu proyecto, y siempre te lo doy cerrado en la propuesta antes de empezar.',
      },
      { h2: 'Cómo funciona el mantenimiento' },
      {
        p: 'Cada proyecto lleva su **cuota mensual de mantenimiento**: desde **40 €/mes** para una landing page, desde **49 €/mes** para una web corporativa y desde **69 €/mes** para una tienda online o un software a medida. No hay una tarifa única porque cada mantenimiento es un mundo; en la propuesta te detallo qué cubre la cuota de tu proyecto. Lo explico con más detalle en [cuánto cuesta mantener una página web al mes](/blog/cuanto-cuesta-mantener-una-pagina-web/).',
      },
      { h2: 'Precio de una página web en Sevilla' },
      {
        p: 'Si tu negocio está en Sevilla o alrededores, los precios son los mismos: **web corporativa desde 249 €**, **landing page desde 199 €** y **tienda online desde 299 €**. La diferencia es que, si lo prefieres, podemos vernos en persona para hablar del proyecto. Puedes ver qué incluye una web en [páginas web para empresas en Sevilla](/paginas-web-empresas-sevilla/), y si dudas entre un profesional independiente y una empresa, en [diseñador web freelance o agencia en Sevilla](/blog/disenador-web-freelance-o-agencia-en-sevilla/).',
      },
      { h2: 'Qué hace que el precio suba' },
      {
        ul: [
          '**Número de páginas** y cuánto contenido hay que preparar.',
          '**Funcionalidades**: reservas, pagos, áreas privadas o integraciones con otros programas.',
          '**Textos e imágenes**: si los aportas tú o hay que crearlos.',
          '**Diseño**: cuántas secciones distintas hay que diseñar desde cero.',
          '**Plazos**: un proyecto urgente requiere reorganizar el resto del trabajo.',
        ],
      },
      {
        cta: {
          title: '¿Quieres un precio cerrado para tu proyecto?',
          text: 'Cuéntame qué necesitas y te paso una propuesta con precio y plazo, sin compromiso.',
        },
      },
      { h2: 'Cómo pedir presupuesto de una página web' },
      {
        p: 'Para darte un presupuesto cerrado necesito saber poco: a qué se dedica tu negocio, cuántas páginas o secciones imaginas, si tienes textos, fotos y logotipo, si necesitas algo especial (reservas, pagos, área privada) y para cuándo la quieres. Con eso te paso una propuesta con precio y plazo. Puedes [pedírmelo aquí](/contacto/) o por WhatsApp.',
      },
      { h2: 'Gastos aparte' },
      {
        ul: [
          '**Dominio**: unos 10–20 € al año para un .com o .es.',
          '**Hosting**: desde unos pocos euros al mes para una web pequeña. Si aún no lo tienes, te ayudo a contratarlo.',
        ],
      },
      { h2: 'Qué preguntar antes de contratar una web' },
      {
        p: 'Compares con quien compares, pregunta siempre qué incluye exactamente el precio, si el dominio y la web quedan a tu nombre, si la web se entrega preparada para Google o solo «publicada», y qué pasa si en el futuro quieres cambiar de proveedor. Si te interesa saber qué debería incluir, lo tienes en [qué debe tener la web de un negocio local](/blog/que-debe-tener-la-web-de-un-negocio-local/).',
      },
      {
        p: 'Si quieres un precio cerrado para tu caso, [cuéntame tu proyecto](/contacto/) y te paso una propuesta sin compromiso.',
      },
    ],
  },
]
