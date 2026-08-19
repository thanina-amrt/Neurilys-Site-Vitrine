import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Approach from "@/components/Approach";
import Vision from "@/components/Vision";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import IntroLoader from "@/components/IntroLoader";

export default function Home() {
  return (
    <IntroLoader>
      <Header />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Approach />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </IntroLoader>
  );
}
