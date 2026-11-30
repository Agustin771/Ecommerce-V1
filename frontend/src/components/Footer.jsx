import { Link } from "react-router-dom";
import { Store, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <Link to="/" className="site-footer-logo">
            <Store size={22} />
            <span>
              ecommerce<span className="brand-highlight">.</span>
            </span>
          </Link>
          <p className="site-footer-tagline">
            Tu tienda online. Productos para el día a día.
          </p>
        </div>

        <div className="site-footer-links">
          <div className="site-footer-col">
            <h3>Tienda</h3>
            <Link to="/">Inicio</Link>
            <Link to="/#catalogo">Productos</Link>
            <Link to="/carrito">Carrito</Link>
          </div>

          <div className="site-footer-col">
            <h3>Cuenta</h3>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/registro">Crear cuenta</Link>
            <Link to="/recuperar-password">Recuperar contraseña</Link>
          </div>

          <div className="site-footer-col">
            <h3>Contacto</h3>
            <a href="mailto:hola@ecommerce.local">
              <Mail size={15} />
              agustinperez771@hotmail.com
            </a>
            <a
              href="https://github.com/Agustin771/Ecommerce-V1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={15} />
              GitHub
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>© {year} Ecommerce. Todos los derechos reservados.</p>
        <p>Autor: Agustin Anibal Perez</p>
      </div>
    </footer>
  );
}
