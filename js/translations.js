// Translations object
// Keys are referenced from index.html through data-i18n (text) and data-i18n-html (markup) attributes.
const translations = {
  es: {
    // Meta
    "meta.title": "Matías Rodríguez | Senior AI Solutions Engineer · Forward Deployed",
    "meta.description":
      "Matías Rodríguez Cárdenas, Senior AI Solutions Engineer con enfoque forward-deployed: sistemas agénticos, integraciones MCP, Claude Enterprise y evals para llevar la IA empresarial del primer caso de uso a producción con gobernanza.",

    // Navegación
    "nav.about": "Sobre mí",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.skills": "Skills",
    "nav.contact": "Contacto",
    "nav.menu": "Menú",

    // UI
    "ui.prev": "Anterior",
    "ui.next": "Siguiente",
    "ui.hint": "arrastrá, deslizá o usá ← →",
    "ui.scroll": "scroll",

    // Portada
    "cover.owner": "Matías Rodríguez Cárdenas",
    "cover.year": "Portfolio 2026",
    "cover.role1": "Senior AI Solutions Engineer",
    "cover.role2": "Forward Deployed · Agentic AI",
    "cover.note": "bajá — cada capítulo tiene su propia identidad",
    "cover.caption": "Matías R.",
    "cover.place": "Buenos Aires, Argentina · Remoto",

    // Sobre mí
    "about.meta": "Saludos",
    "about.hello": "hola, soy",
    "about.lead":
      "Llevo la IA empresarial del <em>primer caso de uso</em> a <em>producción con gobernanza</em>.",
    "about.p1":
      "Senior AI Solutions Engineer con enfoque forward-deployed: me siento con el negocio, encuentro el flujo que conviene automatizar y entrego el agente, las integraciones y los guardrails para correrlo sobre datos reales.",
    "about.p2":
      "En Northbridge University co-administro Claude Enterprise en 30 sedes: SSO con Entra ID, conectores MCP sobre Microsoft 365, SharePoint y SurveyMonkey, y un Change Advisory Board para cada release de IA.",
    "about.p3":
      "Cinco años de ingeniería en producción (Python, TypeScript, Next.js, FastAPI): no entrego una demo, entrego un sistema con evals, control de accesos y plan de rollback.",
    "about.proof1": "<strong>86%</strong> menos esfuerzo en acreditación",
    "about.proof2": "<strong>30</strong> sedes en Claude Enterprise",
    "about.proof3": "<strong>+400%</strong> de cobertura del tutor IA",
    "about.proof4": "<strong>96%</strong> más rápidas las consultas analíticas",
    "about.location.label": "Ubicación",
    "about.location": "Buenos Aires, Argentina",
    "about.availability.label": "Disponibilidad",
    "about.availability": "Remoto · Tiempo completo",
    "about.languages.label": "Idiomas",
    "about.languages": "Español nativo · Inglés C1",
    "about.cert.label": "Certificación",
    "about.cv": "Descargar CV",
    "about.cv.es": "Español",
    "about.cv.en": "Inglés",
    "about.cv.href": "assets/CV-ES_Ingeniero_IA_FullStack_Matias_Rodriguez.pdf",
    "about.tape1": "Ing. en Sistemas",
    "about.tape2": "Forward Deployed",
    "about.note": "sistemas agénticos, con gobernanza",

    // Experiencia
    "exp.meta": "Experiencia",
    "exp.kicker": "Capítulo 01",
    "exp.title": "Experi<em>encia</em>",
    "exp.lead":
      "Tres empresas, un mismo patrón: acercarme al negocio y entregar IA que sobrevive a producción. Recorré cada una de forma horizontal.",
    "exp.note": "arrastrá →",

    "exp1.kicker": "Experiencia · 01 / 03",
    "exp1.role": "AI Solutions <em>Engineer</em>",
    "exp1.team": "IT Innovation Team",
    "exp1.period": "2026 — Presente",
    "exp1.place": "Remoto",
    "exp1.b1":
      "<strong>Plataforma de IA empresarial.</strong> Co-administro el despliegue de Claude Enterprise en 30 sedes: SSO/SAML con Microsoft Entra ID, políticas de conectores y permisos de herramientas, y 15 Skills propias (las 8 de diseño de cursos pasaron 7 de 7 pruebas de comportamiento). Lidero 2 de las 12 iniciativas estratégicas que sigue la dirección ejecutiva.",
    "exp1.b2":
      "<strong>Capa de integración MCP.</strong> Desarrollé un servidor MCP para SurveyMonkey e integré Microsoft 365 / SharePoint y n8n como conectores gobernados, para que los agentes trabajen con datos institucionales vivos, empezando por dashboards de evaluación de cursos armados a partir de 1.296 respuestas de encuestas.",
    "exp1.b3":
      "<strong>Agentes a escala institucional.</strong> Diseñé los agentes de acreditación Teach-Out sobre 30 sedes, 698 programas y más de 27.000 registros de estudiantes, con aprobación humana en cada etapa. La dirección proyecta <strong>86% menos esfuerzo del personal y una entrega ~85% más rápida</strong> que el proceso manual.",
    "exp1.b4":
      "<strong>Evals y gobernanza de releases.</strong> Goberné la expansión del Bay6 AI Tutor, <strong>con +400% de cobertura de cursos</strong> en releases aprobados por el CAB y <strong>34% de adopción estudiantil</strong>, y pruebo IA de proveedores con más de 120 casos. Mi auditoría de 211 transferencias de un piloto de voz mostró una brecha de completitud de <strong>57% contra 93%</strong> (p&lt;0,001) y que el registro del proveedor subcontaba las derivaciones a admisiones (35,5% registrado contra <strong>52%</strong> real); tras el arreglo, el éxito de las transferencias subió <strong>~15 puntos</strong>.",
    "exp1.b5":
      "<strong>Agentes en producción.</strong> Puse en producción cuatro agentes en Copilot Studio / Power Automate que, según el comité ejecutivo, liberan <strong>la capacidad de ~2 personas a tiempo completo</strong>, y lidero su migración a Claude Agent SDK + Microsoft Graph.",
    "exp1.board": "Capa de conectores MCP",

    "exp2.kicker": "Experiencia · 02 / 03",
    "exp2.role": "Full Stack <em>AI Engineer</em>",
    "exp2.team": "GovTech SaaS",
    "exp2.period": "2025",
    "exp2.place": "Remoto",
    "exp2.b1":
      "<strong>Núcleo generativo.</strong> Desarrollé la integración de IA y el frontend en Next.js / React de un SaaS GovTech que redacta respuestas a licitaciones públicas (RFP), el flujo central del producto.",
    "exp2.b2":
      "<strong>Generación con esquema.</strong> Diseñé pipelines de contenido con Vercel AI SDK y GPT-4 y salidas estructuradas validadas con Zod, para que cada sección generada se valide antes de que la lea una persona.",
    "exp2.b3":
      "<strong>Human in the loop.</strong> Un editor por bloques donde los equipos de propuestas revisan, reescriben y aprueban los borradores de la IA sección por sección: la responsabilidad queda en la persona.",
    "exp2.b4":
      "<strong>Observabilidad de la IA.</strong> Dashboards en tiempo real de la base vectorial y del uso de la IA, que convierten el uso del modelo en números accionables para el negocio.",
    "exp2.board": "RFQ Responder",

    "exp3.kicker": "Experiencia · 03 / 03",
    "exp3.role": "Software <em>Engineer</em>",
    "exp3.team": "Plataforma de datos · IA",
    "exp3.period": "2021 — Presente",
    "exp3.place": "Tandil, Argentina",
    "exp3.b1":
      "<strong>Analítica en lenguaje natural.</strong> Desarrollé cubos-mcp, un servidor MCP (9 tools, 20 tests) para que Claude y otros agentes consulten, expliquen, grafiquen y exporten cubos OLAP en lenguaje natural, con un modo que valida el SQL generado con EXPLAIN antes de ejecutarlo.",
    "exp3.b2":
      "<strong>Motor de cubos.</strong> Ingeniero principal del motor de cubos OLAP: 86% de sus commits desde 2025 y ~60k líneas, con traducción de MDX a SQL, medidas calculadas, esquemas multi-tenant y el ciclo de vida de las vistas materializadas. En el servidor desplegado, una consulta que no terminaba nunca <strong>ahora responde en 4,9 s</strong>.",
    "exp3.b3":
      "<strong>Plataforma de clientes.</strong> Desarrollé Oficina Virtual (Next.js, next-auth) con acceso multi-tenant y SSO hacia Apache Superset propio con roles por tablero; optimicé consultas analíticas <strong>hasta 96% más rápidas</strong> y el parsing de AG Grid un 82%.",
    "exp3.b4":
      "<strong>Entrega.</strong> <strong>Más de 1.200 commits</strong> en cinco repos de producción desde 2025, incluida una app de pedidos para tablets que funciona offline, con 35 tests.",
    "exp3.board": "Consultas analíticas",
    "exp3.stat": "tiempo de consulta",

    // Paneles de marca
    "board.palette": "Paleta",
    "board.type": "Tipografía",
    "board.stack": "Stack",

    // Proyectos
    "proj.meta": "Proyectos",
    "proj.kicker": "Capítulo 02",
    "proj.title": "Proyec<em>tos</em>",
    "proj.lead":
      "Primero, sistemas agénticos. Cada uno está hecho como un proyecto para un cliente: una línea base medida, un sistema que funciona y la evidencia de que se sostiene.",
    "proj.note": "cada uno es un mundo →",
    "proj.code": "Código",
    "proj.demo": "Demo",
    "proj.post": "Post",
    "proj.info": "+ Info",

    "proj1.kicker": "Proyecto · 02 / 06",
    "proj1.tag": "IA empresarial · BI generativa",
    "proj1.title": "Fluent <em>AI</em>",
    "proj1.desc":
      "La pregunta de negocio, con una respuesta gobernada. Fluent permite que ejecutivos no técnicos consulten los datos de la empresa en lenguaje natural (SQL, documentos y gráficos) sin tocar una base de datos ni ver datos que no les corresponden.",
    "proj1.b1":
      "<strong>Orquestación multiagente.</strong> Un orquestador con estado en LangGraph, con checkpoints en Postgres, planifica, escribe SQL, busca en documentos, arma gráficos y se recupera cuando falla una herramienta.",
    "proj1.b2":
      "<strong>Aislamiento por diseño.</strong> Un esquema de PostgreSQL por tenant: aunque el modelo alucine una consulta, solo ve las tablas de ese tenant; el SQL destructivo y los patrones de prompt injection se bloquean antes de llegar al modelo.",
    "proj1.b3":
      "<strong>Tiempo real.</strong> Las respuestas llegan en streaming por Server-Sent Events de FastAPI a Next.js, y cualquier gráfico se puede fijar en un dashboard.",

    "proj2.kicker": "Proyecto · 03 / 06",
    "proj2.tag": "Predictivo + generativo · Pipeline comercial",
    "proj2.title": "Auto<em>Bid</em> AI",
    "proj2.desc":
      "Acelera el pipeline comercial: AutoBid predice la probabilidad de ganar cada licitación, explica por qué y redacta la propuesta con la base de conocimiento de la empresa, para que ventas dedique su tiempo a las licitaciones que puede ganar.",
    "proj2.b1":
      "<strong>Scoring predictivo.</strong> Un modelo Random Forest de probabilidad de éxito con explicaciones SHAP por licitación, defendibles en una revisión del pipeline.",
    "proj2.b2":
      "<strong>Redacción con fuentes.</strong> RAG sobre Pinecone con un namespace por tenant; Presidio anonimiza los datos sensibles antes de que lleguen a un LLM.",
    "proj2.b3":
      "<strong>Se mejora solo.</strong> Airflow reentrena el modelo a medida que entran licitaciones ganadas y perdidas, para que las predicciones sigan al mercado.",

    "proj3.kicker": "Proyecto · 04 / 06",
    "proj3.tag": "RAG · Live Resume",
    "proj3.title": "Asistente <em>Virtual</em>",
    "proj3.desc":
      "Chatbot RAG que permite conversar con mi experiencia profesional en tiempo real. Probalo acá mismo.",
    "proj3.b1":
      "<strong>Live Resume.</strong> Un pipeline en GitHub Actions extrae mi bio desde Google Docs y re-indexa la base vectorial automáticamente.",
    "proj3.b2":
      "<strong>Backend.</strong> FastAPI + LangChain, con respuestas de Gemini por streaming en una sola llamada: <strong>75% menos tiempo de respuesta</strong> con 0,1 vCPU.",
    "proj3.bubble": "¿En qué empresas trabajó Matías?",

    "proj4.kicker": "Proyecto · 05 / 06",
    "proj4.tag": "MLOps end-to-end",
    "proj4.title": "Predictor de <em>Ausencias</em>",
    "proj4.desc":
      "Proyecto Full Stack que predice horas de ausentismo de empleados y gestiona el ciclo de vida completo del dato: ingesta, análisis, re-entrenamiento automático y despliegue.",
    "proj4.note": "fuera de la oficina... ¿cuántas horas?",

    "proj5.kicker": "Proyecto · 06 / 06",
    "proj5.tag": "Data Science · No supervisado",
    "proj5.title": "K-Means <em>Clustering</em>",
    "proj5.desc":
      "App web que agrupa datos con K-Means: subís un CSV, elegís variables y ves los clusters en gráficos interactivos. Detecta el número óptimo de clusters (método del codo) y Gemini les asigna nombres y descripciones accionables.",

    "proj6.kicker": "Proyecto · 01 / 06",
    "proj6.tag": "Proyecto estrella · Confiabilidad de agentes",
    "proj6.title": "Harness <em>Engineering</em>",
    "proj6.desc":
      "Mismo modelo, misma tarea; solo cambia el harness. Ocho experimentos controlados y 48 sesiones de Claude Code que miden qué hace confiables a los agentes de código, para que los equipos dejen de pagar por agentes que dicen “listo” cuando no lo está.",
    "proj6.b1":
      "<strong>Detecta el falso “listo”.</strong> Suites end-to-end ocultas contra la app Electron real detectaron agentes que marcaban 4/4 funcionalidades como hechas con la UI desconectada, algo que ni los tests unitarios ni los reportes de los agentes vieron.",
    "proj6.b2":
      "<strong>Verificación más barata.</strong> La verificación en paralelo con git worktrees fue 34% más rápida, y el mismo harness con Claude Haiku mantuvo 12/12 en la suite oculta con alrededor de un octavo del costo.",
    "proj6.b3":
      "<strong>Human in the loop por diseño.</strong> Un grafo de agentes ejecutable con rollback por capas y aprobación humana; un evaluador independiente subió la calidad juzgada de 3,9 a 4,5. Estudio completo: US$53,86, con todas las transcripciones guardadas.",

    // Próximamente
    "soon.kicker": "Próximamente",
    "soon.badge": "Próximamente",
    "soon.status": "En desarrollo",

    "proj7.tag": "iOS · Marketplace de trueque",
    "proj7.title": "Ron<em>da</em>",
    "proj7.desc":
      "Trueque de barrio, mobile-first. Publicás lo que tenés, decís qué aceptarías a cambio y la app te muestra con quién, cerca, el cambio tiene sentido. La plata y los créditos son el plan B. Lanza en Tandil.",

    "proj8.tag": "iOS · Android · Creatividad con IA",
    "proj8.title": "Lumbre<em>.</em>",
    "proj8.desc":
      "App de creatividad por recombinación. Guardás ideas, la IA las destila en neuronas y cada mañana conecta dos de mundos distintos para que salte una chispa.",

    "proj9.tag": "Finanzas personales · Local-first",
    "proj9.title": "Ze<em>ro</em>",
    "proj9.desc":
      "Finanzas personales con privacidad de verdad: tus datos viven en el teléfono y un asistente que corre en el dispositivo, sin LLMs, convierte lo que escribís en movimientos. Presupuestos, metas, gastos compartidos y sync opcional entre dispositivos.",

    // Skills y formación
    "skills.meta": "Competencias",
    "skills.kicker": "Capítulo 03",
    "skills.title": "Compe<em>tencias</em>",
    "skills.g1": "AI & LLMs",
    "skills.g2": "LLMOps & Gobernanza",
    "skills.g3": "ML & MLOps",
    "skills.g4": "Data & Backend",
    "skills.g5": "Frontend & Cloud",
    "skills.gov1": "Releases con CAB",
    "skills.gov2": "Skills versionadas",
    "skills.gov3": "Guardrails y permisos",
    "skills.gov4": "Evaluación de comportamiento",
    "skills.gov5": "Testing de regresión",

    "bg.meta": "Formación",
    "bg.kicker": "Capítulo 03 · Parte II",
    "bg.title": "Forma<em>ción</em>",
    "bg.lead":
      "Diez instituciones, diez identidades. De la universidad a Anthropic Academy: cada slide adopta la marca de quien certifica.",
    "bg.note": "cada sello, su estilo →",
    "bg.deck": "arrastrá para pasar",
    "bg.deck.aria": "Certificados: arrastrá la carta de arriba o presioná Enter para ver el siguiente",

    "bg1.kicker": "Formación · 01 / 10",
    "bg1.title": "Ingeniería en <em>Sistemas</em>",
    "bg1.tag": "Universidad pública",
    "bg1.kind": "Título de grado",
    "bg1.kind2": "Título de pregrado",
    "bg2.kicker": "Formación · 02 / 10",
    "bg2.title": "Claude, <em>de punta a punta</em>",
    "bg2.g0": "Forward Deployed Engineer",
    "bg2.g1": "Construir con Claude",
    "bg2.g2": "MCP y agentes",
    "bg2.g3": "Producto y adopción",
    "bg2.board": "Path FDE · 17 cursos · Anthropic Academy",
    "bg3.kicker": "Formación · 04 / 10",
    "bg3.title": "IA generativa <em>y agentes</em>",
    "bg3.g1": "Certificados",
    "bg3.g2": "Cursos del certificado profesional · verificables",
    "bg3.board": "9 credenciales · Google",
    "bg4.kicker": "Formación · 05 / 10",
    "bg4.title": "IA <em>agéntica</em>",
    "bg4.desc":
      "Certificación por examen de Oracle: agentes desde cero, LangChain, OpenAI Agents SDK, servidores MCP y agentes en producción con OCI Enterprise AI Agents y Oracle AI Database.",
    "bg4.kind": "Certificación verificada",
    "bg4.valid": "Válida hasta 11/2028",
    "bg5.kicker": "Formación · 06 / 10",
    "bg5.title": "Agentes, <em>desde la base</em>",
    "bg5.desc":
      "Unidad 1 del Agents Course de Hugging Face: qué es un agente, LLMs y chat templates, herramientas, el ciclo Thought–Action–Observation (ReAct) y un primer agente con smolagents.",
    "bg6.kicker": "Formación · 07 / 10",
    "bg6.title": "GenAI en el <em>SDLC</em>",
    "bg6.desc":
      "Seminario sobre IA generativa aplicada al ciclo de vida del software: agentes, MCP, Copilot y Cursor.",
    "bg7.kicker": "Formación · 03 / 10",
    "bg7.title": "Forward Deployed <em>e IA</em>",
    "bg7.desc":
      "Programa AI FDE de Ed Donner (21,5 h): harness engineering, estado durable y human in the loop con LangGraph, evals con Langfuse, gateways MCP y agentes en producción sobre AWS Bedrock AgentCore.",
    "bg8.kicker": "Formación · 08 / 10",
    "bg8.title": "Inglés <em>C1</em>",
    "bg8.desc": "Certificación de inglés de nivel avanzado (C1), alineada al Marco Común Europeo de Referencia.",
    "bg9.kicker": "Formación · 09 / 10",
    "bg9.title": "Inglés <em>B2 First</em>",
    "bg9.desc": "Examen B2 First de Cambridge English, nivel intermedio alto del Marco Común Europeo.",
    "bg10.kicker": "Formación · 10 / 10",
    "bg10.title": "Java <em>Backend</em>",
    "bg10.desc": "Formación en desarrollo backend con Java, dictada por Lamansys en Tandil.",

    "edu1.degree": "Ingeniería en Sistemas",
    "edu2.degree": "Analista Programador Universitario",
    "edu.institution": "UNICEN — Universidad Nacional del Centro de la Provincia de Buenos Aires",
    "cert.sdlc": "Generative AI for SDLC (Agents, MCP, Copilot, Cursor)",
    "cert.fde": "AI FDE: Forward Deployed Engineer & Agentic AI Architect",
    "cert.aieng": "Ingeniero de IA",
    "cert.ds": "Científico de Datos",
    "cert.de": "Ingeniero de Datos",
    "cert.c1": "Inglés — C1 Certificate",
    "cert.b2": "Inglés — B2 First Certificate",
    "cert.java": "Desarrollador Java Backend",
    "cert.angular": "Angular — Desarrollador Web",

    // Contacto
    "contact.meta": "Contacto",
    "contact.title": "Gra<em>cias</em>",
    "contact.lead":
      "¿Tenés una iniciativa de IA que necesita llegar a producción? Contame. Respondo en el día.",
    "contact.note": "hagamos IA que sobreviva a producción",
    "footer.rights": "Todos los derechos reservados.",

    // Chat
    "chat.title": "Asistente de IA",
    "chat.open": "Abrir chat",
    "chat.send": "Enviar mensaje",
    "chat.intro": "¡Hola! Soy un asistente de IA. Preguntame sobre el CV de Matías.",
    "chat.placeholder": "Hacé una pregunta...",
    "chat.error": "Lo siento, ocurrió un error. Intentá de nuevo.",
  },
  en: {
    // Meta
    "meta.title": "Matías Rodríguez | Senior AI Solutions Engineer · Forward Deployed",
    "meta.description":
      "Matías Rodríguez Cárdenas, Senior AI Solutions Engineer working forward-deployed: agentic systems, MCP integrations, Claude Enterprise and evals that take enterprise AI from first use case to governed production.",

    // Navigation
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",
    "nav.menu": "Menu",

    // UI
    "ui.prev": "Previous",
    "ui.next": "Next",
    "ui.hint": "drag, swipe or use ← →",
    "ui.scroll": "scroll",

    // Cover
    "cover.owner": "Matías Rodríguez Cárdenas",
    "cover.year": "Portfolio 2026",
    "cover.role1": "Senior AI Solutions Engineer",
    "cover.role2": "Forward Deployed · Agentic AI",
    "cover.note": "scroll down — every chapter has its own identity",
    "cover.caption": "Matías R.",
    "cover.place": "Buenos Aires, Argentina · Remote",

    // About
    "about.meta": "Greetings",
    "about.hello": "hi, I'm",
    "about.lead":
      "I take enterprise AI from <em>first use case</em> to <em>governed production</em>.",
    "about.p1":
      "Senior AI Solutions Engineer working forward-deployed: I sit with the business, find the workflow worth automating, and ship the agent, the integrations and the guardrails that let it run on real enterprise data.",
    "about.p2":
      "At Northbridge University I co-own a 30-campus Claude Enterprise rollout: SSO through Microsoft Entra ID, an MCP connector layer over Microsoft 365, SharePoint and SurveyMonkey, and a Change Advisory Board gate that every AI release has to pass.",
    "about.p3":
      "Five years of production engineering (Python, TypeScript, Next.js, FastAPI) means I don't hand over a demo. I hand over a system with evals, access control and a rollback plan.",
    "about.proof1": "<strong>86%</strong> less staff effort on accreditation",
    "about.proof2": "<strong>30</strong> campuses on Claude Enterprise",
    "about.proof3": "<strong>+400%</strong> AI tutor course coverage",
    "about.proof4": "<strong>96%</strong> faster analytics queries",
    "about.location.label": "Location",
    "about.location": "Buenos Aires, Argentina",
    "about.availability.label": "Availability",
    "about.availability": "Remote · Full time",
    "about.languages.label": "Languages",
    "about.languages": "Spanish (native) · English C1",
    "about.cert.label": "Certified",
    "about.cv": "Download CV",
    "about.cv.es": "Spanish",
    "about.cv.en": "English",
    "about.cv.href": "assets/CV-EN_AI_Engineer_FullStack_Matias_Rodriguez.pdf",
    "about.tape1": "Systems Engineer",
    "about.tape2": "Forward Deployed",
    "about.note": "agentic systems, governed",

    // Experience
    "exp.meta": "Experience",
    "exp.kicker": "Chapter 01",
    "exp.title": "Experi<em>ence</em>",
    "exp.lead":
      "Three companies, one pattern: get close to the business and ship AI that survives production. Move sideways through each one.",
    "exp.note": "drag →",

    "exp1.kicker": "Experience · 01 / 03",
    "exp1.role": "AI Solutions <em>Engineer</em>",
    "exp1.team": "IT Innovation Team",
    "exp1.period": "2026 — Present",
    "exp1.place": "Remote",
    "exp1.b1":
      "<strong>Enterprise AI platform.</strong> Co-own the Claude Enterprise rollout across 30 campuses: SSO/SAML through Microsoft Entra ID, org-wide connector and tool-permission policies, and 15 custom Skills (the 8 course-design Skills passed 7 of 7 behavioral tests). I lead 2 of the 12 strategic initiatives tracked by the executive team.",
    "exp1.b2":
      "<strong>MCP integration layer.</strong> Built a SurveyMonkey MCP server and wired Microsoft 365 / SharePoint and n8n in as governed connectors, so agents work on live institutional data, starting with course-assessment dashboards drawn from 1,296 survey responses.",
    "exp1.b3":
      "<strong>Agents at institutional scale.</strong> Architected the Teach-Out accreditation agents over 30 campuses, 698 programs and 27,000+ student records, with a human approval gate at every stage. Leadership projects <strong>86% less staff effort and ~85% faster delivery</strong> than the manual process.",
    "exp1.b4":
      "<strong>Evals & release governance.</strong> Governed the Bay6 AI Tutor's expansion, <strong>growing course coverage 400%+</strong> through CAB-gated releases to <strong>34% student adoption</strong>, and test vendor AI with 120+ structured cases. My audit of 211 transfers from a voice-AI pilot exposed a <strong>57% vs 93%</strong> completion gap (p&lt;0.001) and showed the vendor's log undercounted admissions handoffs (35.5% logged vs <strong>52%</strong> actual); after the fix, transfer success rose <strong>~15 points</strong>.",
    "exp1.b5":
      "<strong>Production agents.</strong> Shipped four agents on Copilot Studio / Power Automate that the Executive Committee estimates free up <strong>~2 FTEs of staff capacity</strong>, and lead their migration to the Claude Agent SDK + Microsoft Graph.",
    "exp1.board": "MCP connector layer",

    "exp2.kicker": "Experience · 02 / 03",
    "exp2.role": "Full Stack <em>AI Engineer</em>",
    "exp2.team": "GovTech SaaS",
    "exp2.period": "2025",
    "exp2.place": "Remote",
    "exp2.b1":
      "<strong>Generative core.</strong> Engineered the AI integration and the Next.js / React frontend of a GovTech SaaS that drafts responses to government RFPs, the product's core workflow.",
    "exp2.b2":
      "<strong>Schema-safe generation.</strong> Architected content pipelines on the Vercel AI SDK and GPT-4 with Zod-enforced structured outputs, so every generated section is validated before a person reads it.",
    "exp2.b3":
      "<strong>Human in the loop.</strong> Shipped a block-based editor where proposal teams review, rewrite and approve AI drafts section by section, keeping accountability with the human.",
    "exp2.b4":
      "<strong>AI observability.</strong> Real-time dashboards for vector-store health and AI engagement, turning model usage into numbers the business can act on.",
    "exp2.board": "RFQ Responder",

    "exp3.kicker": "Experience · 03 / 03",
    "exp3.role": "Software <em>Engineer</em>",
    "exp3.team": "Data platform · AI",
    "exp3.period": "2021 — Present",
    "exp3.place": "Tandil, Argentina",
    "exp3.b1":
      "<strong>Natural-language analytics.</strong> Built cubos-mcp, an MCP server (9 tools, 20 tests) that lets Claude and other agents query, explain, chart and export OLAP cubes in plain language, with an EXPLAIN-only mode that checks generated SQL before it runs.",
    "exp3.b2":
      "<strong>Cube engine.</strong> Lead engineer on the OLAP cube engine: 86% of its commits since 2025 and ~60k lines, covering MDX-to-SQL translation, calculated measures, multi-tenant schemas and the materialized-view lifecycle. On the deployed server, a query that never finished <strong>now returns in 4.9 s</strong>.",
    "exp3.b3":
      "<strong>Client platform.</strong> Built Oficina Virtual (Next.js, next-auth) with multi-tenant access and SSO into self-hosted Apache Superset with per-dashboard roles; made analytics queries <strong>up to 96% faster</strong> and AG Grid parsing 82% faster.",
    "exp3.b4":
      "<strong>Delivery.</strong> <strong>1,200+ commits</strong> across five production repos since 2025, including an offline-capable tablet ordering app with 35 tests.",
    "exp3.board": "Analytics queries",
    "exp3.stat": "query time",

    // Brand boards
    "board.palette": "Palette",
    "board.type": "Typeface",
    "board.stack": "Stack",

    // Projects
    "proj.meta": "Projects",
    "proj.kicker": "Chapter 02",
    "proj.title": "Proj<em>ects</em>",
    "proj.lead":
      "Agentic systems first. Each one is built like a client engagement: a measured baseline, a working system and the evidence that it holds up.",
    "proj.note": "each one is its own world →",
    "proj.code": "Code",
    "proj.demo": "Demo",
    "proj.post": "Post",
    "proj.info": "+ Info",

    "proj1.kicker": "Project · 02 / 06",
    "proj1.tag": "Enterprise AI · Generative BI",
    "proj1.title": "Fluent <em>AI</em>",
    "proj1.desc":
      "Ask the business question, get a governed answer. Fluent lets non-technical executives query company data in plain language (SQL, documents and charts) without touching a database or seeing data that isn't theirs.",
    "proj1.b1":
      "<strong>Multi-agent orchestration.</strong> A stateful LangGraph orchestrator with Postgres checkpoints plans the work, writes SQL, searches documents, builds charts and recovers from failed tool calls.",
    "proj1.b2":
      "<strong>Isolation by design.</strong> One PostgreSQL schema per tenant, so even a hallucinated query only sees that tenant's tables; destructive SQL and prompt-injection patterns are blocked before the model runs.",
    "proj1.b3":
      "<strong>Real time.</strong> Answers stream over Server-Sent Events from FastAPI to Next.js, and any chart can be pinned to a live dashboard.",

    "proj2.kicker": "Project · 03 / 06",
    "proj2.tag": "Predictive + generative · Sales pipeline",
    "proj2.title": "Auto<em>Bid</em> AI",
    "proj2.desc":
      "Speeds up the commercial pipeline: AutoBid predicts each tender's odds of winning, explains why, and drafts the proposal from the company's own knowledge base, so sales teams spend their time on bids they can win.",
    "proj2.b1":
      "<strong>Predictive scoring.</strong> A Random Forest win-probability model with SHAP explanations per bid that a sales lead can defend in a pipeline review.",
    "proj2.b2":
      "<strong>Grounded drafting.</strong> RAG over Pinecone with one namespace per tenant; Presidio anonymizes sensitive data before anything reaches an LLM.",
    "proj2.b3":
      "<strong>Self-improving.</strong> Airflow retrains the model as won and lost bids come in, so predictions follow the market instead of going stale.",

    "proj3.kicker": "Project · 04 / 06",
    "proj3.tag": "RAG · Live Resume",
    "proj3.title": "Virtual <em>Assistant</em>",
    "proj3.desc":
      "A RAG chatbot that lets you talk to my professional experience in real time. Try it right here.",
    "proj3.b1":
      "<strong>Live Resume.</strong> A GitHub Actions pipeline pulls my bio from Google Docs and re-indexes the vector store automatically.",
    "proj3.b2":
      "<strong>Backend.</strong> FastAPI + LangChain, streaming Gemini answers from a single call: <strong>75% lower response time</strong> on 0.1 vCPU.",
    "proj3.bubble": "Which companies has Matías worked at?",

    "proj4.kicker": "Project · 05 / 06",
    "proj4.tag": "End-to-end MLOps",
    "proj4.title": "Absence <em>Predictor</em>",
    "proj4.desc":
      "A Full Stack project that predicts employee absenteeism hours and manages the full data lifecycle: ingestion, analysis, automatic retraining and deployment.",
    "proj4.note": "out of office... for how many hours?",

    "proj5.kicker": "Project · 06 / 06",
    "proj5.tag": "Data Science · Unsupervised",
    "proj5.title": "K-Means <em>Clustering</em>",
    "proj5.desc":
      "A web app that clusters data with K-Means: upload a CSV, pick variables and explore clusters on interactive charts. It finds the optimal number of clusters (elbow method) and Gemini gives each segment an actionable name and description.",

    "proj6.kicker": "Project · 01 / 06",
    "proj6.tag": "Flagship · Agent reliability",
    "proj6.title": "Harness <em>Engineering</em>",
    "proj6.desc":
      "Same model, same task; only the harness changes. Eight controlled experiments and 48 Claude Code sessions that measure what actually makes coding agents reliable, so teams stop paying for agents that say “done” when they aren't.",
    "proj6.b1":
      "<strong>Catches false “done”.</strong> Hidden end-to-end suites against the real Electron app caught agents marking 4/4 features complete with the UI disconnected, a failure that both unit tests and the agents' own reports missed.",
    "proj6.b2":
      "<strong>Cheaper verification.</strong> Parallel verification in git worktrees ran 34% faster, and the same harness on Claude Haiku held 12/12 on the hidden suite at about an eighth of the cost.",
    "proj6.b3":
      "<strong>Human in the loop by design.</strong> An executable agent graph with layered rollback and a human approval gate; an independent evaluator lifted judged quality from 3.9 to 4.5. Whole study: US$53.86, every transcript kept.",

    // Coming soon
    "soon.kicker": "Coming soon",
    "soon.badge": "Soon",
    "soon.status": "In development",

    "proj7.tag": "iOS · Barter marketplace",
    "proj7.title": "Ron<em>da</em>",
    "proj7.desc":
      "Neighborhood bartering, mobile-first. You post what you have, say what you'd take in return, and the app shows you who nearby makes the swap worth it. Cash and credits are plan B. Launching in Tandil.",

    "proj8.tag": "iOS · Android · AI creativity",
    "proj8.title": "Lumbre<em>.</em>",
    "proj8.desc":
      "A creativity app built on recombination. You save ideas, AI distills them into neurons, and every morning it connects two from different worlds to strike a spark.",

    "proj9.tag": "Personal finance · Local-first",
    "proj9.title": "Ze<em>ro</em>",
    "proj9.desc":
      "Personal finance with real privacy: your data lives on your phone, and an on-device assistant with no LLM calls turns what you type into transactions. Budgets, goals, shared expenses and optional multi-device sync.",

    // Skills & background
    "skills.meta": "Competences",
    "skills.kicker": "Chapter 03",
    "skills.title": "Compe<em>tences</em>",
    "skills.g1": "AI & LLMs",
    "skills.g2": "LLMOps & Governance",
    "skills.g3": "ML & MLOps",
    "skills.g4": "Data & Backend",
    "skills.g5": "Frontend & Cloud",
    "skills.gov1": "CAB-gated releases",
    "skills.gov2": "Versioned Skills",
    "skills.gov3": "Guardrails & permission scoping",
    "skills.gov4": "Behavioral evaluation",
    "skills.gov5": "Regression testing",

    "bg.meta": "Background",
    "bg.kicker": "Chapter 03 · Part II",
    "bg.title": "Back<em>ground</em>",
    "bg.lead":
      "Ten issuers, ten identities. From university to Anthropic Academy: each slide takes on the brand of whoever certified it.",
    "bg.note": "each seal, its own style →",
    "bg.deck": "drag to flip",
    "bg.deck.aria": "Certificates: drag the top card or press Enter to see the next one",

    "bg1.kicker": "Background · 01 / 10",
    "bg1.title": "Systems <em>Engineering</em>",
    "bg1.tag": "Public university",
    "bg1.kind": "Bachelor's degree",
    "bg1.kind2": "Associate degree",
    "bg2.kicker": "Background · 02 / 10",
    "bg2.title": "Claude, <em>end to end</em>",
    "bg2.g0": "Forward Deployed Engineer",
    "bg2.g1": "Building with Claude",
    "bg2.g2": "MCP & agents",
    "bg2.g3": "Product & adoption",
    "bg2.board": "FDE path · 17 courses · Anthropic Academy",
    "bg3.kicker": "Background · 04 / 10",
    "bg3.title": "Generative AI <em>&amp; agents</em>",
    "bg3.g1": "Certificates",
    "bg3.g2": "Professional certificate courses · verifiable",
    "bg3.board": "9 credentials · Google",
    "bg4.kicker": "Background · 05 / 10",
    "bg4.title": "Agentic <em>AI</em>",
    "bg4.desc":
      "Oracle certification earned by exam: agents from scratch, LangChain, the OpenAI Agents SDK, MCP servers, and agents in production with OCI Enterprise AI Agents and Oracle AI Database.",
    "bg4.kind": "Verified certification",
    "bg4.valid": "Valid until 11/2028",
    "bg5.kicker": "Background · 06 / 10",
    "bg5.title": "Agents, <em>from the ground up</em>",
    "bg5.desc":
      "Unit 1 of the Hugging Face Agents Course: what an agent is, LLMs and chat templates, tools, the Thought–Action–Observation cycle (ReAct), and a first agent built with smolagents.",
    "bg6.kicker": "Background · 07 / 10",
    "bg6.title": "GenAI across the <em>SDLC</em>",
    "bg6.desc":
      "Seminar on generative AI applied to the software lifecycle: agents, MCP, Copilot and Cursor.",
    "bg7.kicker": "Background · 03 / 10",
    "bg7.title": "Forward Deployed <em>&amp; AI</em>",
    "bg7.desc":
      "Ed Donner's AI FDE program (21.5 h): harness engineering, durable state and human in the loop with LangGraph, evals with Langfuse, MCP gateways and agents in production on AWS Bedrock AgentCore.",
    "bg8.kicker": "Background · 08 / 10",
    "bg8.title": "English <em>C1</em>",
    "bg8.desc": "Advanced-level (C1) English certification, aligned with the Common European Framework of Reference.",
    "bg9.kicker": "Background · 09 / 10",
    "bg9.title": "English <em>B2 First</em>",
    "bg9.desc": "Cambridge English B2 First exam, upper-intermediate on the Common European Framework.",
    "bg10.kicker": "Background · 10 / 10",
    "bg10.title": "Java <em>Backend</em>",
    "bg10.desc": "Java backend development training, delivered by Lamansys in Tandil.",

    "edu1.degree": "Systems Engineering",
    "edu2.degree": "University Programming Analyst",
    "edu.institution": "UNICEN — National University of the Center of the Province of Buenos Aires",
    "cert.sdlc": "Generative AI for SDLC (Agents, MCP, Copilot, Cursor)",
    "cert.fde": "AI FDE: Forward Deployed Engineer & Agentic AI Architect",
    "cert.aieng": "AI Engineer",
    "cert.ds": "Data Scientist",
    "cert.de": "Data Engineer",
    "cert.c1": "English — C1 Certificate",
    "cert.b2": "English — B2 First Certificate",
    "cert.java": "Java Backend Developer",
    "cert.angular": "Angular — Web Developer",

    // Contact
    "contact.meta": "Contact",
    "contact.title": "Thank <em>you</em>",
    "contact.lead":
      "Have an AI initiative that needs to reach production? Tell me about it. I reply within a day.",
    "contact.note": "let's ship AI that survives production",
    "footer.rights": "All rights reserved.",

    // Chat
    "chat.title": "AI Assistant",
    "chat.open": "Open chat",
    "chat.send": "Send message",
    "chat.intro": "Hi! I'm an AI assistant. Ask me about Matías' resume.",
    "chat.placeholder": "Ask a question...",
    "chat.error": "Sorry, an error occurred. Please try again.",
  },
};
