export default function EventsSimple() {
  const events = [
    {
      id: 1,
      title: 'Annual Medical Conference 2024',
      date: 'October 15, 2024',
      location: 'Toronto Convention Centre',
      category: 'Conference',
      description: 'Join us for our flagship annual conference featuring keynote speakers and networking opportunities.',
    },
    {
      id: 2,
      title: 'Professional Development Workshop',
      date: 'September 10, 2024',
      location: 'Ontario Medical Centre',
      category: 'Workshop',
      description: 'Enhance your clinical and professional skills with expert-led workshops.',
    },
    {
      id: 3,
      title: 'Healthcare Mentorship Program Launch',
      date: 'August 20, 2024',
      location: 'Virtual Event',
      category: 'Program',
      description: 'Connect with experienced mentors and advance your career in healthcare.',
    },
    {
      id: 4,
      title: 'Cultural Celebration Night',
      date: 'July 25, 2024',
      location: 'Richmond Hill Community Centre',
      category: 'Social',
      description: 'Celebrate our Nigerian heritage with food, music, and community fellowship.',
    },
    {
      id: 5,
      title: 'CME Continuing Education Series',
      date: 'June 18, 2024',
      location: 'Online',
      category: 'Education',
      description: 'Accredited continuing medical education sessions on latest healthcare topics.',
    },
    {
      id: 6,
      title: 'New Members Orientation',
      date: 'May 12, 2024',
      location: 'Toronto',
      category: 'Orientation',
      description: 'Welcome session for new members to learn about NPO and connect with peers.',
    },
  ];

  return (
    <section id="events" className="bg-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-4xl font-bold text-gray-900 mb-12 text-balance">Past Events</h3>

        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event) => (
            <div key={event.id} className="bg-white p-8 rounded-lg border border-gray-200">
              <div className="flex gap-4 mb-4">
                <span className="text-xs font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full">
                  {event.category}
                </span>
              </div>

              <h4 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h4>

              <p className="text-gray-600 mb-6">{event.description}</p>

              <div className="space-y-2 text-sm text-gray-600 border-t pt-4">
                <p>
                  <span className="font-semibold text-gray-900">Date:</span> {event.date}
                </p>
                <p>
                  <span className="font-semibold text-gray-900">Location:</span> {event.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
