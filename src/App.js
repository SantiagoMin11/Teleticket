import { useEffect, useState } from "react";
import Encabezado from "./components/Encabezado";
import ModalLogin from "./components/ModalLogin";
import Footer from "./components/Footer";
import PaginaInicio from "./pages/PaginaInicio";
import PaginaEvento from "./pages/PaginaEvento";
import PaginaAsientos from "./pages/PaginaAsientos";
import PaginaPago from "./pages/PaginaPago";
import PaginaVoucher from "./pages/PaginaVoucher";
import "./App.css";

const eventos = [
  {
    id: 1,
    nombre: "Pitbull - I'm Back",
    categoria: "CONCIERTO",
    fecha: "18 DIC 2026",
    fechaCompleta: "Viernes 18 de diciembre de 2026",
    hora: "8:00 p. m.",
    lugar: "Estadio Nacional",
    ciudad: "Lima, Perú",
    descripcion: "Pitbull llega a Lima con un espectáculo lleno de energía, música y sus grandes éxitos. Prepárate para cantar y bailar en una noche inolvidable.",
    imagen: "/img/pitbull.jpg",
    estilo: "poster-pitbull",
    precios: { Premium: 250, Platino: 180, General: 90 },
    tipoMapa: "estadio",
    capacidad: "Tribunas y campo"
  },
  {
    id: 2,
    nombre: "Colombia al Parque",
    categoria: "FESTIVAL",
    fecha: "20 DIC 2026",
    fechaCompleta: "Domingo 20 de diciembre de 2026",
    hora: "4:00 p. m.",
    lugar: "Costa 21",
    ciudad: "San Miguel, Lima",
    descripcion: "Una tarde de música en vivo frente al mar, con artistas invitados, gastronomía y una experiencia al aire libre para compartir.",
    imagen: "/img/colombia-parque.jpg",
    estilo: "poster-colombia",
    precios: { Premium: 220, Platino: 150, General: 75 },
    tipoMapa: "festival",
    capacidad: "Campo abierto"
  },
  {
    id: 3,
    nombre: "Dance Music Fest",
    categoria: "MÚSICA ELECTRÓNICA",
    fecha: "27 DIC 2026",
    fechaCompleta: "Domingo 27 de diciembre de 2026",
    hora: "6:00 p. m.",
    lugar: "Arena 1",
    ciudad: "San Miguel, Lima",
    descripcion: "Los mejores DJ se reúnen en una noche de música electrónica, luces y sonido envolvente junto al circuito de playas.",
    imagen: "/img/dance-fest.jpg",
    estilo: "poster-dance",
    precios: { Premium: 280, Platino: 190, General: 120 },
    tipoMapa: "arena",
    capacidad: "Arena y zona VIP"
  },
  {
    id: 4,
    nombre: "KAROL G",
    categoria: "CONCIERTO",
    fecha: "10 ENE 2027",
    fechaCompleta: "Domingo 10 de enero de 2027",
    hora: "8:30 p. m.",
    lugar: "Estadio San Marcos",
    ciudad: "Cercado de Lima, Perú",
    descripcion: "Una noche para disfrutar los éxitos de Karol G en un concierto espectacular con distintas zonas para vivir el show.",
    imagen: "/img/karol-g.jpg",
    estilo: "poster-karol",
    precios: { Premium: 300, Platino: 210, General: 150 },
    tipoMapa: "estadio",
    capacidad: "Campo y tribunas"
  },
  {
    id: 5,
    nombre: "Stand Up: Noche de Comedia",
    categoria: "TEATRO",
    fecha: "16 ENE 2027",
    fechaCompleta: "Sábado 16 de enero de 2027",
    hora: "7:30 p. m.",
    lugar: "Teatro Canout",
    ciudad: "Miraflores, Lima",
    descripcion: "Una noche de humor en un espacio íntimo. Escoge tus butacas y disfruta del espectáculo desde la ubicación que prefieras.",
    imagen: "/img/stand-up.jpg",
    estilo: "poster-comedia",
    precios: { Premium: 140, Platino: 100, General: 65 },
    tipoMapa: "teatro",
    capacidad: "Butacas numeradas"
  },
  {
    id: 6,
    nombre: "Perú vs. Brasil",
    categoria: "DEPORTE",
    fecha: "22 ENE 2027",
    fechaCompleta: "Viernes 22 de enero de 2027",
    hora: "8:00 p. m.",
    lugar: "Estadio Alejandro Villanueva",
    ciudad: "La Victoria, Lima",
    descripcion: "Vive la emoción del fútbol desde las tribunas. Selecciona tu sector y asegura tu lugar para este encuentro.",
    imagen: "/img/futbol.jpg",
    estilo: "poster-futbol",
    precios: { Premium: 180, Platino: 120, General: 70 },
    tipoMapa: "estadio",
    capacidad: "Tribunas numeradas"
  }
];

