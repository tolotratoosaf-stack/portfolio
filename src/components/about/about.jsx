import AboutCard from "../card/about/aboutCard";
import "./about.css";

export default function About() {
  return (
    <section id="a-propos" className="about">
      <article className="about-texte">
        <span className="about-label">À propos</span>
        <h2>
          Du schéma de la base de données <em>jusqu'à l'écran.</em>
        </h2>

        <p>
          Je suis Tolotra Adrian, développeur full-stack basé à Madagascar. Je
          m'occupe de tout le cycle d'un projet : de la base de données à
          l'interface.
        </p>

        <p>
          J'ai notamment réalisé une application de gestion de stock
          (PHP/MySQL), un site de lecture de la Bible en trois langues (MG, FR,
          EN) et une base universitaire avec ses formulaires d'administration.
        </p>

        <ul className="about-points">
          <li>
            <i className="fa-solid fa-database" aria-hidden="true"></i>
            <span>Bases de données structurées</span>
          </li>
          <li>
            <i className="fa-solid fa-server" aria-hidden="true"></i>
            <span>Logique serveur en PHP</span>
          </li>
          <li>
            <i className="fa-brands fa-react" aria-hidden="true"></i>
            <span>Interfaces en React.js</span>
          </li>
        </ul>

        <p className="about-dispo">
          Je suis ouvert à un poste ou à une mission freelance.
        </p>

        <div className="about-actions">
          <a href="#contact" className="btn btn-principal">
            Me contacter
          </a>

          <a
            href="/CV.pdf"
            download="tolotra_Adrian.pdf"
            className="btn btn-secondaire"
          >
            <i className="fa-solid fa-download" aria-hidden="true"></i>
            Mon CV
          </a>
        </div>
      </article>

      <AboutCard />
    </section>
  );
}
