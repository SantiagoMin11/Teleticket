import { useEffect, useState } from "react";
import TarjetaEvento from "../components/TarjetaEvento";
import "./PaginaInicio.css";

function PaginaInicio({ eventos, abrirEvento, categoriaActiva = "TODOS", filtrarEventos = () => {} }) {
  const [indice, setIndice] = useState(0);
  const destacados = categoriaActiva === "TODOS" ? eventos : eventos.filter(e => {
    const c = e.categoria.toUpperCase();
    if (categoriaActiva === "CONCIERTO") return c.includes("CONCIERTO");
    if (categoriaActiva === "TEATRO") return c.includes("TEATRO");
    if (categoriaActiva === "DEPORTE") return c.includes("DEPORTE");
    return true;
  });
  useEffect(() => { setIndice(0); }, [categoriaActiva]);
  useEffect(() => {
    if (!destacados.length) return;
    const id = window.setInterval(() => setIndice(i => (i + 1) % destacados.length), 5000);
    return () => window.clearInterval(id);
  }, [destacados.length, categoriaActiva]);
  if (!destacados.length) return <main className="pagina-inicio"><p>No hay eventos en esta categoría.</p></main>;
  const principal = destacados[indice % destacados.length];
  const mover = delta => setIndice(i => (i + delta + destacados.length) % destacados.length);
  return (
    <main className="pagina-inicio">
      <section className="hero-inicio" style={{backgroundImage:`linear-gradient(90deg,rgba(4,10,25,.9),rgba(4,10,25,.2)),url(${principal.imagen})`,backgroundSize:"cover",backgroundPosition:"center"}}>
        <button type="button" className="carrusel-flecha izquierda" aria-label="Evento anterior" onClick={()=>mover(-1)}>‹</button>
        <div className="hero-texto" key={principal.id}>
          <span className="hero-etiqueta">EVENTOS DESTACADOS · {principal.categoria}</span>
          <h1>{principal.nombre}</h1><h2>{principal.fecha}</h2>
          <p>{principal.descripcion}</p>
          <div className="hero-detalles"><span>{principal.hora}</span><i></i><span>{principal.lugar} · {principal.ciudad}</span></div>
          <button type="button" className="boton-principal" onClick={()=>abrirEvento(principal)}>Comprar entradas　›</button>
        </div>
        <button type="button" className="carrusel-flecha derecha" aria-label="Siguiente evento" onClick={()=>mover(1)}>›</button>
        <div className="carrusel-puntos">{destacados.map((e,i)=><button key={e.id} aria-label={`Ver ${e.nombre}`} aria-pressed={i===indice} className={i===indice?"activo":""} onClick={()=>setIndice(i)} />)}</div>
      </section>
      <section className="seccion-eventos" id="eventos">
        <div className="titulo-seccion"><div><span>ENCUENTRA TU PRÓXIMA EXPERIENCIA</span><h2>{categoriaActiva==="TODOS"?"Eventos destacados":`Eventos: ${categoriaActiva.toLowerCase()}`}</h2></div><p>Selecciona un evento para conocer más detalles.</p></div>
        <div className="filtros-inicio">{[["TODOS","Todos"],["CONCIERTO","Conciertos"],["TEATRO","Teatro"],["DEPORTE","Deportes"]].map(([v,l])=><button type="button" className={categoriaActiva===v?"activo":""} key={v} onClick={()=>filtrarEventos(v)}>{l}</button>)}</div>
        <div className="rejilla-eventos">{destacados.map(evento=><TarjetaEvento key={evento.id} imagen={evento.imagen} categoria={evento.categoria} titulo={evento.nombre} fecha={evento.fecha} lugar={evento.lugar} ciudad={evento.ciudad} precio={Math.min(...Object.values(evento.precios))} estilo={evento.estilo} seleccionar={()=>abrirEvento(evento)}/>)}</div>
      </section>
      <section className="franja-compra"><div><span>COMPRA FÁCIL Y SEGURA</span><h2>Tu próximo recuerdo comienza aquí.</h2><p>Elige tu evento, selecciona tus asientos y disfruta el espectáculo.</p></div><button type="button" onClick={()=>filtrarEventos("TODOS")}>Explorar eventos　›</button></section>
      <footer className="pie-pagina"><strong>teleticket<span>.</span></strong><small>© 2026 Teleticket · Prototipo académico de rediseño</small></footer>
    </main>
  );
}
export default PaginaInicio;
