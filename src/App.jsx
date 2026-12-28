import './App.css'

const vehicles = [
  {
    name: '5-seater',
    seats: 5,
    type: 'Comfort for smaller groups',
    detail: 'Choose between a sedan and a compact hatchback.',
    models: ['Honda Amaze', 'Maruti Suzuki Wagon R'],
    image: '/cars/amaze.jpg',
    alt: 'Honda Amaze sedan',
  },
  {
    name: '7-seater',
    seats: 7,
    type: 'Room for the whole family',
    detail: 'Extra space for family, friends, and everything you bring along.',
    models: ['Maruti Suzuki Ertiga'],
    image: '/cars/ertiga.jpg',
    alt: 'Maruti Suzuki Ertiga MPV',
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4.2 10h11.6m-4.8-4.8 4.8 4.8-4.8 4.8" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="TraviCo home">
          <span className="brand-mark"><PinIcon /></span>
          <span>traviCo</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#rides">Our cars</a>
          <a href="#areas">Pickup areas</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="#contact">
          Get in touch <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> CHANDIGARH TRICITY · KARNAL</div>
            <h1>Your journey,<br />your <em>TraviCo.</em></h1>
            <p className="hero-description">
              Need a ride for the family, a day out, or the road ahead?
              Choose the car that fits your plans and get in touch with us.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">
                Contact us <ArrowIcon />
              </a>
              <span className="hero-note">5 or 7 seats, you choose.</span>
            </div>
            <div className="hero-points">
              <span><span className="check-mark">✓</span> 5-seater cars</span>
              <span><span className="check-mark">✓</span> 7-seater cars</span>
              <span><span className="check-mark">✓</span> Local service</span>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/cars/ertiga.jpg" alt="Maruti Suzuki Ertiga 7-seater" />
            <div className="image-shade" />
            <div className="photo-caption">
              <span className="caption-kicker">7-SEATER FAMILY RIDE</span>
              <span>Maruti Suzuki Ertiga</span>
            </div>
            <div className="hero-model-badge">
              <span>7</span>
              <small>SEATS</small>
            </div>
          </div>
          <div className="hero-index"><span>01</span> / THE JOURNEY STARTS HERE</div>
        </section>

        <section className="rides-section section-wrap" id="rides">
          <div className="section-heading">
            <div>
              <span className="section-kicker">A RIDE FOR EVERY PLAN</span>
              <h2>Find your fit.</h2>
            </div>
            <p>Pick the space you need. We’ll help with the rest.</p>
          </div>
          <div className="vehicle-grid">
            {vehicles.map((vehicle) => (
              <article className="vehicle-card" key={vehicle.name}>
                <div className="vehicle-image">
                  <img src={vehicle.image} alt={vehicle.alt} loading="lazy" />
                  <span className="seat-badge">{vehicle.seats} SEATS</span>
                </div>
                <div className="vehicle-info">
                  <div>
                    <span className="vehicle-type">{vehicle.type}</span>
                    <h3>{vehicle.name}</h3>
                    <p>{vehicle.detail}</p>
                    <ul className="vehicle-models">
                      {vehicle.models.map((model) => <li key={model}>{model}</li>)}
                    </ul>
                  </div>
                  <a className="round-link" href="#contact" aria-label={`Enquire about a ${vehicle.name}`}>
                    <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="photo-credits">
            Photos:{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Suzuki_Ertiga_NC_FL_1.5_GLX_Hybrid_Snow_White_Pearl.jpg" target="_blank" rel="noreferrer">
              Ertiga by Ethan Llamas, CC BY-SA 4.0
            </a>
            {' · '}
            <a href="https://commons.wikimedia.org/wiki/File:Honda_Amaze_India_Side_View.jpg" target="_blank" rel="noreferrer">
              Amaze by Saiphani02, CC0
            </a>
          </p>
        </section>

        <section className="why-section" id="areas">
          <div className="why-inner">
            <div className="why-copy">
              <span className="section-kicker">PICKUP LOCATIONS</span>
              <h2>Areas we cover.</h2>
              <p>
                Pickup available across Chandigarh, the Tricity, and nearby
                towns, as well as Karnal and surrounding areas.
              </p>
              <a className="text-link" href="#contact">Ask about your pickup <ArrowIcon /></a>
            </div>
            <div className="area-list">
              <article className="area-card">
                <span className="area-pin"><PinIcon /></span>
                <div>
                  <span className="area-label">CHANDIGARH & NEARBY</span>
                  <h3>Tricity & nearby towns</h3>
                  <ul className="area-tags">
                    <li>Chandigarh</li>
                    <li>Mohali</li>
                    <li>Panchkula</li>
                    <li>Zirakpur</li>
                    <li>Barwala</li>
                    <li>Dera Bassi</li>
                    <li>Ambala Cantt</li>
                  </ul>
                </div>
              </article>
              <article className="area-card">
                <span className="area-pin"><PinIcon /></span>
                <div>
                  <span className="area-label">KARNAL & NEARBY</span>
                  <h3>Karnal & nearby towns</h3>
                  <ul className="area-tags">
                    <li>Karnal</li>
                    <li>Kurukshetra (KUK)</li>
                    <li>Yamunanagar (YNR)</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-intro">
            <span className="section-kicker">WE’RE JUST A CALL AWAY</span>
            <h2>Let’s get you<br />on your way.</h2>
            <p>Tell us where you’re headed and whether you need 5 or 7 seats.</p>
          </div>
          <div className="contact-card">
            <span className="demo-label">DEMO CONTACT — REPLACE BEFORE PUBLISHING</span>
            <a className="contact-row" href="tel:+919416145759">
              <span className="contact-icon" aria-hidden="true">↗</span>
              <span><small>CALL</small><strong>+91 94161 45759</strong></span>
              <ArrowIcon />
            </a>
            <a className="contact-row" href="https://wa.me/919416145759" target="_blank" rel="noreferrer">
              <span className="contact-icon contact-icon-text" aria-hidden="true">WA</span>
              <span><small>WHATSAPP</small><strong>+91 94161 45759</strong></span>
              <ArrowIcon />
            </a>
            <a className="contact-row" href="mailto:hit8708542@gmail.com">
              <span className="contact-icon" aria-hidden="true">@</span>
              <span><small>EMAIL</small><strong>hit8708542@gmail.com</strong></span>
              <ArrowIcon />
            </a>
            <div className="contact-areas">
              <PinIcon />
              <span>Chandigarh Tricity <i /> Karnal</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark"><PinIcon /></span>
          <span>traviCo</span>
        </a>
        <span>Car bookings for Chandigarh Tricity and Karnal.</span>
        <a href="#contact">Get in touch <ArrowIcon /></a>
        <small>© {new Date().getFullYear()} TraviCo. Travel your way.</small>
      </footer>
    </>
  )
}

export default App
