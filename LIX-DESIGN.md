Lix Design v1.7 — Edición as-built
One design language for every Lixby experience.

> Este documento describe el diseño REAL implementado en lixby.es y en los 24 locales. Los valores de las secciones normativas son los que están en el CSS/HTML publicado. Las desviaciones, riesgos y componentes no implementados se agrupan en «Deuda y estado real», no se presentan como valores alternativos.

Fuentes de verdad
Los 24 archivos <locale>/style.css son idénticos por hash SHA256 completo; es/ se usa como muestra representativa.
Los componentes se verifican en es/index.html, es/shop.html, es/about/index.html, es/cuenta/index.html, es/comunidad/ y es/comprar-cascos/.
y/style.css es un artefacto legacy (paleta y tipografía distintas): queda fuera del sistema documentado.
Los archivos raíz globalheader.css, globalfooter.css y localnav.css (y sus copias por idioma) están vacíos: no son CSS compartido real.
Este archivo en la raíz es el único documento canónico; los 24 <locale>/LIX-DESIGN.md siguen en v1.6 y son traducciones pendientes de sincronización.

Filosofía
Lix Design es el sistema de diseño oficial del ecosistema Lixby.
La identidad visual se basa en cinco pilares:
Minimalismo
Liquid Glass
Azul Lixby
Fondos Aurora
Espacios amplios
Una interfaz de Lix Design debe transmitir:
Calma. Claridad. Tecnología. Fluidez. Calidad premium.

Principios
Consistencia: los mismos patrones funcionan igual en todas las experiencias.
Simplicidad: solo existe lo necesario; nada decorativo sin propósito.
Rapidez: las interacciones deben sentirse inmediatas.
Fluidez: las transiciones conectan estados sin romper la experiencia.
Accesibilidad: WCAG 2.1 AA como objetivo; estado real detallado más abajo.
Continuidad: el usuario nunca debe sentirse perdido.
Elegancia: cada detalle debe transmitir calidad premium.


======================================================================
1. COLOR SYSTEM (valores reales de :root)
======================================================================

Token CSS
Valor
Uso
--lix-blue
#0F3DFF
Azul Lixby oficial
--primary
#0F3DFF
Color principal, CTA, foco de enlaces, iconos activos
--primary-hover
#3462FF
Hover de CTA y enlaces
--primary-pressed
#113EFF
Estado pressed
--primary-disabled
#B4CAFB
Botones desactivados
--primary-2
#16A7FF
Segundo color del degradado y acentos Aurora
--bg
#F6F8FB
Fondo principal
--surface
#FFFFFF
Superficies
--text / --text-primary
#131A28
Texto principal
--muted / --text-secondary
#697380
Texto secundario
--line-subtle
rgba(15, 61, 255, 0.08)
Separadores tenues
--line
#DBE3EF
Borde estándar
--line-strong
#B2B8BE
Bordes enfáticos
--color-blue
var(--primary)
Alias
--color-white
#FFFFFF
Alias
--color-gray-50
#F8FAFC
Alias de apoyo
--color-gray-200
#E5E7EB
Alias de apoyo
--color-gray-300
#D1D5DB
Alias de apoyo
--color-gray-600
#4B5563
Alias de apoyo
--color-gray-700
#374151
Alias de apoyo

Azules reales adicionales
#2D7BFF no aparece como hex en CSS/HTML de los 24 locales; sobrevive dentro de rgba(45,123,255,...) en el halo de foco global.
#0B5FFF aparece en el badge «Nuevo» documentado en v1.6 y en artefactos legacy de checkout; no es un token de :root.
#3284FF y #3298FF no están implementados.

