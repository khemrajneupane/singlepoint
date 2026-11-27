import Header from "./components/Header";
import Hero from "./components/Hero";
import Method from "./components/Method";
import Audience from "./components/Audience";
import Packages from "./components/Packages";
import Footer from "./components/Footer";
import Services from "./components/Services";
import "./index.css";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Audience />
        <Services />
        <Method />
        <Packages />
      </main>
      <Footer />
    </>
  );
}
