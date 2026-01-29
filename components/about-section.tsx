'use client';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">About Us</h2>
            <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
              Nigerian Physicians Ontario (NPO) is a professional organization dedicated to supporting and advancing the careers of Nigerian healthcare professionals in Ontario. We provide a collaborative community for physicians, medical students, and healthcare practitioners.
            </p>
            <p className="text-lg text-foreground/80 mb-4 leading-relaxed">
              Our organization focuses on professional development, cultural integration, and contributing to the healthcare system while maintaining strong ties to our Nigerian heritage and medical traditions.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Through networking events, educational seminars, and community outreach programs, we empower Nigerian healthcare professionals to excel in their careers while giving back to both the local and international communities.
            </p>
          </div>
          <div className="bg-primary/10 rounded-2xl p-8 border-2 border-primary/20">
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">500+</div>
                <p className="text-foreground/70 text-lg">Active Members</p>
              </div>
              <div className="h-px bg-border"></div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">25+</div>
                <p className="text-foreground/70 text-lg">Events Annually</p>
              </div>
              <div className="h-px bg-border"></div>
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">10+</div>
                <p className="text-foreground/70 text-lg">Years of Impact</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
