import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Providers from "@/components/Providers";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import FailoverDemo from "@/components/FailoverDemo";
import CodeExample from "@/components/CodeExample";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Providers />
        <Features />
        <HowItWorks />
        <FailoverDemo />
        <CodeExample />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
