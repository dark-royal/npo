import Header from '@/components/header-simple';
import FooterSimple from '@/components/footer-simple';
import Link from 'next/link';
import FadeIn from '@/components/fade-in';

export default function Home() {
  return (
    <main className="bg-white">
      <Header />
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-50 via-blue-50 to-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Uniting Nigerian Physicians
                <span className="block text-teal-600 mt-2">Across Ontario</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Join our vibrant community of Nigerian healthcare professionals dedicated to
                excellence, cultural celebration, and making a positive impact in Ontario's healthcare landscape.
              </p>

            </FadeIn>

            {/* Hero Image */}
            <FadeIn direction="right" className="relative h-[500px] w-full bg-teal-50 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/Screenshot 2026-01-29 092918.png"
                alt="NPO Community"
                className="w-full h-full object-cover"
              />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* About NPO Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <FadeIn>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">About NPO</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Nigerian Physicians Ontario is a thriving community of healthcare professionals
                dedicated to excellence, collaboration, and cultural celebration.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Who We Are */}
              <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Who We Are</h3>
                <p className="text-gray-600 leading-relaxed">
                  A vibrant network of Nigerian physicians, medical students, and healthcare
                  professionals across Ontario, united by our heritage and commitment to excellence.
                </p>
              </div>

              {/* What We Do */}
              <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">What We Do</h3>
                <p className="text-gray-600 leading-relaxed">
                  We facilitate professional networking, organize cultural events, support
                  professional development, and serve our communities with excellence and compassion.
                </p>
              </div>

              {/* Why Join Us */}
              <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Why Join Us</h3>
                <p className="text-gray-600 leading-relaxed">
                  Connect with like-minded professionals, celebrate our rich Nigerian culture,
                  and make meaningful contributions to healthcare excellence in Ontario.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Mission & Vision */}
      <section id="mission-vision" className="py-20 px-6 bg-gradient-to-br from-gray-50 to-blue-50">
        <FadeIn>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-10">
              {/* Mission */}
              <div className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">Our Mission</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To unite Nigerian physicians and healthcare professionals in Ontario, providing a
                  platform for networking, professional development, mentorship, and cultural celebration,  while making positive contributions to our communities through excellence in healthcare delivery.
                </p>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-gray-700">
                      <svg className="w-5 h-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Foster professional excellence
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <svg className="w-5 h-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Build strong community bonds
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <svg className="w-5 h-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Celebrate our heritage
                    </li>
                  </ul>
                </div>
              </div>

              {/* Vision */}
              <div className="bg-white rounded-2xl p-10 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">Our Vision</h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg">
                  To be the leading organization for Nigerian healthcare professionals in Ontario,
                  recognized for excellence in healthcare delivery, innovation, cultural preservation,
                  community service, and as a model for professional diaspora organizations.
                </p>
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-gray-700">
                      <svg className="w-5 h-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Leadership in healthcare
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <svg className="w-5 h-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Innovation and advancement
                    </li>
                    <li className="flex items-center gap-3 text-gray-700">
                      <svg className="w-5 h-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Community impact
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Community Initiatives */}
      <section className="py-20 px-6 bg-white">
        <FadeIn>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Community Impact</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Through strategic initiatives and collaborative efforts, we're making a meaningful
                difference in healthcare and community development across Ontario.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Healthcare Excellence */}
              <div className="group">
                <div className="bg-gradient-to-br from-green-100 to-yellow-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Healthcare Excellence</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Promoting best practices in medical care, supporting continuous improvement, and
                    contributing to Ontario's healthcare system through skilled, compassionate service.
                  </p>
                </div>
              </div>

              {/* Mentorship Programs */}
              <div className="group">
                <div className="bg-gradient-to-br from-blue-100 to-teal-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Mentorship Programs</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Guiding the next generation of healthcare professionals through structured mentorship,
                    career counseling, and professional development opportunities.
                  </p>
                </div>
              </div>

              {/* Knowledge Sharing */}
              <div className="group">
                <div className="bg-gradient-to-br from-purple-100 to-pink-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Knowledge Sharing</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Facilitating exchange of medical knowledge, research findings, and clinical experiences
                    through seminars, workshops, and collaborative learning sessions.
                  </p>
                </div>
              </div>

              {/* Community Outreach */}
              <div className="group">
                <div className="bg-gradient-to-br from-orange-100 to-yellow-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Community Outreach</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Health education initiatives, wellness programs, and outreach activities that serve
                    diverse communities across Ontario with compassion and cultural sensitivity.
                  </p>
                </div>
              </div>

              {/* Partnership Building */}
              <div className="group">
                <div className="bg-gradient-to-br from-pink-100 to-red-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-pink-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Partnership Building</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Fostering collaborations with healthcare institutions, academic centers, and community
                    organizations to amplify our impact and reach.
                  </p>
                </div>
              </div>

              {/* Advocacy & Representation */}
              <div className="group">
                <div className="bg-gradient-to-br from-teal-100 to-cyan-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Advocacy & Representation</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Representing Nigerian physicians' interests in healthcare policy discussions and
                    advocating for diversity, equity, and inclusion in Ontario's medical community.
                  </p>
                </div>
              </div>
            </div>

            {/* View Gallery CTA */}
            <div className="text-center mt-12">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold text-lg group"
              >
                View Event Gallery
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-teal-600 to-teal-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Connect?
          </h2>
          <p className="text-xl text-teal-50 mb-8 leading-relaxed">
            Whether you're a physician, medical student, or healthcare professional,
            we'd love to hear from you. Get in touch to learn more about our community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/gallery"
              className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white/10 transition-colors font-semibold inline-block"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </section>

      <FooterSimple />
    </main>
  );
}
