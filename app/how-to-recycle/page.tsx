import Navbar from "../components/Navbar";
import Section from "../components/Section";

export default function HowToRecycle() {
  return (
    <main className="bg-green-50 min-h-screen">
      <Navbar />

      <Section>
        <h1 className="text-3xl font-bold mb-6">How You Can Be Climate Friendly</h1>

        <div className="space-y-6 text-gray-800 leading-relaxed">
          <p className="text-lg">
            You don't need to stop using technology. You just need to use it smarter.
          </p>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-green-700 mb-2">1. Repair Before Replacing</h3>
            <p>Most devices fail because of batteries or small components.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-green-700 mb-2">2. Buy Used or Refurbished</h3>
            <p>This reduces demand for new production and extends product life.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-green-700 mb-2">3. Deliver to Proper Recycling Stations</h3>
            <p>
              Electronics should be delivered to certified recycling centers where
              materials are safely recovered.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-green-700 mb-2">4. Keep Devices Longer</h3>
            <p>
              The biggest environmental saving comes from simply using devices for
              more years.
            </p>
          </div>
        </div>
      </Section>
    </main>
  );
}