function App() {
  const [pagina, setPagina] = useState("inicio");
  const [eventoActual, setEventoActual] = useState(eventos[0]);
  const [zona, setZona] = useState("Platino");
  const [cantidad, setCantidad] = useState(2);
  const [asientos, setAsientos] = useState([]);
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [usuarioActivo, setUsuarioActivo] = useState(null);
  const [mostrarEntradas, setMostrarEntradas] = useState(false);
  const [compraRealizada, setCompraRealizada] = useState(false);
  const [datosComprador, setDatosComprador] = useState({ nombre: "", correo: "" });
  const [venceReserva, setVenceReserva] = useState(null);
  const [segundosRestantes, setSegundosRestantes] = useState(600);
  const [errorReserva, setErrorReserva] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("TODOS");

  // Mantiene la navegación interna sincronizada con las flechas Atrás/Adelante.
  useEffect(() => {
    const paginasValidas = ["inicio", "evento", "asientos", "pago", "voucher"];
    const hashInicial = window.location.hash.replace("#", "");
    const paginaInicial = paginasValidas.includes(hashInicial) ? hashInicial : "inicio";
    setPagina(paginaInicial);
    window.history.replaceState(
      { teleticket: true, pagina: paginaInicial },
      "",
      "#" + paginaInicial
    );

    const manejarHistorial = (event) => {
      const paginaHistorial = event.state?.teleticket && paginasValidas.includes(event.state.pagina)
        ? event.state.pagina
        : (paginasValidas.includes(window.location.hash.replace("#", ""))
            ? window.location.hash.replace("#", "")
            : "inicio");
      setPagina(paginaHistorial);
      window.scrollTo(0, 0);
    };

    window.addEventListener("popstate", manejarHistorial);
    return () => window.removeEventListener("popstate", manejarHistorial);
  }, []);

  useEffect(() => {
    if (!venceReserva || !["asientos", "pago"].includes(pagina)) return;
    const actualizar = () => {
      const restantes = Math.max(0, Math.ceil((venceReserva - Date.now()) / 1000));
      setSegundosRestantes(restantes);
      if (restantes <= 0) {
        setVenceReserva(null);
        setAsientos([]);
        setErrorReserva("Tu reserva venció. Los asientos fueron liberados; vuelve a seleccionarlos.");
        cambiarPagina("asientos");
      }
    };
    actualizar();
    const id = window.setInterval(actualizar, 1000);
    return () => window.clearInterval(id);
  }, [venceReserva, pagina]);

  useEffect(() => {
    if (pagina === "inicio") {
      document.title = "Teleticket | Vive tus eventos";
    } else {
      document.title = eventoActual.nombre + " | Teleticket";
    }
  }, [pagina, eventoActual]);

  function cambiarPagina(nombrePagina) {
    window.history.pushState(
      { teleticket: true, pagina: nombrePagina },
      "",
      "#" + nombrePagina
    );
    setPagina(nombrePagina);
    window.scrollTo(0, 0);
  }

  function abrirEvento(evento) {
    setEventoActual(evento);
    setZona("Platino");
    setCantidad(2);
    setAsientos([]);
    cambiarPagina("evento");
  }

  function volverInicio() {
    cambiarPagina("inicio");
  }

  function irAAsientos() {
    setAsientos([]);
    setErrorReserva("");
    setVenceReserva(Date.now() + 10 * 60 * 1000);
    setSegundosRestantes(600);
    cambiarPagina("asientos");
  }

  function iniciarReserva() {
    if (!venceReserva) {
      setVenceReserva(Date.now() + 10 * 60 * 1000);
      setSegundosRestantes(600);
    }
    setErrorReserva("");
    cambiarPagina("pago");
  }

  function confirmarCompra() {
    if (!venceReserva || Date.now() >= venceReserva) {
      setErrorReserva("La reserva venció. Selecciona nuevamente tus asientos.");
      setAsientos([]);
      setVenceReserva(null);
      cambiarPagina("asientos");
      return;
    }
    setCompraRealizada(true);
    setVenceReserva(null);
    cambiarPagina("voucher");
  }

  function filtrarEventos(categoria) {
    setCategoriaActiva(categoria);
    cambiarPagina("inicio");
  }

  const precio = eventoActual.precios[zona];
  const total = precio * cantidad;
  const pasos = {
    evento: 1,
    asientos: 2,
    pago: 3,
    voucher: 4
  };
  const paso = pasos[pagina] || 0;

  return (
    <div className="App">
      <Encabezado
        paso={paso}
        enCompra={paso > 0}
        abrirLogin={() => setMostrarLogin(true)}
        abrirEntradas={() => setMostrarEntradas(true)}
        volverInicio={volverInicio}
        filtrarEventos={filtrarEventos}
        usuario={usuarioActivo}
        cerrarSesion={() => setUsuarioActivo(null)}
      />

      {pagina === "inicio" && (
        <PaginaInicio eventos={eventos} abrirEvento={abrirEvento} categoriaActiva={categoriaActiva} filtrarEventos={filtrarEventos} />
      )}

      {pagina === "evento" && (
        <PaginaEvento
          evento={eventoActual}
          zona={zona}
          setZona={setZona}
          cantidad={cantidad}
          setCantidad={setCantidad}
          continuar={irAAsientos}
          volverInicio={volverInicio}
        />
      )}

      {pagina === "asientos" && (
        <PaginaAsientos
          evento={eventoActual}
          zona={zona}
          cantidad={cantidad}
          asientos={asientos}
          setAsientos={setAsientos}
          volver={() => cambiarPagina("evento")}
          continuar={iniciarReserva}
          segundosRestantes={segundosRestantes}
          errorReserva={errorReserva}
        />
      )}

      {pagina === "pago" && (
        <PaginaPago
          evento={eventoActual}
          zona={zona}
          cantidad={cantidad}
          asientos={asientos}
          total={total}
          datos={datosComprador}
          setDatos={setDatosComprador}
          volver={() => cambiarPagina("asientos")}
          continuar={confirmarCompra}
          segundosRestantes={segundosRestantes}
          errorReserva={errorReserva}
        />
      )}

      {pagina === "voucher" && (
        <PaginaVoucher
          evento={eventoActual}
          zona={zona}
          cantidad={cantidad}
          asientos={asientos}
          total={total}
          volver={volverInicio}
        />
      )}

      {mostrarLogin && (
        <ModalLogin
          cerrar={() => setMostrarLogin(false)}
          onAuth={(usuario) => {
            setUsuarioActivo(usuario);
            setMostrarLogin(false);
          }}
        />
      )}

      {mostrarEntradas && (
        <div className="fondo-modal" onClick={() => setMostrarEntradas(false)}>
          <section className="modal-login modal-mis-entradas" onClick={(evento) => evento.stopPropagation()}>
            <button
              type="button"
              className="cerrar-modal"
              onClick={() => setMostrarEntradas(false)}
            >
              ×
            </button>
            <div className="logo-modal">teleticket<span>.</span></div>
            <h2>Mis entradas</h2>
            {compraRealizada ? (
              <div className="entrada-guardada">
                <strong>{eventoActual.nombre}</strong>
                <p>{eventoActual.fecha} · {eventoActual.hora}</p>
                <p>{eventoActual.lugar}</p>
                <p>{zona} · {cantidad} entrada(s)</p>
                <p>Asientos: {asientos.join(", ")}</p>
                <button
                  type="button"
                  className="boton-principal boton-login"
                  onClick={() => {
                    setMostrarEntradas(false);
                    cambiarPagina("voucher");
                  }}
                >
                  Ver comprobante
                </button>
              </div>
            ) : (
              <p>Aún no tienes entradas. Cuando completes una compra, aparecerá aquí.</p>
            )}
          </section>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;
