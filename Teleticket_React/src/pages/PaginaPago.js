import "./PaginaPago.css";

function PaginaPago({ evento, zona, cantidad, asientos, total, datos, setDatos, volver, continuar, segundosRestantes = 600, errorReserva = "" }) {
  function actualizarDato(campo, valor) {
    setDatos({ ...datos, [campo]: valor });
  }

  function enviarFormulario(eventoFormulario) {
    eventoFormulario.preventDefault();
    continuar();
  }

  return (
    <main className="contenedor pagina-pago">
      <div className="encabezado-pagina">
        <div>
          <span className="paso-etiqueta">{evento.nombre}</span>
          <h1>Finaliza tu compra</h1>
          <p>Revisa tus entradas y completa los datos solicitados.</p>
        </div>
        <span className="numero-paso">PASO 3 DE 4</span>
      </div>

      <form className="columnas-pago" onSubmit={enviarFormulario}>
        <section className="panel formulario-pago">
          <div className="seccion-pago-titulo"><span>1</span><div><h2>Datos del comprador</h2><p>Información para identificar tu compra.</p></div></div>
          <div className="campos-pago-grid">
            <label className="campo-completo">Nombre completo
              <input type="text" value={datos.nombre || ""} onChange={(e) => actualizarDato("nombre", e.target.value)} placeholder="Como aparece en tu documento" required minLength={3} autoComplete="name" />
            </label>
            <label>Tipo de documento
              <select value={datos.tipoDocumento || "DNI"} onChange={(e) => actualizarDato("tipoDocumento", e.target.value)}>
                <option value="DNI">DNI</option><option value="CE">Carné de extranjería</option><option value="Pasaporte">Pasaporte</option>
              </select>
            </label>
            <label>Número de documento
              <input type="text" inputMode="numeric" value={datos.documento || ""} onChange={(e) => actualizarDato("documento", e.target.value.replace(/[^0-9A-Za-z]/g, "").slice(0, 12))} placeholder="Número de documento" required minLength={8} />
            </label>
            <label>Correo electrónico
              <input type="email" value={datos.correo || ""} onChange={(e) => actualizarDato("correo", e.target.value)} placeholder="tucorreo@email.com" required autoComplete="email" />
            </label>
            <label>Celular
              <input type="tel" inputMode="numeric" value={datos.telefono || ""} onChange={(e) => actualizarDato("telefono", e.target.value.replace(/\D/g, "").slice(0, 9))} placeholder="999 999 999" required minLength={9} maxLength={9} autoComplete="tel" />
            </label>
          </div>

          <div className="seccion-pago-titulo titulo-metodo"><span>2</span><div><h2>Medio de pago</h2><p>Selecciona cómo deseas realizar el pago de demostración.</p></div></div>
          <div className="opciones-metodo-pago">
            <label className={`metodo-pago ${(!datos.metodoPago || datos.metodoPago === "Tarjeta") ? "seleccionado" : ""}`}>
              <input type="radio" name="metodoPago" value="Tarjeta" checked={!datos.metodoPago || datos.metodoPago === "Tarjeta"} onChange={(e) => actualizarDato("metodoPago", e.target.value)} />
              <span className="metodo-icono">▣</span><span><strong>Tarjeta de crédito o débito</strong><small>Visa · Mastercard</small></span>
            </label>
            <label className={`metodo-pago ${datos.metodoPago === "Billetera digital" ? "seleccionado" : ""}`}>
              <input type="radio" name="metodoPago" value="Billetera digital" checked={datos.metodoPago === "Billetera digital"} onChange={(e) => actualizarDato("metodoPago", e.target.value)} />
              <span className="metodo-icono">▦</span><span><strong>Billetera digital</strong><small>Yape / Plin (simulación)</small></span>
            </label>
          </div>
          <div className="aviso-pago"><strong>Entorno de demostración.</strong> No ingreses números de tarjeta, claves, códigos ni datos bancarios reales. Esta aplicación no procesa pagos.</div>
          <label className="aceptar-condiciones"><input type="checkbox" required checked={Boolean(datos.aceptaCondiciones)} onChange={(e) => actualizarDato("aceptaCondiciones", e.target.checked)} /> He revisado los datos de mi compra y acepto los términos y condiciones.</label>
        </section>

        <aside className="panel resumen-pago">
          <h2>Resumen de compra</h2>
          <div className="aviso-reserva">
            <strong>Reserva: {String(Math.floor(segundosRestantes / 60)).padStart(2, "0")}:{String(segundosRestantes % 60).padStart(2, "0")}</strong>
            <span>Confirma antes de que termine el tiempo.</span>
          </div>
          {errorReserva && <p className="aviso-pago">{errorReserva}</p>}
          <div className={`miniatura-resumen ${evento.estilo}`} style={{ backgroundImage: `linear-gradient(135deg, rgba(7, 19, 42, 0.45), rgba(20, 15, 35, 0.35)), url(${evento.imagen})` }}><strong>{evento.nombre}</strong></div>
          <h3>{evento.nombre}</h3>
          <p>{evento.fecha} · {evento.lugar}</p>
          <div className="linea-pago"><span>Zona</span><strong>{zona}</strong></div>
          <div className="linea-pago"><span>Cantidad</span><strong>{cantidad}</strong></div>
          <div className="linea-pago"><span>Asientos</span><strong>{asientos.join(", ") || "Por confirmar"}</strong></div>
          <div className="linea-pago"><span>Precio por entrada</span><strong>S/ {(total / cantidad).toFixed(2)}</strong></div>
          <div className="total-pago"><span>Total a pagar</span><strong>S/ {total.toFixed(2)}</strong></div>
          <button type="submit" className="boton-principal boton-pagar">Confirmar compra</button>
          <button type="button" className="volver-pago" onClick={volver}>‹ Volver a los asientos</button>
          <small className="seguridad-pago">Compra de prueba · No se realizará ningún cobro</small>
        </aside>
      </form>
    </main>
  );
}

export default PaginaPago;
