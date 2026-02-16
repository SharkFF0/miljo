import Navbar from "../components/Navbar";
import Section from "../components/Section";

export default function WhyRecycle() {
  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <Section>
        <h1 className="text-3xl font-bold mb-6">Why Recycling Electronics Matters</h1>

        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            Throwing electronics in regular trash causes toxic materials such as
            lead and mercury to leak into soil and water.
          </p>

          <p>
            Producing new electronics requires mining rare earth metals. Mining
            damages ecosystems and uses enormous amounts of energy.
          </p>

          <p>
            By recycling or repairing devices, we reduce:
          </p>

          <ul className="list-disc ml-6 space-y-2">
            <li>CO₂ emissions from manufacturing</li>
            <li>Demand for destructive mining</li>
            <li>Landfill pollution</li>
            <li>Energy consumption</li>
          </ul>
        </div>
      </Section>
    </main>
  );
}
