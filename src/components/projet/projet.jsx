import { useState } from "react";
import "./projet.css";
import TitleProjet from "./title/titleProjet";

// Lira, Bible, STAF, Gestion de stock, universite
const projects = [
  {
    id: "lira",
    nom: "Lira",
    descriptionCourte: "Une plateforme pour lire des livres en ligne",
    description:
      "Plateforme de lecture avec trois profils d'utilisateurs : l'auteur publie ses livres, le lecteur les consulte, le visiteur explore le catalogue.",
    mission:
      "J'ai réalisé seul l'ensemble du projet : design, front-end, back-end, base de données et mise en ligne.",
    type: "Projet personnel",
    annee: 2026,
    statut: "En ligne",
    fonctionnalites: [
      "Comptes auteur, lecteur et visiteur avec droits différents",
      "Publication et gestion de livres par les auteurs",
      "Lecture en ligne pour les lecteurs",
    ],
    evolution: "",
    outils: ["HTML5", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "/images/lira.png",
    liens: {
      demo: "",
      github: "",
    },
  },
  {
    id: "mybible",
    nom: "MyBible",
    descriptionCourte: "Un site de lecture de la Bible en trois langues",
    description:
      "Site de lecture de la Bible conçu pour les chrétiens, disponible en malgache, français et anglais, avec une interface soignée et agréable à parcourir.",
    mission:
      "J'ai réalisé seul l'ensemble du projet : design, front-end, back-end et mise en ligne.",
    type: "Projet personnel",
    annee: 2026,
    statut: "En ligne",
    fonctionnalites: [
      "Lecture en trois langues : malgache, français et anglais",
      "Navigation par livre et par chapitre, avec séparation entre Ancien et Nouveau Testament",
      "Recherche d'un verset précis",
      "Design neumorphique, adapté à tous les écrans",
    ],
    evolution: "Version Android utilisable hors ligne",
    outils: ["HTML5", "CSS", "PHP", "JSON"],
    image: "",
    liens: {
      demo: "",
      github: "",
    },
  },
  {
    id: "staf",
    nom: "S.TA.F.",
    descriptionCourte: "Un site de communication pour les jeunes d'une église",
    description:
      "Site réunissant toutes les branches d'une église afin que les jeunes puissent communiquer et suivre les activités de façon plus simple et centralisée.",
    mission:
      "Dans une équipe de 3 personnes, j'étais responsable du front-end.",
    type: "Projet pour une église",
    annee: 2025,
    statut: "En ligne",
    fonctionnalites: [
      "Gestion des comptes avec plusieurs rôles : super admin, admin et compte par branche",
      "Publication du programme annuel de chaque branche",
      "Recherche par branche",
      "Création d'invitations pour les événements spéciaux",
    ],
    evolution: "",
    outils: ["HTML5", "CSS", "React.js", "TanStack Query"],
    image: "",
    liens: {
      demo: "",
      github: "",
    },
  },
  {
    id: "gestion-stock",
    nom: "Mini gestion de stock",
    descriptionCourte: "Un mini site de gestion de stock pour un magasin",
    description:
      "Application web simple et rapide pour gérer le stock d'un magasin unique : produits, achats, ventes et inventaire, avec un aperçu immédiat des résultats.",
    mission:
      "J'ai réalisé seul l'ensemble du projet : design, règles de gestion, front-end, back-end, base de données et mise en ligne.",
    type: "Projet personnel",
    annee: 2026,
    statut: "En ligne",
    fonctionnalites: [
      "Ajout d'un produit avec ses quantités, ses prix et ses dimensions",
      "Gestion du stock : achats, ventes et ajustement après inventaire",
      "Calcul rapide du résultat estimé : pertes, bénéfices et stock restant",
    ],
    evolution: "Méthodes de valorisation du stock : FIFO, LIFO et CUMP",
    outils: ["HTML5", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "",
    liens: {
      demo: "",
      github: "",
    },
  },
  {
    id: "gestion-notes",
    nom: "Gestion de notes universitaires",
    descriptionCourte: "Un système de gestion des notes pour les professeurs",
    description:
      "Système qui calcule automatiquement les moyennes des étudiants et génère ensuite leur bulletin de notes.",
    mission:
      "J'ai réalisé seul l'ensemble du projet : conception, front-end, back-end et base de données.",
    type: "Projet personnel",
    annee: 2026,
    statut: "Terminé",
    fonctionnalites: [
      "Création des filières, des classes et des matières",
      "Inscription d'un étudiant avec attribution d'une classe et d'une filière",
      "Saisie des notes et calcul automatique de la moyenne",
      "Génération du bulletin de notes",
    ],
    evolution: "Gestion des sanctions pour chaque étudiant",
    outils: ["HTML5", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "",
    liens: {
      demo: "",
      github: "",
    },
  },
];

export default function Projet() {
  const [actifId, setActifId] = useState(projects[0].id);
  const actif = projects.find((p) => p.id === actifId) || projects[0];

  return (
    <section id="projet">
      <TitleProjet />

      <div className="gridStyle">
        <div className="projectList">
          <h3 className="visually-hidden">Explorer un projet</h3>

          <div className="list">
            {projects.map((projet) => (
              <label key={projet.id} htmlFor={projet.id}>
                <input
                  type="radio"
                  name="projet"
                  id={projet.id}
                  checked={actifId === projet.id}
                  onChange={() => setActifId(projet.id)}
                />
                {projet.nom}
              </label>
            ))}
          </div>
        </div>

        <div className="image">
          <img src="/img/pdcs.png" alt="Tolotra adrian" />
        </div>

        <div className="detailsProject" key={actif.id}>
          <h3>{actif.nom}</h3>
          <hr />
          <div className="presentation">
            <p className="description">{actif.description}</p>

            <p className="meta">
              <span>{actif.type}</span>
              <span>{actif.annee}</span>
              <span>{actif.statut}</span>
            </p>

            <p className="mission">{actif.mission}</p>
          </div>

          <ul className="fonctionnalites">
            {actif.fonctionnalites.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          <ul className="outils">
            {actif.outils.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>

          {actif.defi && <p className="note">Défi : {actif.defi}</p>}
          {actif.evolution && (
            <p className="note">Évolution prévue : {actif.evolution}</p>
          )}

          <div className="liens">
            {actif.liens.demo && (
              <a href={actif.liens.demo} target="_blank" rel="noreferrer">
                Démo
              </a>
            )}
            {actif.liens.github && (
              <a href={actif.liens.github} target="_blank" rel="noreferrer">
                Code
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
