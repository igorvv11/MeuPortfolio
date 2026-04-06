import About from "./components/AboutMe";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/HeroSection";
import Navbar from "./components/navbar";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

export default function Home() {
  return (
  <div>
<Navbar isHome={true} />
<Hero />
<About />
<Skills />
<Experience />
<Projects />
<Footer />
   </div>
  );
}
