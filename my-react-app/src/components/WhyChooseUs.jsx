export default function WhyChooseUs() {
  const reasons = [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
  ];

  return (
    <section className="why-choose-us">
      <div className="why-image">
        <img src="dr.webp" alt="Doctor" />
      </div>
      <div className="why-content">
        <h2>Why You Choose Us?</h2>
        <ul className="reasons-list">
          {reasons.map((reason, index) => (
            <li key={index}>
              <span className="checkmark">✓</span>
              {reason}
            </li>
          ))}
        </ul>
        <a href="#" className="learn-more">Learn More →</a>
      </div>
    </section>
  );
}
