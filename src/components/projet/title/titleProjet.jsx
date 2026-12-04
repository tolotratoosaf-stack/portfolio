import "./titleProjet.css";

export default function TitleProjet() {
  const texte = "tout mes projets";

  return (
    <h2 className="titleProjet" aria-label={texte}>
      {texte.split("").map((char, index) => (
        <span
          className="letter"
          key={index}
          aria-hidden="true"
          style={{ "--l": index }}
        >
          {[1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className={i === 1 ? "texte" : undefined}
              style={{ "--i": i }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}
