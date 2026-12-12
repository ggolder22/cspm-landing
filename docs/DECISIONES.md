# REGISTRO DE DECISIONES Y LIMITACIONES

| # | Decisión | Alternativa descartada | Motivo |
|---|---|---|---|
| D1 | Mantener Eleventy + Nunjucks | Migrar a Next.js/Astro con TypeScript | Funciona en Vercel, cero JS de framework, Decap CMS operativo. Migrar no aporta valor comercial y agrega riesgo |
| D2 | Contenido en `_data/*.js` + páginas paginadas | Una página escrita a mano por servicio/sector | Consistencia, menos errores, alta de un sector = un objeto |
| D3 | Sin TypeScript ni bundler | Toolchain TS | El JS es pequeño; la lógica crítica (`calc.js`, validación) está cubierta por pruebas |
| D4 | Retirar el toggle ES/EN | Mantenerlo | Traducía por JS (no indexable), duplicaba mantenimiento en 43 páginas. `legacy/js/i18n.js` se conserva |
| D5 | Home y estilos anteriores a `legacy/` (excluido del build) | Borrarlos | Instrucción de no eliminar recursos originales |
| D6 | Retirar métricas sin respaldo (94 %, −1,5 t, etc.) y reemplazar "certificación" por "clasificación técnica documentada" | Mantenerlas | Restricción del brief; riesgo legal y reputacional ante clientes industriales |
| D7 | Herramientas sin factores precargados | Incluir factores "típicos" | No hay base validada; un factor equivocado en un sitio de consultoría daña credibilidad. El usuario carga factor y fuente |
| D8 | Medidas combinadas en secuencia; fracciones excluyentes en materiales; reúso tras eficiencia en agua | Sumar porcentajes | Evitar doble contabilización |
| D9 | Simulador de materiales sin "CO₂ evitado" | Calcularlo | Requiere escenario de referencia; mezclarlo con inventarios contradice GHG Protocol |
| D10 | Formulario con Resend vía `fetch` y 503 honesto | Servicio de formularios de terceros; simular éxito | Sin dependencias, datos bajo control, el usuario nunca cree que envió algo que no llegó |
| D11 | Playfair Display retirado; DM Sans 700 para títulos | Mantener serif editorial | Estética de ingeniería; una familia menos |
| D12 | Verde como acción/acento; grafito como base oscura | Fondos verdes | Brief: evitar exceso de verde ecológico genérico |
| D13 | CSP estricta excepto `/admin/` | CSP global | Decap usa unpkg y scripts inline |
| D14 | FAQPage solo en `/preguntas-frecuentes/` | También en la home | Evitar marcado duplicado |
| D15 | Voseo rioplatense en toda la web | "Usted" | Continuidad con la voz de la marca existente |
| D16 | No se nombran empresas mineras ni clientes | — | Restricción del brief |
| D17 | Documentación en `docs/` | Raíz del repo | Orden; `docs/` excluido del build |

## Limitaciones conocidas
- El límite de frecuencia del formulario es por instancia serverless (best-effort).
- Las 12 páginas de sector comparten estructura; sin casos reales su diferenciación es moderada. Priorizar contenido propio en minería, proveedores mineros, construcción e industria.
- Environmental BIM se presenta como metodología en validación: la página no puede mostrar resultados hasta que exista un piloto.
- No se pudo consultar Search Console (credencial local ausente).
- No se ejecutaron Lighthouse ni axe (sin dependencias nuevas).
