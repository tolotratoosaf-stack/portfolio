import "./header.css";

export default function Header() {
  return (
    <section id="acceuil">
      <div className="left">
        <p>
          <span className="dot" aria-hidden="true"></span>
          Disponible pour un poste ou une mission freelance.
        </p>

        <a href="#projet" className="lien-projets">
          Mes projets{" "}
          <i className="fa-solid fa-arrow-right-long" aria-hidden="true"></i>
        </a>

        <div className="cta">
          <a href="mailto:ranaivojaonaherytolotrafaneva@gmail.com">
            <i className="fa-regular fa-envelope" aria-hidden="true"></i>
            Mail
          </a>

          <a
            href="https://github.com/tolotratoosaf-stack"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-square-github" aria-hidden="true"></i>
            GitHub
          </a>

          <a
            href="https://wa.me/261344011580"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa-brands fa-whatsapp" aria-hidden="true"></i>
            WhatsApp
          </a>
        </div>
      </div>

      <div className="photo">
        <h1>
          <span className="plein">
            developpeur
            <br />
            full-stack
          </span>
          <span className="stroke" aria-hidden="true">
            developpeur
            <br />
            full-stack
          </span>
        </h1>
        <img src="/img/pdps.png" alt="Tolotra Adrian" />
      </div>

      <div className="right">
        <p>
          Développeur full-stack, je conçois des applications web complètes, du
          design de l’interface jusqu’à la gestion des données. Je maîtrise
          HTML, CSS, JavaScript et React.js côté front-end, ainsi que PHP et
          MySQL côté back-end. J’aime écrire du code propre, structuré et
          optimisé, et transformer une idée en un produit fonctionnel et
          agréable à utiliser.
        </p>
      </div>
    </section>
  );
}
