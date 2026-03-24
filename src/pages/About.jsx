import "./about.css";

function About() {
  return (
    <div className="about-page">
      <header className="about-hero">
        <h1 className="platform-name">TizeStreaming</h1>
        <p className="platform-intro">
          TizeStreaming est une plateforme de streaming moderne qui rassemble les meilleurs films
          et séries du monde, soigneusement sélectionnés pour tous les goûts.
        </p>
      </header>

      <section className="about-mission">
        <h2>Notre mission</h2>
        <p>
          Offrir une expérience simple, fluide et inspirante pour découvrir et partager
          des histoires puissantes. Nous mettons l'accent sur la qualité, la diversité
          et l'accessibilité afin que chaque spectateur trouve son prochain coup de coeur.
        </p>
      </section>
    </div>
  );
}

export default About;