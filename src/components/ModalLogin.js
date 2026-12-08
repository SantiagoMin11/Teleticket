import { useState } from "react";
import "./ModalLogin.css";

function ModalLogin({ cerrar, onAuth }) {
  const [modo, setModo] = useState("login");
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [confirmarClave, setConfirmarClave] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("error");
  const [cuentaDemo, setCuentaDemo] = useState(null);

  function enviar(evento) {
    evento.preventDefault();
    setMensaje("");
    setTipoMensaje("error");

    if (modo === "registro") {
      if (clave.length < 8) {
        setMensaje("La contraseña debe tener al menos 8 caracteres.");
        return;
      }
      if (clave !== confirmarClave) {
        setMensaje("Las contraseñas no coinciden.");
        return;
      }
      const nuevaCuenta = { nombre: nombre.trim(), correo: correo.trim().toLowerCase(), clave };
      setCuentaDemo(nuevaCuenta);
      setTipoMensaje("exito");
      setMensaje("¡Registro exitoso! Tu cuenta de demostración está lista.");
      if (onAuth) onAuth({ nombre: nuevaCuenta.nombre, correo: nuevaCuenta.correo });
      return;
    }

    if (cuentaDemo && correo.trim().toLowerCase() !== cuentaDemo.correo) {
      setMensaje("No encontramos esa cuenta en esta sesión. Regístrate primero.");
      return;
    }
    if (clave.length < 8) {
      setMensaje("Ingresa una contraseña de al menos 8 caracteres.");
      return;
    }
    const nombreSesion = cuentaDemo?.nombre || correo.split("@")[0];
    setTipoMensaje("exito");
    setMensaje(`¡Bienvenido, ${nombreSesion}! Has iniciado sesión en modo demostración.`);
    if (onAuth) onAuth({ nombre: nombreSesion, correo: correo.trim().toLowerCase() });
  }

  return (
    <div className="fondo-modal" onClick={cerrar}>
      <section className="modal-login" onClick={(evento) => evento.stopPropagation()}>
        <button type="button" className="cerrar-modal" onClick={cerrar} aria-label="Cerrar">×</button>
        <div className="logo-modal">teleticket<span>.</span></div>
        <h2>{modo === "registro" ? "Crea tu cuenta" : "¡Bienvenido!"}</h2>
        <p>{modo === "registro" ? "Regístrate para tener tus eventos en un solo lugar." : "Ingresa a tu cuenta para continuar."}</p>

        <form onSubmit={enviar} className="form-cuenta">
          {modo === "registro" && <label>Nombre completo<input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre y apellido" required minLength={3} /></label>}
          <label>Correo electrónico<input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="tucorreo@email.com" required /></label>
          <label>Contraseña<input type="password" value={clave} onChange={(e) => setClave(e.target.value)} placeholder="Mínimo 8 caracteres" required minLength={8} /></label>
          {modo === "registro" && <label>Confirmar contraseña<input type="password" value={confirmarClave} onChange={(e) => setConfirmarClave(e.target.value)} placeholder="Repite tu contraseña" required minLength={8} /></label>}
          {mensaje && <div className={`mensaje-cuenta ${tipoMensaje === "exito" ? "mensaje-cuenta-exito" : ""}`} role="status">{mensaje}</div>}
          <button type="submit" className="boton-principal boton-login">{modo === "registro" ? "Crear cuenta" : "Iniciar sesión"}</button>
        </form>
        <small>{modo === "registro" ? "¿Ya tienes una cuenta? " : "¿No tienes una cuenta? "}<button type="button" className="enlace-registro" onClick={() => { setModo(modo === "registro" ? "login" : "registro"); setMensaje(""); }}>{modo === "registro" ? "Inicia sesión" : "Regístrate"}</button></small>
        <small className="nota-prototipo">Prototipo académico: los datos no se almacenan ni se envían a un servidor.</small>
      </section>
    </div>
  );
}

export default ModalLogin;
