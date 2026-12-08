import "./PaginaEvento.css";

function PaginaEvento({ evento, zona, setZona, cantidad, setCantidad, continuar, volverInicio }) {
  const zonas = [
    { nombre: "Premium", descripcion: "Frente al escenario", color: "#ed174c" },
    { nombre: "Platino", descripcion: "Ubicación preferencial", color: "#9b65db" },
    { nombre: "General", descripcion: "Acceso general", color: "#aeb4c3" }
  ];

  return (
    <main className="contenedor pagina-evento">
      <button type="button" className="enlace-volver" onClick={volverInicio}>‹ Volver a eventos</button>

      <section className="evento-resumen panel">
        <div
              className={`evento-imagen ${evento.estilo}`}
              style={{
                backgroundImage: `linear-gradient(135deg, rgba(7, 19, 42, 0.45), rgba(20, 15, 35, 0.35)), url(${evento.imagen})`
              }}
            >
          <span>{evento.categoria}</span>
          <strong>{evento.nombre}</strong>
        </div>
        <div className="evento-resumen-texto">
          <span className="paso-etiqueta">INFORMACIÓN DEL EVENTO</span>
          <h1>{evento.nombre}</h1>
          <p>📍 {evento.lugar} · {evento.ciudad}</p>
          <p>📅 {evento.fechaCompleta} · {evento.hora}</p>
          <p className="estado-venta">● Venta disponible</p>
        </div>
      </section>

      <section className="evento-descripcion">
        <div>
          <h2>Sobre el evento</h2>
          <p>{evento.descripcion}</p>
        </div>
        <div className="dato-recinto">
          <span>RECINTO</span>
          <strong>{evento.lugar}</strong>
          <small>{evento.capacidad}</small>
        </div>
      </section>

      <section className="panel panel-compra-zona">
        <div className="titulo-panel-evento">
          <div>
            <span className="paso-etiqueta">PASO 1</span>
            <h2>Elige tu zona y entradas</h2>
            <p>Selecciona una zona del mapa o escoge una categoría.</p>
          </div>
          <span className="numero-paso">1 DE 4</span>
        </div>

        <div className="contenido-compra-zona">
          <div className="mapa-zonas-contenedor">
            <h3>Distribución del recinto</h3>
            <div className={`mapa-zonas mapa-${evento.tipoMapa}`}>
              <button
                type="button"
                className={`zona-mapa zona-general ${zona === "General" ? "zona-activa" : ""}`}
                onClick={() => setZona("General")}
              >
                GENERAL
              </button>
              <button
                type="button"
                className={`zona-mapa zona-platino ${zona === "Platino" ? "zona-activa" : ""}`}
                onClick={() => setZona("Platino")}
              >
                PLATINO
              </button>
              <button
                type="button"
                className={`zona-mapa zona-premium ${zona === "Premium" ? "zona-activa" : ""}`}
                onClick={() => setZona("Premium")}
              >
                <span>ESCENARIO</span>
                PREMIUM
              </button>
              {evento.tipoMapa === "teatro" && <div className="pasillo-teatro">PASILLO CENTRAL</div>}
              {evento.tipoMapa === "festival" && <div className="barra-festival">ESCENARIO PRINCIPAL</div>}
              {evento.tipoMapa === "arena" && <div className="escenario-arena">DJ STAGE</div>}
            </div>
            <div className="leyenda-zonas">
              {zonas.map((item) => (
                <span key={item.nombre}>
                  <i style={{ background: item.color }}></i>
                  {item.nombre}
                </span>
              ))}
            </div>
          </div>

          <div className="opciones-compra">
            <h3>Tipo de entrada</h3>
            <div className="lista-zonas">
              {zonas.map((item) => (
                <button
                  type="button"
                  key={item.nombre}
                  className={`opcion-zona ${zona === item.nombre ? "seleccionada" : ""}`}
                  onClick={() => setZona(item.nombre)}
                >
                  <i style={{ background: item.color }}></i>
                  <span>
                    <strong>{item.nombre}</strong>
                    <small>{item.descripcion}</small>
                  </span>
                  <b>S/ {evento.precios[item.nombre].toFixed(2)}</b>
                </button>
              ))}
            </div>

            <div className="selector-cantidad">
              <div>
                <strong>Cantidad de entradas</strong>
                <small>Máximo 6 entradas por compra</small>
              </div>
              <div className="control-cantidad">
                <button
                  type="button"
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                  disabled={cantidad === 1}
                >−</button>
                <b>{cantidad}</b>
                <button
                  type="button"
                  onClick={() => setCantidad(Math.min(6, cantidad + 1))}
                  disabled={cantidad === 6}
                >+</button>
              </div>
            </div>

            <div className="subtotal-compra">
              <span>Subtotal ({cantidad} entradas)</span>
              <strong>S/ {(evento.precios[zona] * cantidad).toFixed(2)}</strong>
            </div>

            <button type="button" className="boton-principal boton-continuar" onClick={continuar}>
              Continuar a los asientos　›
            </button>
            <small className="nota-compra">Compra protegida · Prototipo académico</small>
          </div>
        </div>
      </section>
    </main>
  );
}

export default PaginaEvento;
