import "./Encabezado.css";

function Encabezado({ paso, enCompra, abrirLogin, abrirEntradas, volverInicio, filtrarEventos = volverInicio, usuario, cerrarSesion }) {
  const pasos = ["Entradas", "Asientos", "Pago", "Confirmación"];

  return (
    <header className="encabezado">
      <div className="barra-navegacion">
        <button type="button" className="logo-teleticket" onClick={volverInicio}>
          teleticket<span>.</span>
        </button>

        <nav className="menu-navegacion">
          <button type="button" onClick={volverInicio}>Inicio</button>
          <button type="button" onClick={() => filtrarEventos("CONCIERTO")}>Conciertos</button>
          <button type="button" onClick={() => filtrarEventos("TEATRO")}>Teatro</button>
          <button type="button" onClick={() => filtrarEventos("DEPORTE")}>Deportes</button>
        </nav>

        <div className="acciones-navegacion">
          <button type="button" className="boton-mis-entradas" onClick={abrirEntradas}>
            Mis entradas
          </button>
          {usuario ? (
            <button type="button" onClick={cerrarSesion} title="Cerrar sesión">
              Hola, {usuario.nombre} · Salir
            </button>
          ) : (
            <button type="button" onClick={abrirLogin}>Iniciar sesión</button>
          )}
        </div>
      </div>

      {enCompra && (
        <div className="barra-progreso">
          {pasos.map((nombre, indice) => {
            const numero = indice + 1;
            let clase = "progreso-paso";

            if (paso === numero) {
              clase = "progreso-paso activo";
            } else if (paso > numero) {
              clase = "progreso-paso completado";
            }

            return (
              <div className={clase} key={nombre}>
                <b>{numero}</b>
                <span>{nombre}</span>
              </div>
            );
          })}
        </div>
      )}
    </header>
  );
}

export default Encabezado;
