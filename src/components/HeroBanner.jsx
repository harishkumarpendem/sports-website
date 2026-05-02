import { Clock, MapPin } from 'lucide-react'
import './HeroBanner.css'

export default function HeroBanner() {
  return (
    <div className="hero-banner">
      <div className="hero-player">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=300&h=400&fit=crop&crop=top"
          alt="Featured player"
          className="player-image"
        />
      </div>

      <div className="hero-match-info">
        <h1 className="hero-team-name">BARCELONA</h1>
        <h1 className="hero-team-name">REAL MARDID</h1>
        <div className="hero-teams-badges">
          <img
            src="https://ui-avatars.com/api/?name=BAR&background=a50044&color=fff&size=24&bold=true"
            alt="Barcelona"
          />
          <span className="hero-vs">vs</span>
          <img
            src="https://ui-avatars.com/api/?name=RMA&background=febe10&color=000&size=24&bold=true"
            alt="Real Madrid"
          />
        </div>
        <div className="hero-details">
          <span className="hero-detail">
            <Clock size={14} />
            5:00 PM
          </span>
          <span className="hero-detail">
            <MapPin size={14} />
            Spain
          </span>
        </div>
      </div>

      <div className="hero-promo">
        <div className="promo-content">
          <p className="promo-amount">Up To $50</p>
          <p className="promo-text">Free Matched</p>
          <button className="promo-btn">
            Join Now <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </div>
  )
}
