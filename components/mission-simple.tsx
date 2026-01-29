export default function MissionSimple() {
  return (
    <section id="mission" className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-4xl font-bold text-gray-900 mb-12 text-balance">Mission & Vision</h3>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h4 className="text-2xl font-bold text-green-700 mb-4">Our Mission</h4>
            <p className="text-lg text-gray-700 leading-relaxed">
              To foster professional excellence, provide educational advancement, and create a supportive community for Nigerian physicians in Ontario while promoting quality healthcare and cultural understanding.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-bold text-red-700 mb-4">Our Vision</h4>
            <p className="text-lg text-gray-700 leading-relaxed">
              To be a leading professional organization recognized for advancing healthcare excellence and celebrating the contributions of Nigerian physicians to Ontario's medical community.
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-2xl font-bold text-gray-900 mb-8">Our Values</h4>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-l-4 border-green-700 pl-6">
              <h5 className="font-bold text-gray-900 mb-2">Excellence</h5>
              <p className="text-gray-600">Committed to the highest standards in healthcare and professional practice.</p>
            </div>
            <div className="border-l-4 border-red-700 pl-6">
              <h5 className="font-bold text-gray-900 mb-2">Community</h5>
              <p className="text-gray-600">Building strong connections and supporting one another in our professional journey.</p>
            </div>
            <div className="border-l-4 border-green-700 pl-6">
              <h5 className="font-bold text-gray-900 mb-2">Education</h5>
              <p className="text-gray-600">Promoting continuous learning and professional development for all members.</p>
            </div>
            <div className="border-l-4 border-red-700 pl-6">
              <h5 className="font-bold text-gray-900 mb-2">Integrity</h5>
              <p className="text-gray-600">Upholding the highest ethical standards in all our endeavors.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
