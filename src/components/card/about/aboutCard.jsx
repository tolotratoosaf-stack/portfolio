import { useRef } from "react";
import "./aboutCard.css";

export default function AboutCard() {
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.setProperty("--ry", `${x * 14}deg`);
    card.style.setProperty("--rx", `${-y * 14}deg`);
    card.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    card.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };

  const handleLeave = () => {
    const card = cardRef.current;
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--rx", "0deg");
  };

  return (
    <article
      className="card"
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div className="card-photo">
        <img src="/img/pdcss.png" alt="Tolotra Adrian" />
      </div>

      <div className="card-info">
        <h3>Tolotra Adrian</h3>
        <p className="role">Développeur full-stack</p>

        <ul className="tags">
          <li>React</li>
          <li>PHP</li>
          <li>MySQL</li>
        </ul>

        <p className="status">
          <span className="dot" aria-hidden="true"></span>
          Disponible
        </p>
      </div>
    </article>
  );
}
