import About from "../components/about/about";
import Competence from "../components/competence/competence";
import Contact from "../components/contact/contact";
import Header from "../components/header/header";
import Projet from "../components/projet/projet";

export default function Home() {
  return (
    <>
      <Header />
      <About />
      <Competence />
      <Projet />
      <Contact />
    </>
  );
}
