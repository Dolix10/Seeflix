import "../components/header.css"
import "../components/Navbar.jsx"
function Header() {
  return (
    <header>

      <section className="hero">
        <h2>Bienvenue sur notre plateforme streaming</h2>
        <p>
         Les plus grands films et séries internationaux vous attendent sur ce site. 
        </p>
        <button>Commencer maintenant</button>
      </section>

    </header>
  );
}

export default Header;