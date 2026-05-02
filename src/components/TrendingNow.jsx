import { ChevronLeft, ChevronRight } from 'lucide-react'
import './TrendingNow.css'

export default function TrendingNow() {
  return (
    <div className="trending-section">
      <div className="section-header">
        <h2 className="section-title">Trending Now</h2>
        <div className="nav-arrows">
          <button className="arrow-btn" aria-label="Previous trending">
            <ChevronLeft size={16} />
          </button>
          <button className="arrow-btn" aria-label="Next trending">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="trending-card">
        <div className="trending-match">
          <div className="trending-team">
            <img
              src="https://ui-avatars.com/api/?name=CH&background=0d47a1&color=fff&size=36&bold=true"
              alt="Chelsea"
            />
          </div>
          <div className="trending-info">
            <span className="trending-league">Premier League</span>
            <div className="trending-score">
              <span>1</span>
              <span className="trending-colon">:</span>
              <span>2</span>
            </div>
            <div className="trending-names">
              <span>Chelsea</span>
              <span className="trending-live-dot" aria-hidden="true"></span>
              <span>Leicester C</span>
            </div>
          </div>
          <div className="trending-team">
            <img
              src="https://ui-avatars.com/api/?name=LC&background=1565c0&color=fff&size=36&bold=true"
              alt="Leicester C"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