Degradados reales
Botones .btn-primary/.btn-solid: linear-gradient(135deg, var(--primary) 0%, var(--primary-2) 100%) → #0F3DFF → #16A7FF.
Hover: #3462FF → #16A7FF.
Pressed: #113EFF → #16A7FF.
Barra de progreso: linear-gradient(90deg, var(--primary), var(--primary-2)).
CTA hardcodeados en HTML de apps/products/lixsafe: linear-gradient(120deg, #0F3DFF, #16A7FF).

Backgrounds
Token
Valor
Uso
Background Primary
#F6F8FB
Fondo global
Background Blue
#B2C8FC
Aurora
Background Light
#C9E3FC
Aurora
Background Soft
#CFE9FC
Aurora

Aurora real
El body aplica dos radial gradients:
radial-gradient(circle at 15% 10%, rgba(22, 167, 255, 0.12), transparent 40%)
radial-gradient(circle at 85% 20%, rgba(15, 61, 255, 0.12), transparent 36%)
sobre var(--bg), sin repeat, background-size: cover.
Orbs: cinco círculos de 360 px con blur(48px), colores rgba(15,61,255,.22/.16) y rgba(22,167,255,.18/.2/.14), animación drift infinita de 9, 10, 11, 12 y 13 segundos con var(--ease-lix).

Footer real
El footer principal es oscuro, no usa los tokens claros definidos:
.footer: background #0F172A, color #E5E7EB, padding 58px 0 26px.
Títulos #FFFFFF, enlaces #C9D2DF, hover #FFFFFF, texto inferior #94A3B8.
.footer-mega: fondo #F3F4F6, color #0F172A, borde #E5E7EB, enlaces #1F2937, meta/bottom #4B5563.
Tokens definidos pero sin consumo confirmado: --footer-bg #EEF2F7, --text-brand-strong #061438, --text-brand-mid #5F6B7A, --text-brand-soft #8A94A6.

Semantic colors reales (literales, sin tokens CSS)
Estado
Texto
Fondo
Borde
Error
#B91C1C
#FEF2F2
#FECACA
Success
#047857
#ECFDF5
#A7F3D0
Info
#1D4ED8
#EFF6FF
#BFDBFE
Warning
Sin paleta implementada; solo existe la variante documentada en v1.6.
Se usan en .form-error, community toast (data-variant), auth-status y mensajes de cuenta.
Comunidad añade estado busy con color var(--primary) en .comment-composer-status y #lx-composer p[role=alert][data-state=busy].
Cuenta usa .status-msg con verde #15803D, rojo #B91C1C y azul #2563EB.
Estos valores son literales por página/componente; no hay tokens semánticos en :root.

Contraste medido (WCAG 2.1)
Par
Ratio
Estado real
#131A28 sobre #F6F8FB
16.37:1
Cumple
#697380 sobre #F6F8FB
4.52:1
Cumple texto normal
#697380 sobre #FFFFFF
4.81:1
Cumple
Blanco sobre #0F3DFF
6.71:1
Cumple
Blanco sobre #3462FF
4.84:1
Cumple
Blanco sobre #16A7FF
2.62:1
No cumple; el degradado de CTA termina en este color
Focus rgba(45,123,255,.4) sobre blanco
1.66:1
No cumple 3:1 de indicador no textual
#8A94A6 sobre #EEF2F7
2.72:1
No cumple; token definido, no usado en el footer visible
#94A3B8 sobre #0F172A
6.96:1
Cumple en footer real
#C9D2DF sobre #0F172A
11.70:1
Cumple en footer real


======================================================================
2. TYPOGRAPHY (valores reales)
======================================================================

Fuente oficial
Inter. Declarada como --font-family: "Inter", sans-serif y aplicada en body.
La fuente se carga desde Google Fonts en los HTML.
En y/style.css (legacy, fuera del sistema) aparece "Inter", "Manrope", sans-serif.

Pesos reales
Inter se carga con 400;500;600;700;800 en la mayoría de las páginas; es/about/index.html carga 300–800.
400 Regular
500 Medium
600 SemiBold
700 Bold
800 ExtraBold (brand, hero, precios)

Tamaños reales
--font-size-sm 0.9rem
--font-size-lg 1.125rem
--font-size-xl 1.25rem
--font-size-2xl clamp(1.25rem, 2.4vw, 1.6rem)
--font-size-3xl clamp(1.4rem, 2.8vw, 2rem)
--font-size-4xl clamp(1.8rem, 3.2vw, 2.4rem)
--font-size-5xl clamp(2rem, 4.2vw, 3.2rem)
Cuerpo: 16 px / line-height 1.6.
FAQ: pregunta 18 px/600, respuesta 16 px/1.65, subtítulo 14 px.
Hero h1: clamp(2rem, 4.6vw, 3.9rem).
Section h2: clamp(1.6rem, 3vw, 2.4rem).
Nav brand: 1.28rem/800 con letter-spacing -0.03em.
Footer h3: 1rem; footer-mega h3: 1.75rem.
Escala heredada documentada: XS 12, SM 14, MD 16, LG 20, XL 32, 2XL 48, 3XL 64.

Tamaños por debajo de 14 px presentes en la web
12.8 px en chevron y detalles de es/style.css.
11–13 px en es/tienda/index.html, es/cuenta/index.html, es/comprar-cascos/ y es/pages/products/lixbuds-one/.
Estos valores forman parte del estado real y se enumeran como deuda en la sección 6.

Iconografía real
No hay librería externa: se usan SVG inline y PNG.
SVG de navbar: 18 × 18 px, stroke currentColor / #1E293B, stroke-width 2, stroke-linecap/linejoin round, fill none.
Iconos imagen de cesta/cuenta: PNG 16 × 16 px dentro de .nav-icon-link.
Chevron FAQ: SVG 22 × 22 px, color var(--primary).
Orbs y elementos decorativos: aria-hidden en el HTML.


======================================================================
3. SPACING, RADIUS, SHADOWS, MOTION (valores reales)
======================================================================

Espaciado CSS real
--spacing-1 0.25rem
--spacing-2 0.5rem
--spacing-3 0.75rem
--spacing-4 1rem
--spacing-6 1.5rem
--spacing-8 2rem
--spacing-10 2.5rem
--spacing-12 3rem
--spacing-16 4rem
--spacing-20 5rem
--spacing-24 6rem
--space-32 128px (definido, sin uso encontrado)
--spacing-32 8rem (definido, sin uso encontrado)
Escala documentada heredada: 4, 8, 12, 16, 24, 32, 40, 48, 64, 96, 128.

Radius reales
--radius-sm 12px
--radius-md 16px
--radius-lg 20px
--radius-xl 24px
--radius-2xl 28px
Full 9999px / 999px en pills y navbar.
Escala documentada: 8, 12, 16, 20, 24, 28, 32, Full.

Sombras reales
--shadow-card 0 4px 16px rgba(15, 61, 255, 0.08)
--shadow-md 0 12px 28px rgba(15, 61, 255, 0.08)
--shadow-soft 0 20px 50px rgba(15, 61, 255, 0.12)
--shadow-lg 0 20px 50px rgba(15, 61, 255, 0.12)
--shadow-strong 0 30px 70px rgba(15, 61, 255, 0.18)
FAQ cerrada 0 2px 8px rgba(15,61,255,.06); abierta 0 12px 28px rgba(15,61,255,.08).
CTA: 0 12px 24px rgba(15,61,255,.3); hover 0 16px 30px rgba(15,61,255,.38).
Navbar: inset 0 1px 0 rgba(255,255,255,.6), 0 18px 45px rgba(15,61,255,.12); scrolled 0 18px 50px rgba(15,61,255,.18).

Motion real
--ease-lix cubic-bezier(0.22, 1, 0.36, 1)
--transition-fast 150ms var(--ease-lix)
Transiciones UI habituales: 250ms var(--ease-lix).
FAQ: color 200ms ease; max-height 250ms cubic-bezier(.22,1,.36,1).
Navbar: box-shadow y background 250ms; apertura de paneles height 250ms.
Barra de progreso: width 0.1s linear + glow 2.8s infinite.
Orbs: drift 9–13s infinite.
Otras animaciones reales: nav-float-in, nav-link-in, header-reveal, icon-pop, gradient-shift 12s, float-soft 6s, underline-grow, sheen, float.
Duraciones observadas: 150 ms (token fast), 200–250 ms (UI), 350–900 ms (entradas y panel móvil), 2.8 s (progress-glow), 6 s (float), 9–13 s (drift), 12 s (gradient-shift).
Tokens --duration-ambient 6s y --duration-ambient-slow 9s definidos, no aplicados a los orbs.

Elevación real (z-index)
Contenido: base
.nav: 1200
#scroll-progress: 2000
Modales y paneles usan valores propios por página.

Reduced motion implementado
Media query global en los 24 style.css: animation none, transition none, scroll-behavior auto, .reveal visible.
Comunidad también reduce motion en post-card, skeleton y hover de space-card (es/comunidad/comunidad.css:1467-1476).
No cubre motion generado por JS en es/script.js (smooth scroll, parallax, tilt, cursor, Lenis) ni el setInterval de es/main.js.


======================================================================
4. LAYOUT REAL
======================================================================

Contenedores
.container width: min(1120px, 92vw), margin: 0 auto.
.narrow width: min(760px, 92vw), margin: 0 auto.
Tokens definidos, sin consumo como layout principal: --container-content 1280px, --container-compact 768px, --container-standard 1024px, --container-wide 1440px.
El contenedor de la navbar también usa min(1120px, 92vw).

Breakpoints reales
es/style.css: max-width 980px (oculta .nav-links y .nav-panels, activa navegación móvil) y max-width 620px (spacing, tipografía y hero).
es/comunidad/comunidad.css: max-width 900px, 620px y 560px.
Ambos archivos incluyen prefers-reduced-motion: reduce.
No hay media queries en 640/1024/1280 documentadas en v1.6; esos breakpoints son parte de la especificación heredada, no del CSS publicado.

Grids reales
Hero: 1.1fr / 1fr.
Stats: 3 columnas.
Cards: 2 columnas.
Feature: 2 columnas.
Footer y footer-mega: 4 columnas.
Soporte/contacto: 1fr / 1fr.
Cuenta: 280px / 1fr.
A 980 px colapsan a 1 columna y el footer pasa a 2; a 620 px el footer pasa a 1 columna.

Navbar real (LixNavbar Web)
.nav position sticky, top 0, z-index 1200, padding-top 10px.
.nav-container fondo rgba(255,255,255,.72), backdrop-filter blur(30px), borde 1px rgba(255,255,255,.55), radius 999px, padding 6px 14px, min-height 64px, gap 12px.
.nav.nav-scrolled: fondo rgba(255,255,255,.85) y sombra 0 18px 50px rgba(15,61,255,.18).
.nav.nav-open .nav-container: radius 24px.
.nav-links gap 20px; .nav-row gap 24px, min-height 32px.
.nav-icon-button y .nav-icon-link: 32 × 32 px, radius full, borde var(--line), fondo blanco, icono SVG 18 px con stroke 2.
.nav-search: 160 × 32 px, radius full, padding 6px 12px.
.nav-mobile-panel: glass, radius 16px, margin-top 8px, padding 0 16px, altura gobernada por --nav-panel-height 320px.
Con body.nav-open en móvil: navbar blanca fija con z-index 10000, container sin blur/borde/radius y panel fullscreen con transición clip-path circular.
No existe margen superior de 16 px ni max-width 1280 px aplicado a la navbar.

Footer
.footer grid de 4 columnas, gap 22px, padding 58px 0 26px; ver colores en sección 1.
.footer-mega grid de 4 columnas y separadores #D1D5DB.

Grid
No hay sistema de 12 columnas implementado en CSS; los layouts usan flex/grid por componente (por ejemplo hero 1.1fr/0.9fr, tabla comparativa 1fr 1px 1fr).


======================================================================
5. COMPONENTES REALES
======================================================================

Button (.btn)
Altura 48 px, padding 0 24 px, radius 999px, font-size 16 px, font-weight 700.
Transition 250ms var(--ease-lix) sobre transform, box-shadow, background, color y border-color.
Hover: translateY(-2px). Active: scale(0.99).

Primary (.btn-primary / .btn-solid)
Color #FFFFFF, sin borde.
Default: linear-gradient(135deg, #0F3DFF 0%, #16A7FF 100%), sombra 0 12px 24px rgba(15,61,255,.3).
Hover: #3462FF → #16A7FF, sombra 0 16px 30px rgba(15,61,255,.38).
Pressed: #113EFF → #16A7FF.
Disabled ([aria-disabled=true] o .disabled): fondo var(--primary-disabled) #B4CAFB, color blanco, sin sombra, pointer-events none.
.btn.disabled genérico: opacity .6, sin transform ni sombra.

Secondary (.btn-secondary / .btn-outline)
Fondo blanco, texto var(--text), borde 1px var(--line); hover fondo #F6F8FB.
Ghost (.btn-ghost): fondo transparente, texto var(--primary), hover rgba(15,61,255,.08).

Input (.form-group input / textarea)
Ancho 100%, borde 1px var(--line), radius var(--radius-sm) 12px, padding var(--spacing-3) var(--spacing-4) = 12px 16px, font-family inherit.
Textarea: min-height 130px, resize vertical.
Label: font-weight 600, color var(--color-gray-700).
Nav search desktop: 160 × 32 px, radius full, padding 6px 12px, fondo blanco.
Nav search móvil: ancho 100%, radius full, padding 12px 14px 12px 40px, fondo #F3F4F6, weight 600.
Comunidad: inputs/textarea con borde var(--line), radius var(--radius-md) 16px, padding 11px 14px / 12px 16px; focus outline none, borde var(--primary) y box-shadow 0 0 0 3px rgba(45,123,255,.18).
Cuenta: campos borde var(--line), radius 10px, padding 9px 11px, fondo #F8FAFC, color #111827; focus borde var(--primary) y box-shadow 0 0 0 3px rgba(15,61,255,.15).
No hay tokens CSS de focus/error/success para inputs en :root; los estados se resuelven por página.

Liquid Glass real
Fondo rgba(255,255,255,.72), borde 1px rgba(255,255,255,.55), backdrop-filter blur(30px), sombra azul suave.
Se usa en .nav-container, .nav-mobile-panel, product cards, trust cards, service cards y tarjetas de comunidad.
El glass del navbar añade inset 0 1px 0 rgba(255,255,255,.6).

Card
Superficie blanca o glass, radius 20–28 px según variante, sombra --shadow-card, padding 20–30 px según componente.
Hover habitual: translateY(-4px) y sombra --shadow-md.

Product Card real (.product-card)
Fondo rgba(255,255,255,.72), blur 30px, borde 1px rgba(255,255,255,.55), radius 24px, padding 24px.
Sombra: inset 0 1px 0 rgba(255,255,255,.6), var(--shadow-card).
Hover: translateY(-4px) y var(--shadow-md), transición 250ms cubic-bezier(.22,1,.36,1).
Stat Card: mismo glass, radius 24px, padding 20px, sin hover.
Hero/Feature media: glass, radius 24px, padding 20px, sombra 0 20px 50px rgba(15,61,255,.12), gradient-shift 12s.
Glass utilities: .lix-glass (.72 / blur 30 / border .55), .lix-glass-strong (.85 / blur 30 / saturate 160%), .lix-glass-subtle (.45 / blur 20 / border .4).
.card-media: radius var(--radius-lg) 20px, imagen 16/10 cover con hover scale 1.05.
Trust Card: radius 20 px, padding 28 × 24 px, icono 44 × 44 radius 14 px.
Shop Category: radius 20 px, icono 88 × 88 radius 18 px.
Swap media: imágenes absolutas 16/10 con crossfade, dots 8px y activo var(--primary).

FAQ real (LixFAQ)
Contenedor .faq max-width 720px; gap entre items 14px.
.faq-item: fondo blanco, radius 20px, overflow hidden, sombra cerrada 0 2px 8px rgba(15,61,255,.06), abierta 0 12px 28px rgba(15,61,255,.08), transición 250ms.
.faq-question: button full width, text-align left, padding 20px 28px, font-size 18px/600, hover color var(--primary), chevron SVG 22px que rota 180°.
.faq-answer: max-height 0 → altura real, overflow hidden, transición max-height 250ms cubic-bezier(.22,1,.36,1).
.faq-answer-text: padding 14px 28px 24px, font-size 16px, line-height 1.65, color var(--text-secondary).
ARIA presente en centro-ayuda/faq y about; incompleto en es/regalo/index.html.

Sistema FAQ legacy (.faq-item / .faq-question / .faq-answer sin el contenedor .faq)
Convive con el componente anterior en es/style.css:1483-1537.
Item: glass blur 30px, radius 20px, sombra 0 12px 28px rgba(15,61,255,.08), margin-bottom var(--space-6).
Question: padding var(--spacing-6), fondo var(--surface), font-size var(--font-size-lg), weight 700, chevron «▾» que rota 180° con [aria-expanded=true].
Answer: display:none por defecto, padding var(--space-6), fondo rgba(240,245,250,.6), borde superior glass, color var(--muted), line-height 1.8; se muestra con .active { display:block }.
Ambos sistemas son parte del estado real; no se debe asumir que toda la web usa max-height.

Tabs de color
Botones con .active y aria-pressed en es/pages/products/lixbuds-one/.
En es/comprar-cascos/lixbuds-one/ solo .active, sin aria-pressed.

Toast real
#toast en es/cuenta/index.html: role="status", aria-live="polite", duración fija 3600 ms, variantes success/error.
Community toast: data-variant error/success, bordes #FECACA/#A7F3D0 y textos #B91C1C/#047857.
No hay implementación de warning/info ni de las duraciones 3/4/5 s/manual de v1.6.

Auth status real
Info: fondo #EFF6FF, texto #1D4ED8, borde #BFDBFE.
Error: fondo #FEF2F2, texto #B91C1C, borde #FECACA.
Success: fondo #ECFDF5, texto #047857, borde #A7F3D0.

Modal real
Modal de grabado en es/comprar-cascos/lixbuds-one/: Escape, Tab/Shift+Tab confinados, foco inicial y restauración.
sessionsModal en es/cuenta/: abre/cierra por clase y Escape, sin focus trap ni restauración.
Diálogos nativos (<dialog>) en comunidad-client.js y lixsafe.

Chatbot
.es/tienda/index.html: role="dialog" sin aria-modal ni gestión de foco; pills con padding 5px 11px y cierre 2px 4px.

Tablas reales
Cinco <table> nativas en lixsafe, cookies, privacy y producto.
No cumplen LixTable (fila 56 px, radius 24, búsqueda/ordenación/selección/paginación dentro de LixCard).

Utilidades reales
#scroll-progress: barra fija 4 px, ancho según scroll, z-index 2000, glow 2.8s.
.background-orb / .orb-1…5: orbs descritos en Aurora.
LixReveal: .reveal / .reveal.in-view con opacidad y translateY(30px), data-delay.
LixFloatAnimation: flotación de imágenes de producto en hero.

Componentes reales adicionales (presentes en HTML/CSS pero no en la documentación heredada)
Navegación móvil: .nav-mobile-panel con acordeones .nav-mobile-question / .nav-mobile-answer, acciones de cesta y cuenta y overlay fullscreen.
Buscador web: nav-search-toggle, #navSearchForm, .nav-search y página es/buscar/ con resultados, contador, snippets y paginación.
Cesta y checkout: es/cesta/ con cantidades, eliminación, código de regalo, resumen y CTA de pago.
Cuenta completa: layout lateral sticky, loading, avatar, sesiones, 2FA, verificación, pagos y modales.
Comunidad / Lixney beta: feed, espacios, post cards, votos, comentarios, composer, toasts, diálogos, panel de moderación, paginación, búsqueda y filtros.
Cookie banner: barra inferior fija con aceptar/rechazar y botón pill con degradado.
Support FAQ legacy: .support-* y .faq-question[aria-expanded] con .faq-answer.active.
Footer mega: cuadrícula de 4 columnas con #F3F4F6 y separadores #D1D5DB.

Dark mode real
No existe un tema oscuro implementado en la web pública: no hay prefers-color-scheme, data-theme ni conmutador de tema.
Solo aparece un caso puntual: .app-card-media.dark con fondo #061438 en las páginas de apps.
La sección Dark Mode de versiones anteriores es especificación documental, no estado real.

Componentes documentados en versiones anteriores pero NO implementados en la web pública
LixCommandPalette (⌘K / Ctrl+K)
LixNotificationCenter
LixWorkspace, LixExplorer, LixInspector, LixTimeline
LixTable (solo tablas nativas)
LixSkeleton (el JS busca #loadingSkeleton pero no existe en el HTML)
LixNavbar flotante con margen superior 16 px (la web usa navbar sticky)
Sidebar, Command Palette y paneles profesionales quedan como especificación para las apps del ecosistema @lix/design.


======================================================================
6. ACCESIBILIDAD Y DEUDA CONFIRMADA
======================================================================

Estado real de accesibilidad
Focus visible global en los 24 locales:
:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(45,123,255,.4); border-radius: inherit; }
:focus:not(:focus-visible) { outline: none; box-shadow: none; }
Área táctil: comentario y selector global que añade ::after de 44 × 44 a [role="button"], .nav-icon-button, .nav-icon-link y .nav-mobile-close; no hay min-width/min-height global.
Reduced motion: media query global en CSS de los 24 locales; parcial en JS.
ARIA: FAQ correcto en centro-ayuda/about, incompleto en regalo; navbar móvil con aria-controls/aria-expanded; toast de cuenta con role=status; focus trap correcto en el modal de grabado.

Deuda confirmada (no es diseño oficial alternativo, es estado pendiente de corregir)
Ítem
Evidencia
Focus 1.66:1
es/style.css:127 rgba(45,123,255,.4); por debajo de 3:1.
Overrides de foco
es/buscar/index.html:120-125, centro-ayuda:195-199, support:266-284, producto:198-205, error404:233, tienda:1169-1175.
Footer token #8A94A6
Definido en es/style.css:75, no usado en el footer visible; 2.72:1.
Texto #9ca3af
es/tienda/index.html:1168,1178,1374; 2.54:1 sobre blanco.
Placeholder #c4c9d4
es/tienda/index.html:1175; 1.66:1.
Texto rgba(17,19,24,.3)
es/pages/products/lixbuds-one/index.html:1285; 1.94:1.
Blanco 30 % sobre #0b0b0c
es/pages/products/lixbuds-one/index.html:534-536,669-670,703-705; 2.60:1.
Blanco sobre #16A7FF
Degradado de .btn-primary; 2.62:1.
Touch targets
.nav-icon-button/.nav-icon-link 32 × 32; .color-swatch 40 × 40; .buy-pill min-height 38; pills del chatbot y cierre por debajo de 44.
Tabs 40 px
La documentación heredada fija 40 px frente al mínimo 44 px.
Reduced motion JS
es/script.js:88-91,112-117,170-188,289-307,320-332 y es/main.js:182-189 sin guardia.
Modal de sesiones
es/cuenta/index.html:1234 sin focus trap ni restauración.
Menú móvil
es/main.js:56-93 sin Escape ni confinamiento; aria-expanded true en ambos botones.
Chatbot
es/tienda/index.html:1196 role=dialog sin aria-modal.
FAQ incompleto
es/regalo/index.html:869,878,887,896,905 sin aria-controls/role=region.
Tabs de color
es/comprar-cascos/lixbuds-one/index.html:1371-1372 sin aria-pressed.
Toast
Solo success/error y duración fija 3600 ms.
Skeleton
JS huérfano, sin elemento #loadingSkeleton en el HTML.
Tipografía <14 px
172 declaraciones por debajo de 14 px en es/.
Contenedores y motion no consumidos
--container-content, --space-32, --duration-ambient/-slow definidos sin uso.
Navbar spec vs real
Documentación heredada describe navbar flotante con margen 16 px; la web usa sticky top 0 con padding 10 px.
CTA hardcodeados
linear-gradient(120deg,#0F3DFF,#16A7FF) repetido en HTML de apps/products/lixsafe.
Layout
--container-content 1280 px definido; .container real 1120 px.
Artefactos legacy
y/style.css con paleta/sombras/tipografía propias; globalheader/footer/localnav vacíos.
Traducciones
24 LIX-DESIGN.md en v1.6; /ga diverge por 1 byte del resto.
Foco no uniforme
Comunidad usa rgba(45,123,255,.18/.25) en inputs, cuenta rgba(15,61,255,.15/.25) y cesta outline rgba(22,167,255,.35); el global es rgba(45,123,255,.4).
Dos sistemas FAQ
Legacy display:none/.active (es/style.css:1483-1537) y v1.5 max-height/.open (1922-2008) conviven.
Tokens de nav sin definir
.nav-container usa var(--duration-normal,250ms) y var(--ease-default,...) con fallback; no están en :root.
CSS inline extendido
tienda, about, cuenta, buscar, cesta y beta-lixney contienen estilos propios extensos fuera de style.css.
Dark mode
Documentado en v1.4–v1.6, no implementado en la web pública.


======================================================================
7. ARQUITECTURA Y GOBERNANZA
======================================================================

CSS
El sistema se implementa con CSS Variables en 24 archivos style.css idénticos.
Niveles reales: tokens base en :root, alias de color, tokens de componente locales (por ejemplo --nav-panel-height, --radius-xl).
No hay paquete @lix/design publicado en este repositorio; es la arquitectura prevista para React en el ecosistema.
No hay archivo de Figma en el repositorio; la estructura de páginas (Foundations, Tokens, Components, Patterns, Templates, Mobile, Desktop, Dark Mode) es especificación heredada.

Versionado
v1.0, v1.1, v1.2 (históricos)
v1.3 Versión inicial documentada.
v1.4 Reestructuración técnica: tokens, breakpoints, containers, sombras, motion, accesibilidad, componentes de workspace.
v1.5 Estética actual de la web: #0F3DFF, degradado, footer tokenizado, Inter 800, radius 12/16, Motion Ambient.
v1.6 Documentación de componentes web reales: FAQ, navbar web, subnav, heroes, product card, trust card, auth-status, etc.
v1.7 Edición as-built: el documento se alinea al 100 % con el CSS/HTML publicado; las brechas pasan a la sección de deuda.

Reglas de gobernanza derivadas del estado real
Los 24 locales comparten el mismo :root; cualquier cambio visual se replica en los 24 style.css.
Este archivo raíz manda sobre las copias traducidas.
Los componentes documentados como no implementados no se inventan en la web: pertenecen a las apps del ecosistema.
Los valores en deuda se corrigen en la web antes de promoverlos a oficiales.


======================================================================
8. CHECKLIST (alineado al estado real)
======================================================================

Antes de dar por buena una interfaz, verificar:
Usa Inter y los pesos reales (400/500/600/700/800).
Usa #0F3DFF / #3462FF / #113EFF / #16A7FF con los usos de la sección 1.
Respeta .container min(1120px,92vw) y los breakpoints 980/620.
Usa radius 12/16/20/24/28 y sombras con tinte azul.
Mantiene navbar glass sticky, no inventa una navbar flotante.
Incluye los estados reales de botones, inputs, FAQ, toast y auth-status.
Consulta la sección 6 antes de afirmar que cumple WCAG AA.
No introduce nuevos hex/rgba visuales fuera de los tokens documentados.
Marca como «no implementado» cualquier componente de la sección 5 que no exista en el HTML.


======================================================================
9. FIRMA DE LIX DESIGN (estado real)
======================================================================

Inter
Azul Lixby #0F3DFF
Degradado #0F3DFF → #16A7FF en CTA
Fondos Aurora con radial gradients y orbs
Liquid Glass con blur 30 px
Bordes generosos 20–28 px y pills full
Iconos lineales de 2 px, 16–18 px
Espacios amplios
Paneles flotantes con sombras azules
Transiciones de 250 ms con cubic-bezier(0.22, 1, 0.36, 1)
Focus visible azul (estado real documentado en sección 6)
Footer oscuro #0F172A


======================================================================
10. CHANGELOG
======================================================================

v1.7
Edición as-built. El objetivo del documento pasa a ser describir exactamente lo que hace la web.
Se sustituyen las propuestas correctivas de la v1.7 preliminar por los valores reales: foco rgba(45,123,255,.4), footer oscuro #0F172A con token #8A94A6 definido, degradado CTA 135deg/120deg a #16A7FF, .container 1120 px, navbar sticky top 0.
Se documentan como oficiales los tokens reales de :root y los componentes implementados.
Se añade una sección de deuda con evidencia archivo:línea para contraste, foco, touch targets, ARIA, reduced motion JS y componentes no implementados.
Se declara y/style.css y los CSS globales vacíos como artefactos fuera del sistema.
Se documentan los dos sistemas FAQ que conviven, los grids reales, los breakpoints 980/620/900/560, los componentes de cesta/cuenta/comunidad/cookie banner y la ausencia de dark mode real.
Se marcan Command Palette, Notification Center, Workspace/Explorer/Inspector/Timeline, LixTable y LixSkeleton como no implementados en la web pública.
Se establece este archivo como fuente canónica y las 24 copias por idioma como traducciones pendientes de sincronización.

v1.6
Añadida documentación de componentes web reales: LixFAQ, LixNavbar Web, LixProductSubnav, heroes, LixTab, LixProductCard, LixShopCategory, LixTrustCard, LixStatCard, LixTestimonialCard, LixMediaBlock, LixAccountCard, LixThankYouCard, LixAuthStatus, LixStatusDot, LixCompareTable, LixServiceCard, LixDarkSection y LixPageStatus404.
Añadidos Web Utils: LixScrollProgress, LixBackgroundOrb, LixReveal y LixFloatAnimation.

v1.5
Azul Lixby #0F3DFF, hover #3462FF, pressed #113EFF, acento #16A7FF y fondo #F6F8FB.
Degradado oficial en botones primarios, radius 12/16, footer tokenizado, Inter 800 y Motion Ambient.

v1.4
Reestructuración del sistema como documentación técnica: tokens, breakpoints, containers, sombras, motion, accesibilidad y componentes de workspace.

v1.3
Versión inicial del sistema de diseño.


Lix Design v1.7
One design language for every Lixby experience.
Lix Design v1.7 documenta el diseño real de lixby.es: cómo se ve, cómo se comporta y qué queda pendiente.
Calm. Clear. Fluid. Premium. Lixby.
