export default function AboutSimple() {
  const stats = [
    { number: '500+', label: 'Members' },
    { number: '25+', label: 'Events Annually' },
    { number: '15+', label: 'Years of Service' },
  ];

  return (
    <section id="about" className="bg-gray-50 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-4xl font-bold text-gray-900 mb-8 text-balance">About Us</h3>

        <p className="text-lg text-gray-700 mb-8 leading-relaxed">
          Nigerian Physicians Ontario is a professional organization dedicated to advancing healthcare excellence in Ontario. We represent Nigerian-trained and Nigerian-descended physicians, providing a supportive community while promoting professional development and cultural exchange.
        </p>

        <p className="text-lg text-gray-700 mb-12 leading-relaxed">
          Our members work across various medical specialties and healthcare settings, contributing significantly to Ontario's healthcare system while maintaining strong connections to their cultural heritage.
        </p>

        <div className="grid grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold text-green-700 mb-2">{stat.number}</p>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
