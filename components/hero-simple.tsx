export default function HeroSimple() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-12 flex justify-center">
          <img
            src="/images/whatsapp-20image-202026-01-27-20at-205.jpeg"
            alt="NPO Logo"
            className="h-32 w-32"
          />
        </div>

        <h2 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
          Nigerian Physicians Ontario
        </h2>

        <p className="text-xl text-gray-600 mb-12 text-balance leading-relaxed">
          Advancing healthcare excellence through professional leadership, community engagement, and continuous education in Ontario.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          <button className="bg-green-700 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-800">
            Join Us
          </button>
          <button className="border-2 border-green-700 text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-green-50">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
