import "./TarjetaEvento.css";

function TarjetaEvento(props) {
  return (
    <button
      type="button"
      className="tarjeta-evento"
      onClick={props.seleccionar}
      aria-label={`Abrir información de ${props.titulo}`}
    >
      <div
        className={`poster-evento ${props.estilo}`}
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(7, 19, 42, 0.45), rgba(20, 15, 35, 0.35)), url(${props.imagen})`
        }}
      >
        <span>{props.categoria}</span>
        <strong>{props.titulo}</strong>
        <small>{props.fecha}</small>
        <span className="poster-flecha">↗</span>
      </div>

      <div className="contenido-tarjeta">
        <h3>{props.titulo}</h3>
        <p>{props.lugar} · {props.ciudad}</p>
        <div className="pie-tarjeta">
          <strong>Desde S/ {props.precio}</strong>
          <span>Selecciona la tarjeta para ingresar</span>
        </div>
      </div>
    </button>
  );
}

export default TarjetaEvento;
