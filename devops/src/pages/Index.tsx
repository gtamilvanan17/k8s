import Hero from "@/components/Hero";
import About from "@/components/About";
import Tools from "@/components/Tools";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Tools />
      <Experience />
      <Certifications />
      <Footer />
    </div>
  );
};

export default Index;
