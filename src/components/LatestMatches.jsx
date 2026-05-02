import { Clock, MapPin, Heart, ArrowRight } from 'lucide-react'
import './LatestMatches.css'

const matches = [
  {
    home: { name: 'Barcelona', abbr: 'BAR', bg: 'a50044' },
    away: { name: 'Real Mardid', abbr: 'RMA', bg: 'febe10', color: '000' },
    time: '5:00 PM',
    location: 'Spain',
    liked: true,
  },
  {
    home: { name: 'NY Yorks', abbr: 'NYY', bg: '1565c0' },
    away: { name: 'NY Yorks', abbr: 'NYY', bg: 'e74c5a' },
    time: '5:00 PM',
    location: 'London',
    liked: true,
  },
  {
    home: { name: 'NY Yorks', abbr: 'NYY', bg: '1565c0' },
    away: { name: 'NY Yorks', abbr: 'NYY', bg: '4caf50' },
    time: '5:00 PM',
    location: 'London',
    liked: true,
  },
  {
    home: { name: 'NY Yorks', abbr: 'NYY', bg: 'ff9800' },
    away: { name: 'NY Yorks', abbr: 'NYY', bg: '9c27b0' },
    time: '5:00 PM',
    location: 'London',
    liked: false,
  },
]

export default function LatestMatches() {
  return (
    <div className="latest-matches">
      <div className="latest-header">
        <h2 className="latest-title">Latest Matches</h2>
        <div className="latest-filters">
          <span className="filter-label">Filter :</span>
          <button className="filter-btn">
            Football <span aria-hidden="true">▾</span>
          </button>
          <button className="filter-btn">
            Anywhere <span aria-hidden="true">▾</span>
          </button>
          <a href="#" className="view-all">View All</a>
        </div>
      </div>

      <div className="matches-list">
        {matches.map((match, i) => (
          <div key={i} className="match-row">
            <div className="match-row-team">
              <img
                src={`https://ui-avatars.com/api/?name=${match.home.abbr}&background=${match.home.bg}&color=${match.home.color || 'fff'}&size=36&bold=true`}
                alt={match.home.name}
                className="match-row-logo"
              />
              <span className="match-row-name">{match.home.name}</span>
            </div>

            <span className="match-row-vs">vs</span>

            <div className="match-row-team">
              <img
                src={`https://ui-avatars.com/api/?name=${match.away.abbr}&background=${match.away.bg}&color=${match.away.color || 'fff'}&size=36&bold=true`}
                alt={match.away.name}
                className="match-row-logo"
              />
              <span className="match-row-name">{match.away.name}</span>
            </div>

            <div className="match-row-detail">
              <Clock size={14} />
              <span>{match.time}</span>
            </div>

            <div className="match-row-detail">
              <MapPin size={14} />
              <span>{match.location}</span>
            </div>

            <button
              className={`match-row-heart ${match.liked ? 'liked' : ''}`}
              aria-label={match.liked ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart size={16} fill={match.liked ? '#e74c5a' : 'none'} />
            </button>

            <a href="#" className="match-row-details-link">
              View Details <ArrowRight size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
