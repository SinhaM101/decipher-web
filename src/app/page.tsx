import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TryDeCypher from "@/components/TryDeCypher";
import WhyThisMatters from "@/components/WhyThisMatters";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import HowItWorks from "@/components/HowItWorks";
import RiskAlerts from "@/components/RiskAlerts";
import PowerUsers from "@/components/PowerUsers";
import BuiltForPrivacy from "@/components/BuiltForPrivacy";
import Privacy from "@/components/Privacy";
import Compatibility from "@/components/Compatibility";
import Demo from "@/components/Demo";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import PrototypeBanner from "@/components/PrototypeBanner";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-16">
        <Hero />
        <TryDeCypher />
        <WhyThisMatters />
        <Problem />
        <Solution />
        <HowItWorks />
        <RiskAlerts />
        <PowerUsers />
        <BuiltForPrivacy />
        <Privacy />
        <Compatibility />
        <Demo />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
      <PrototypeBanner />
    </>
  );
}
