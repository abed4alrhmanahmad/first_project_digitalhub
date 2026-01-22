function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>
          Find & Search Your <span>Favourite</span> Doctor
        </h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="search-box">
          <input type="text" placeholder="Doctor's Name" />
          <input type="text" placeholder="Location" />
          <button>🔍</button>
        </div>
        
      </div>

      <div className="hero-image">
        <img src="/dr.webp" alt="Doctor" />
        <img src="/semi_circle.webp" alt="circle" />

      </div>
    </section>
  );
}

export default Hero;
