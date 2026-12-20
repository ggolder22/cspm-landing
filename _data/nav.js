module.exports = {
  main: [
    { label: "Inicio", url: "/" },
    { label: "Nosotros", url: "/nosotros/" },
    {
      label: "Soluciones", url: "/soluciones/",
      children: [
        { label: "Consulting", url: "/soluciones/consulting/" },
        { label: "Carbon & Water", url: "/soluciones/carbon-water/" },
        { label: "Circular", url: "/soluciones/circular/" },
        { label: "Engineering", url: "/soluciones/engineering/" },
        { label: "Servicios prioritarios", url: "/servicios/" }
      ]
    },
    { label: "Environmental BIM", url: "/environmental-bim/" },
    { label: "Industrias", url: "/industrias/" },
    { label: "Proyectos", url: "/proyectos/" },
    { label: "Herramientas", url: "/herramientas/" },
    { label: "Recursos", url: "/recursos/" }
  ],
  cta: { label: "Solicitar reunión", url: "/contacto/" },
  portal: { label: "Portal clientes", url: "https://app.cspm.com.ar/clientes" }
};
