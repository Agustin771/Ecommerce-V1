import { Link } from "react-router-dom";
import { Home, Search, ShoppingBag, ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <section className="not-found-card">
        <div className="not-found-badge" aria-hidden="true">
          404
        </div>

        <div className="not-found-icon" aria-hidden="true">
          <Search size={36} strokeWidth={1.75} />
        </div>

        <h1 className="not-found-title">Página no encontrada</h1>

        <p className="not-found-text">
          La dirección que intentaste abrir no existe, fue movida o nunca
          estuvo disponible. Podés volver al inicio o seguir mirando el
          catálogo.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="primary-button not-found-primary">
            <Home size={18} />
            Volver al inicio
          </Link>

          <Link to="/#catalogo" className="not-found-secondary">
            <ShoppingBag size={18} />
            Ver productos
          </Link>
        </div>

        <Link to="/" className="not-found-back">
          <ArrowLeft size={16} />
          Ir a la tienda
        </Link>
      </section>
    </main>
  );
}