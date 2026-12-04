import CompetenceCard from "../card/competences/competenceCard";
import "./competence.css";

const categories = [
  {
    titre: "Front-end",
    image: "/fond/front.png",
    competences: [
      {
        nom: "HTML / CSS",
        description:
          "Interfaces responsives, animations et effets personnalisés, en CSS pur sans framework",
        projet: "MyBible",
        linkProjet: "",
      },
      {
        nom: "JavaScript",
        description: "Interactions dynamiques et dashboard de suivi de stock",
        projet: "Gestion de stock",
        linkProjet: "",
      },
      {
        nom: "React.js",
        description: "Interfaces découpées en composants réutilisables",
        projet: "Ce portfolio",
        linkProjet: "",
      },
    ],
  },
  {
    titre: "Back-end & données",
    image: "/fond/back.png",
    competences: [
      {
        nom: "PHP / PDO",
        description: "Formulaires sécurisés, requêtes préparées, CRUD complet",
        projet: "Mini-gestion-de-stock",
        linkProjet: "",
      },
      {
        nom: "MySQL / MariaDB",
        description:
          "Conception de schémas relationnels, jointures, tables de liaison",
        projet: "Université",
        linkProjet: "",
      },
    ],
  },
  {
    titre: "Outils",
    image: "/fond/outils.png",
    competences: [
      {
        nom: "VS Code",
        description:
          "Mon éditeur au quotidien, configuré pour gagner du temps (Emmet, formatage automatique, extensions React et PHP)",
      },
      {
        nom: "Git / GitHub",
        description:
          "Versionnement de mes projets, commits réguliers et dépôts publics",
        linkProjet: "https://github.com/ton-pseudo",
      },
      {
        nom: "XAMPP",
        description:
          "Environnement local Apache / PHP / MariaDB pour développer et tester mes projets back-end",
      },
      {
        nom: "PowerShell / Terminal",
        description: "Lancement des projets, gestion des paquets npm",
      },
    ],
  },
];

export default function Competence() {
  return (
    <section id="competence">
      <h2 className="competenceSection">Competences</h2>
      <div className="article" style={{ "--n": categories.length }}>
        {categories.map((cat, index) => (
          <div className="fanItem" key={cat.titre} style={{ "--i": index }}>
            <CompetenceCard
              img={cat.image}
              titre={cat.titre}
              competence={cat.competences}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
