import { useCallback, useState } from "react";
import Toast from "../notification/notification";
import "./contact.css";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const closeNotification = useCallback(() => setStatus("idle"), []);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/mzegpybo", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {status === "success" && (
        <Toast
          type="success"
          message="Email envoyé"
          onClose={closeNotification}
        />
      )}
      {status === "error" && (
        <Toast
          type="error"
          message="Échec de l'envoi"
          onClose={closeNotification}
        />
      )}
      <section id="contact">
        <div className="en-tete">
          <h2 className="title">Travaillons ensemble</h2>
          <p className="desc">Mission freelance, CDI, Collaboration</p>
          <p className="cta">
            Main dans la main, on peut construire au dela de ce que l'on imagine
          </p>
        </div>

        <div className="container">
          <h2 className="contactStyle" aria-hidden="true">
            contact
          </h2>

          <form onSubmit={handleSubmit}>
            <fieldset>
              <legend>Ecrivez-moi</legend>
              <label htmlFor="clientName">
                <input
                  type="text"
                  name="clientName"
                  id="clientName"
                  placeholder="Entrer votre nom"
                />
              </label>

              <label htmlFor="clientMail">
                <input
                  type="email"
                  name="clientMail"
                  id="clientMail"
                  placeholder="Entrer votre email"
                  required
                />
              </label>

              <label htmlFor="message">
                <textarea
                  name="message"
                  id="message"
                  rows={10}
                  placeholder="Votre message"
                  required
                ></textarea>
              </label>

              <button type="submit" disabled={status === "sending"}>
                Envoyer
              </button>
            </fieldset>
          </form>

          <article>
            <h3>Contactez-moi autrement</h3>
            <ul>
              <li>
                <a href="mailto:tolotratoosaf@gmail.com">
                  <i className="fa-regular fa-envelope-open"></i>
                  Mon email
                  <span>tolotratoosaf@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/261344011580">
                  <i className="fa-brands fa-whatsapp"></i>
                  Whatsapp
                  <span>(+261 34 40 115 80)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/tolotra-adrian"
                  target="_blank"
                >
                  <i className="fa-brands fa-linkedin-in"></i>
                  Linkedin
                  <span></span>
                </a>
              </li>
            </ul>

            <div className="place">
              <p>
                <span>
                  <i className="fa-regular fa-map"></i> Madagascar
                </span>
                <span>
                  <i className="fa-solid fa-location-dot"></i> Antananarivo
                </span>
              </p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
