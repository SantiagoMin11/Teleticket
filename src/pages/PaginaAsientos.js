import "./PaginaAsientos.css";

function PaginaAsientos({ evento, zona, cantidad, asientos, setAsientos, volver, continuar, segundosRestantes = 600, errorReserva = "" }) {
  const ocupados = ["A-3", "A-8", "B-5", "C-2", "D-9", "E-4", "F-7", "G-3", "H-10", "VIP-4", "VIP-8", "PRE-4", "PRE-11", "PLA-6", "PLA-15", "GEN-8", "GEN-19"] ;

  function zonaPermitida(id) {
    if (evento.tipoMapa !== "festival") return true;
    const prefijo = id.split("-")[0];
    const prefijoPorZona = { Premium: "VIP", Platino: "PLA", General: "GEN" };
    return prefijo === prefijoPorZona[zona];
  }

  function seleccionarAsiento(id) {
    if (ocupados.includes(id) || !zonaPermitida(id)) return;

    if (asientos.includes(id)) {
      setAsientos(asientos.filter((asiento) => asiento !== id));
      return;
    }

    if (asientos.length < cantidad) {
      setAsientos([...asientos, id]);
    }
  }

  function claseAsiento(id) {
    if (ocupados.includes(id)) return "asiento ocupado";
    if (!zonaPermitida(id)) return "asiento bloqueado-zona";
    if (asientos.includes(id)) return "asiento seleccionado";
    return "asiento disponible";
  }

  function crearAsiento(id, texto = "") {
    return (
      <button
        type="button"
        key={id}
        className={claseAsiento(id)}
        disabled={ocupados.includes(id) || !zonaPermitida(id)}
        onClick={() => seleccionarAsiento(id)}
        aria-label={`Asiento ${id}`}
        title={`Asiento ${id}`}
      >
        {texto}
      </button>
    );
  }

  function mapaEstadio() {
    const filas = ["A", "B", "C", "D", "E", "F", "G", "H"];

    return (
      <div className="plano-estadio">
        <div className="escenario-estadio">ESCENARIO</div>
        <div className="campo-estadio">
          <span>CAMPO</span>
          <div className="campo-asientos">
            {Array.from({ length: 30 }, (_, indice) => crearAsiento(`CAM-${indice + 1}`))}
          </div>
        </div>
        <div className="tribunas-estadio">
          {filas.map((fila, indice) => (
            <div className={`fila-estadio fila-estadio-${indice}`} key={fila}>
              <b>{fila}</b>
              {Array.from({ length: 12 }, (_, numero) =>
                crearAsiento(`${fila}-${numero + 1}`, numero + 1)
              )}
              <b>{fila}</b>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function mapaFestival() {
    return (
      <div className="plano-festival">
        <div className="tarima-festival">ESCENARIO PRINCIPAL</div>
        <div className="zonas-festival">
          <div className="bloque-festival premium-festival">
            <strong>PREMIUM</strong>
            <div className="grupo-asientos">
              {Array.from({ length: 16 }, (_, indice) => crearAsiento(`VIP-${indice + 1}`))}
            </div>
          </div>
          <div className="bloque-festival platino-festival">
            <strong>PLATINO</strong>
            <div className="grupo-asientos">
              {Array.from({ length: 24 }, (_, indice) => crearAsiento(`PLA-${indice + 1}`))}
            </div>
          </div>
          <div className="bloque-festival general-festival">
            <strong>GENERAL · CAMPO LIBRE</strong>
            <div className="grupo-asientos">
              {Array.from({ length: 24 }, (_, indice) => crearAsiento(`GEN-${indice + 1}`))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function mapaArena() {
    const sectores = [
      { nombre: "LATERAL IZQUIERDO", prefijo: "LI", cantidad: 8 },
      { nombre: "CENTRAL", prefijo: "CE", cantidad: 10 },
      { nombre: "LATERAL DERECHO", prefijo: "LD", cantidad: 8 }
    ];

    return (
      <div className="plano-arena">
        <div className="escenario-arena-asientos">DJ STAGE</div>
        <div className="pista-arena">
          <span>PISTA PRINCIPAL</span>
          <div className="pista-puntos">
            {Array.from({ length: 18 }, (_, indice) => crearAsiento(`PI-${indice + 1}`))}
          </div>
        </div>
        <div className="sectores-arena">
          {sectores.map((sector) => (
            <div className="sector-arena" key={sector.prefijo}>
              <strong>{sector.nombre}</strong>
              <div>
                {Array.from({ length: sector.cantidad }, (_, indice) =>
                  crearAsiento(`${sector.prefijo}-${indice + 1}`)
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function mapaTeatro() {
    const filas = [
      { letra: "A", espacios: 10 },
      { letra: "B", espacios: 12 },
      { letra: "C", espacios: 14 },
      { letra: "D", espacios: 14 },
      { letra: "E", espacios: 16 },
      { letra: "F", espacios: 16 }
    ];

    return (
      <div className="plano-teatro">
        <div className="escenario-teatro">ESCENARIO</div>
        <div className="butacas-teatro">
          {filas.map((fila) => (
            <div className="fila-butacas" key={fila.letra}>
              <b>{fila.letra}</b>
              {Array.from({ length: fila.espacios }, (_, indice) =>
                crearAsiento(`${fila.letra}-${indice + 1}`, indice + 1)
              )}
              <b>{fila.letra}</b>
            </div>
          ))}
        </div>
        <div className="pasillo-teatro-asientos">PASILLO CENTRAL</div>
      </div>
    );
  }

  function mapaKarolG() {
    let prefijo = "PLA";
    let tituloZona = "PLATINO";
    let colorZona = "#9b65db";
    let filas = 4;
    let porFila = 8;

    if (zona === "Premium") {
      prefijo = "PRE";
      tituloZona = "PREMIUM";
      colorZona = "#ed174c";
      filas = 3;
      porFila = 8;
    } else if (zona === "General") {
      prefijo = "GEN";
      tituloZona = "GENERAL";
      colorZona = "#aeb4c3";
      filas = 5;
      porFila = 10;
    }

    return (
      <div className="plano-karol">
        <div className="escenario-karol">ESCENARIO</div>
        <div className="zona-karol-elegida" style={{ borderColor: colorZona }}>
          <strong style={{ color: colorZona }}>{tituloZona}</strong>
          <p>Elige tus asientos en esta zona</p>
          {Array.from({ length: filas }, (_, fila) => (
            <div className="fila-karol" key={fila}>
              <span>F{fila + 1}</span>
              {Array.from({ length: porFila }, (_, numero) => {
                const id = prefijo + "-" + (fila * porFila + numero + 1);
                return crearAsiento(id, numero + 1);
              })}
              <span>F{fila + 1}</span>
            </div>
          ))}
        </div>
        <small className="nota-zona-karol">
          Estás seleccionando lugares de la zona {tituloZona}. Para cambiar de zona, vuelve al paso anterior.
        </small>
      </div>
    );
  }

  function renderizarMapa() {
    if (evento.id === 4) return mapaKarolG();
    if (evento.tipoMapa === "festival") return mapaFestival();
    if (evento.tipoMapa === "arena") return mapaArena();
    if (evento.tipoMapa === "teatro") return mapaTeatro();
    return mapaEstadio();
  }

  return (
    <main className="contenedor pagina-asientos">
      <div className="encabezado-pagina">
        <div>
          <span className="paso-etiqueta">{evento.nombre}</span>
          <h1>Selecciona tus asientos</h1>
          <p>{evento.lugar} · Zona {zona}</p>
        </div>
        <span className="numero-paso">PASO 2 DE 4</span>
      </div>

      <section className="panel panel-mapa-asientos">
        <div className="aviso-reserva" role="status">
          <strong>Tiempo para completar tu compra: {String(Math.floor(segundosRestantes / 60)).padStart(2, "0")}:{String(segundosRestantes % 60).padStart(2, "0")}</strong>
          <span>Tu selección se mantiene temporalmente durante 10 minutos.</span>
        </div>
        {errorReserva && <p className="mensaje-asientos">{errorReserva}</p>}
        <div className="resumen-asientos">
          <div>
            <small>UBICACIÓN ELEGIDA</small>
            <h2>{zona}</h2>
          </div>
          <strong>{asientos.length} de {cantidad} seleccionados</strong>
        </div>

        {renderizarMapa()}

        <div className="leyenda-asientos">
          <span><i className="leyenda-disponible"></i>Disponible</span>
          <span><i className="leyenda-seleccionado"></i>Seleccionado</span>
          <span><i className="leyenda-ocupado"></i>Ocupado</span>
        </div>

        {asientos.length !== cantidad && (
          <p className="mensaje-asientos">
            Selecciona {cantidad - asientos.length} asiento(s) más para continuar.
          </p>
        )}

        <div className="acciones-asientos">
          <button type="button" className="boton-secundario" onClick={volver}>
            ‹ Volver a entradas
          </button>
          <button
            type="button"
            className="boton-principal"
            disabled={asientos.length !== cantidad}
            onClick={continuar}
          >
            Continuar al pago　›
          </button>
        </div>
      </section>
    </main>
  );
}

export default PaginaAsientos;
