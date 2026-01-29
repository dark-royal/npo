'use client';

export default function MissionVisionSection() {
  return (
    <section id="mission" className="py-20 bg-primary/5">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mb-16">
          Our Mission & Vision
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-primary/20 rounded-full p-4">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-primary">Mission</h3>
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">
              To provide a supportive community for Nigerian healthcare professionals in Ontario, fostering professional excellence, facilitating knowledge exchange, and promoting cultural integration while contributing meaningfully to healthcare advancement and community development.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-secondary/20 rounded-full p-4">
                <svg
                  className="w-8 h-8 text-secondary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-secondary">Vision</h3>
            </div>
            <p className="text-lg text-foreground/80 leading-relaxed">
              To establish Nigerian Physicians Ontario as the leading professional organization recognized for excellence in healthcare education, mentorship, and advocacy. We aspire to be a bridge between the Nigerian medical community and Ontario's healthcare system.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-16 bg-white rounded-2xl p-8 border border-border">
          <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Our Core Values</h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h4 className="font-bold text-foreground mb-2">Collaboration</h4>
              <p className="text-foreground/70 text-sm">Working together to achieve shared goals</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h4 className="font-bold text-foreground mb-2">Education</h4>
              <p className="text-foreground/70 text-sm">Continuous learning and professional growth</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💡</span>
              </div>
              <h4 className="font-bold text-foreground mb-2">Excellence</h4>
              <p className="text-foreground/70 text-sm">Commitment to highest standards</p>
            </div>
            <div className="text-center">
              <div className="bg-primary/10 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">❤️</span>
              </div>
              <h4 className="font-bold text-foreground mb-2">Integrity</h4>
              <p className="text-foreground/70 text-sm">Ethical practice and honest leadership</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
