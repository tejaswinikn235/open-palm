import { Toaster } from "@/components/ui/sonner";
import AnalysisTool from "./components/AnalysisTool";
import DemoPanel from "./components/DemoPanel";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import Nav from "./components/Nav";
import UseCases from "./components/UseCases";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      <Toaster position="top-center" />
      <Nav />
      <main>
        <Hero />
        <DemoPanel />
        <HowItWorks />
        <Features />
        <UseCases />
        <AnalysisTool />
      </main>
      <Footer />
    </div>
  );
}
