import "./App.css";

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Places />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">Kigali Guide</h2>

      <ul className="nav-links">
        <li>Home</li>
        <li>Places</li>
        <li>About</li>
      </ul>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero">
      <h1>Discover Kigali</h1>
      <p>
        Kigali is the capital city of Rwanda known for cleanliness, safety,
        and beautiful hills. It is one of the fastest-growing cities in Africa.
      </p>
    </section>
  );
}

function Places() {
  return (
    <section className="places">
      <h2>Popular Places in Kigali</h2>

      <div className="grid">
        <div className="card">
          <h3>Kigali Convention Centre</h3>
          <p>
            A modern landmark used for conferences, events, and exhibitions.
          </p>
        </div>

        <div className="card">
          <h3>Genocide Memorial</h3>
          <p>
            A historical place that honors victims of the 1994 genocide and
            educates visitors.
          </p>
        </div>

        <div className="card">
          <h3>Nyamirambo</h3>
          <p>
            A lively neighborhood known for culture, food, and walking tours.
          </p>
        </div>

      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Kigali Guide</p>
    </footer>
  );
}