
import "./Footer.css";

function Footer() {
  const grupos = [
    {
      titulo: "Conozcámonos",
      enlaces: ["Sobre Teleticket", "Política de privacidad", "Términos y condiciones", "Revisa tu comprobante", "Código de ética"]
    },
    {
      titulo: "Centro de Ayuda",
      enlaces: ["Soporte Fans", "Derechos ARCO", "Eventos modificados o cancelados"]
    },
    {
      titulo: "Productos y servicios",
      enlaces: ["Puntos de venta y retiro"]
    },
    {
      titulo: "Trabajemos Juntos",
      enlaces: ["¿Tienes un evento?", "Venta empresas", "CTS Eventim"]
    }
  ];

  return (
    <footer className="footer-teleticket">
      <div className="footer-contenido">
        <div className="footer-columnas">
          {grupos.map((grupo) => (
            <section key={grupo.titulo}>
              <h3>{grupo.titulo}</h3>

              {grupo.enlaces.map((enlace) => (
                <button
                  type="button"
                  className="footer-enlace"
                  key={enlace}
                >
                  - {enlace}
                </button>
              ))}
            </section>
          ))}
        </div>

        <div className="footer-sociales">
          <div>
            <h3>Conversemos</h3>
            <div className="footer-iconos" aria-label="Redes sociales">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
              <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok">♪</a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            </div>
          </div>

          <div className="libro-reclamaciones" aria-label="Libro de reclamaciones">
            <strong>Libro de<br />Reclamaciones</strong>
            <span aria-hidden="true">📖</span>
          </div>
        </div>
      </div>

      <div className="footer-base">
        <strong className="footer-logo">TL<span>X</span><i>.</i></strong>
        <div>
          <span>Iniciar sesión</span>
          <b>|</b>
          <span className="footer-bandera">🇵🇪</span>
          <span>ES</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
