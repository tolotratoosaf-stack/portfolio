import "./navbar.css";

export default function NavBar() {
  return (
    <nav>
      <div className="left">
        <i className="fa-solid fa-pen-nib"></i>
        <h2>TA</h2>
      </div>
      <ul>
        <li>
          <a href="#acceuil">Acceuil</a>
        </li>
        <li>
          <a href="#a-propos">A propos</a>
        </li>
        <li>
          <a href="#competence">Competences</a>
        </li>
        <li>
          <a href="#projet">Projet</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}
