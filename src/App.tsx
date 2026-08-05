import "./App.css";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Countdown } from "./components/Countdown";
import { About } from "./components/About";
import { HowItWorks } from "./components/HowItWorks";
import { Animals } from "./components/Animals";
import { Play } from "./components/Play";
import { Roadmap } from "./components/Roadmap";
import { Transparency } from "./components/Transparency";
import { FAQ } from "./components/FAQ";
import { RiskNotice } from "./components/RiskNotice";
import { Footer } from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Countdown />
        <About />
        <HowItWorks />
        <Animals />
        <Play />
        <Roadmap />
        <Transparency />
        <FAQ />
        <RiskNotice />
      </main>
      <Footer />
    </>
  );
}

export default App;
