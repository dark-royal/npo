import Header from '@/components/header-simple';
import FooterSimple from '@/components/footer-simple';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <main className="bg-gradient-to-b from-blue-50 via-white to-blue-50 min-h-screen">
            <Header />

            {/* Hero Section */}
            <section className="py-16 px-6 text-center bg-gradient-to-r from-teal-600 to-teal-700">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-5xl font-bold text-white mb-4">
                        About NPO
                    </h1>
                    <p className="text-lg text-teal-50 max-w-2xl mx-auto">
                        Uniting Nigerian physicians across Ontario to serve, support, and celebrate our community
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="max-w-6xl mx-auto px-6 py-16">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            Nigerian Physicians Ontario (NPO) was founded to create a vibrant community of
                            Nigerian healthcare professionals across Ontario. We believe in the power of unity,
                            cultural celebration, and professional excellence.
                        </p>
                        <p className="text-gray-600 mb-4 leading-relaxed">
                            Our organization brings together physicians, medical students, and healthcare professionals
                            who share Nigerian heritage and a commitment to serving our communities with excellence.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            Through cultural events, professional development, and community service, we celebrate
                            our heritage while making meaningful contributions to healthcare in Ontario.
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-teal-100 to-blue-100 rounded-2xl h-96 flex items-center justify-center">
                        <div className="text-center p-8">
                            <div className="w-24 h-24 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <p className="text-gray-600 font-medium">Add your team photo here</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="bg-white py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Mission & Vision</h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Mission */}
                        <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8">
                            <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                            <p className="text-gray-600 leading-relaxed">
                                To unite Nigerian physicians and healthcare professionals in Ontario, providing a
                                platform for networking, professional development, and cultural celebration while
                                making positive contributions to our communities.
                            </p>
                        </div>

                        {/* Vision */}
                        <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-2xl p-8">
                            <div className="w-12 h-12 bg-teal-600 rounded-lg flex items-center justify-center mb-4">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
                            <p className="text-gray-600 leading-relaxed">
                                To be the leading organization for Nigerian healthcare professionals in Ontario,
                                recognized for excellence in healthcare delivery, cultural preservation, and
                                community service.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="max-w-6xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Unity</h3>
                        <p className="text-gray-600">
                            Bringing together Nigerian physicians as one community
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Excellence</h3>
                        <p className="text-gray-600">
                            Committed to the highest standards in healthcare and service
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Service</h3>
                        <p className="text-gray-600">
                            Dedicated to serving our communities with compassion
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-teal-600 to-teal-700 py-16 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Join Our Community
                    </h2>
                    <p className="text-teal-50 mb-8 text-lg">
                        Be part of a vibrant community of Nigerian healthcare professionals making a difference.
                    </p>
                    <Link
                        href="/register"
                        className="inline-block bg-white text-teal-600 px-8 py-3 rounded-lg hover:bg-gray-50 transition-colors font-semibold shadow-lg"
                    >
                        Get Involved
                    </Link>
                </div>
            </section>

            <FooterSimple />
        </main>
    );
}
