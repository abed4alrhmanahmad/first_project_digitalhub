export default function Specialists() {
  const specialists = [
    {
      id: 1,
      icon: '',
      title: 'Covid-19 Test',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.',
      featured: false
    },
    {
      id: 2,
      icon: '',
      title: 'Heart Lungs',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.',
      featured: true
    },
    {
      id: 3,
      icon: '',
      title: 'Supplement',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.',
      featured: false
    },
    {
      id: 4,
      icon: '',
      title: 'Mental Health',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sem velit viverra amet faucibus.',
      featured: false
    }
  ];

  return (
    <section className="specialists">
      <h2>Our Consulting Specialists</h2>
      <div className="specialists-grid">
        {specialists.map(specialist => (
          <div key={specialist.id} className={`specialist-card ${specialist.featured ? 'featured' : ''}`}>
            <div className="specialist-icon">{specialist.icon}</div>
            <h3>{specialist.title}</h3>
            <p>{specialist.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
