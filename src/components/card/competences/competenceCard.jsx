import "./competenceCard.css";

export default function CompetenceCard({ img, titre, competence }) {
  return (
    <article className="competenceCard">
      <h2>{titre}</h2>
      <figure>
        <img src={img} alt={titre} />
      </figure>

      <dl>
        {competence.map((c, index) => (
          <div key={index}>
            <dt>{c.nom}</dt>
            <dd>{c.description}</dd>
            {c.projet && (
              <div className="projet">
                <a href="#" className="badge">
                  {c.projet}
                </a>
                <a href="#" className="linkProjet">
                  Code du projet
                </a>
              </div>
            )}
          </div>
        ))}
      </dl>
    </article>
  );
}
