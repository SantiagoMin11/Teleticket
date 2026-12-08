import "./PaginaVoucher.css";

function PaginaVoucher({ evento, zona, cantidad, asientos, total, volver }) {
  return (
    <main className="pagina-voucher">
      <div className="confirmacion-voucher">
        <div className="icono-confirmacion">✓</div>
        <h1>¡Tu compra está lista!</h1>
        <p>Este es el comprobante de tu compra de demostración.</p>
      </div>

      <section className="panel comprobante">
        <div className="logo-comprobante">teleticket<span>.</span></div>
        <div className="titulo-comprobante">
          <span>COMPROBANTE DE COMPRA</span>
          <h2>{evento.nombre}</h2>
          <p>{evento.lugar} · {evento.ciudad}</p>
          <p>{evento.fechaCompleta} · {evento.hora}</p>
        </div>

        <div className="codigo-compra">
          <small>CÓDIGO DE COMPRA</small>
          <strong>TL-{evento.id}2026-184729</strong>
        </div>

        <div className="datos-comprobante">
          <div>
            <span>Tipo de entrada</span>
            <strong>{zona}</strong>
          </div>
          <div>
            <span>Cantidad</span>
            <strong>{cantidad} entrada(s)</strong>
          </div>
          <div>
            <span>Asientos</span>
            <strong>{asientos.join(", ")}</strong>
          </div>
          <div className="total-comprobante">
            <span>Total</span>
            <strong>S/ {total.toFixed(2)}</strong>
          </div>
        </div>

        <p className="nota-comprobante">
          Prototipo académico: no se realizó ningún cobro real.
        </p>

        <div className="acciones-comprobante">
          <button type="button" className="boton-secundario" onClick={volver}>
            Volver al inicio
          </button>
          <button type="button" className="boton-principal" onClick={() => window.print()}>
            Imprimir comprobante
          </button>
        </div>
      </section>
    </main>
  );
}

export default PaginaVoucher;
