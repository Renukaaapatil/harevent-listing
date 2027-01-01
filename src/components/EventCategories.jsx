import { Heart, Briefcase, Cake, Gem, Music } from 'lucide-react';

const OCCASIONS = [
  {
    id: 'Wedding',
    title: 'Weddings',
    desc: 'Mandap, photo, glam & royal feasts',
    icon: Heart,
  },
  {
    id: 'Corporate Event',
    title: 'Corporate Events',
    desc: 'Summits, offsites & awards nights',
    icon: Briefcase,
  },
  {
    id: 'Birthday Party',
    title: 'Birthday Parties',
    desc: 'Milestone decor, catering & DJs',
    icon: Cake,
  },
  {
    id: 'Engagement',
    title: 'Engagements',
    desc: 'Pastel lounges, stylists & portraits',
    icon: Gem,
  },
  {
    id: 'Concert & Gala',
    title: 'Concerts & Galas',
    desc: 'Live bands, lighting & grand venues',
    icon: Music,
  },
];

export default function EventCategories({ activeEvent, onSelectEvent }) {
  return (
    <section className="section" id="events">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">Browse by Occasion</span>
            <h2 className="section-title">Plan Every Celebration</h2>
            <p className="section-subtitle">
              Tap an event type to filter matching specialists instantly.
            </p>
          </div>
        </div>

        <div className="occasion-grid">
          {OCCASIONS.map((item) => {
            const Icon = item.icon;
            const isActive = activeEvent === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`occasion-card ${isActive ? 'active' : ''}`}
                onClick={() => onSelectEvent(isActive ? 'all' : item.id)}
                aria-pressed={isActive}
              >
                <span className="occasion-icon">
                  <Icon size={20} />
                </span>
                <div>
                  <h3 className="occasion-title">{item.title}</h3>
                  <p className="occasion-desc">{item.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
