'use client';

export default function EventsSection() {
  const pastEvents = [
    {
      id: 1,
      title: 'Canadian PAD & NPO Educational Event',
      date: 'January 2025',
      location: 'Ontario',
      description:
        'An inspiring educational event featuring distinguished physicians discussing latest advancements in medical practice and professional development.',
      image: 'https://images.lyfstudios.ca/CANPADNPO-2025/n-Zr9BZd',
      category: 'Educational',
    },
    {
      id: 2,
      title: 'Professional Networking Gala',
      date: 'December 2024',
      location: 'Toronto',
      description:
        'Brought together healthcare professionals from diverse backgrounds to foster meaningful connections and collaborations.',
      category: 'Networking',
    },
    {
      id: 3,
      title: 'Medical Advancement Seminar',
      date: 'November 2024',
      location: 'Virtual',
      description:
        'A comprehensive seminar on latest trends in healthcare technology and clinical practices led by industry experts.',
      category: 'Seminar',
    },
    {
      id: 4,
      title: 'Community Health Outreach',
      date: 'October 2024',
      location: 'Toronto',
      description:
        'Our physicians volunteered in providing health screenings and education to underserved communities.',
      category: 'Community',
    },
    {
      id: 5,
      title: 'Leadership & Mentorship Workshop',
      date: 'September 2024',
      location: 'Online',
      description:
        'Interactive workshop focused on developing leadership skills and mentoring the next generation of healthcare professionals.',
      category: 'Workshop',
    },
    {
      id: 6,
      title: 'Annual General Meeting',
      date: 'August 2024',
      location: 'Toronto',
      description:
        'Our organization\'s AGM featuring keynote speeches, member discussions, and election of new board members.',
      category: 'Meeting',
    },
  ];

  return (
    <section id="events" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground text-center mb-4">
          Past Events
        </h2>
        <p className="text-lg text-foreground/70 text-center mb-16 max-w-2xl mx-auto">
          Explore the impactful events we've organized to advance professional development and community engagement
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {pastEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-lg transition-shadow"
            >
              {event.image && (
                <div className="relative h-48 bg-gradient-to-b from-primary/20 to-primary/5 flex items-center justify-center overflow-hidden">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                    {event.category}
                  </span>
                  <span className="text-sm text-foreground/60">{event.date}</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{event.title}</h3>
                <div className="flex items-center gap-2 text-foreground/70 mb-4">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {event.location}
                </div>
                <p className="text-foreground/80 leading-relaxed mb-4">{event.description}</p>
                <button className="text-primary font-semibold hover:text-primary/80 transition-colors flex items-center gap-2">
                  Learn More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors">
            View All Events
          </button>
        </div>
      </div>
    </section>
  );
}
