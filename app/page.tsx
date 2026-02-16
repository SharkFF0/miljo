import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import InfoCard from "./components/InfoCard";
const heroImage = "/images/recycle-hero.png";
const recycleImpactImage = "/images/recycle-prossess.png";
const recycleStatsImage="/images/recycle-stats.png";



export default function Home() {
  return (
    <main className="bg-green-50">
      <Navbar />

      
      <Hero
        backgroundImage={heroImage}
        title="Give Electronics a Second Life"
        subtitle="Recycling and reusing devices reduces pollution, saves valuable materials, and helps fight climate change. Small choices make a big difference."
        primaryCta={{ label: "Why Recycling Matters", href: "/why-recycle" }}
        secondaryCta={{ label: "How You Can Help", href: "/how-to-recycle" }}
      />

      <Section>
        <div className="text-center">
          <img src={recycleImpactImage} alt="Impact of Recycling" className="h-auto mx-auto my-6 w-full max-w-5xl"/>
        </div>
        <div className="">
        <InfoCard title="E-Waste Is a Huge Problem">
          <div>
          <span className="font-extrabold text-2xl">🗑️ 62 </span>
          <span className="font-bold">Million tonnes </span>
          <span>of e-waste are produced globally each year.</span>
          </div>
        
          <div>
          <span className="font-extrabold text-2xl">♻️ 20% </span>
          <span>of e-waste is properly recycled.</span>
          </div>
        </InfoCard>
        </div>
      </Section>
    </main>
  );
}
