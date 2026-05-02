import { ChevronLeft, ChevronRight } from 'lucide-react'
import LiveMatchCard from './LiveMatchCard'
import LeagueTable from './LeagueTable'
import TrendingNow from './TrendingNow'
import './LeftPanel.css'

export default function LeftPanel() {
  return (
    <div className="left-panel">
      <div className="section-header">
        <h2 className="section-title">Live Matches</h2>
        <div className="nav-arrows">
          <button className="arrow-btn" aria-label="Previous">
            <ChevronLeft size={16} />
          </button>
          <button className="arrow-btn" aria-label="Next">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <LiveMatchCard
        league="Premier League"
        homeTeam="Chelsea"
        awayTeam="Leicester C"
        homeScore={1}
        awayScore={2}
        minute="69:33"
        odds={['1.8', '2.1', '1.3']}
      />

      <LeagueTable
        league="Premier League"
        country="England"
        teams={[
          { name: 'Liverpool', color: '#e74c5a', d: 6, l: 2, ga: 21, gd: 16, pts: 33 },
          { name: 'Man United', color: '#e74c5a', d: 3, l: 3, ga: 24, gd: 9, pts: 33 },
          { name: 'Leicester City', color: '#2196f3', d: 2, l: 5, ga: 11, gd: 10, pts: 32 },
          { name: 'Villareal', color: '#ffc107', d: 8, l: 2, ga: 10, gd: 16, pts: 32 },
          { name: 'Villareal', color: '#ffc107', d: 8, l: 2, ga: 10, gd: 16, pts: 32 },
        ]}
      />

      <LeagueTable
        league="La Liga"
        country="Spain"
        teams={[
          { name: 'Liverpool', color: '#e74c5a', d: 6, l: 2, ga: 21, gd: 16, pts: 33 },
          { name: 'Man United', color: '#e74c5a', d: 3, l: 3, ga: 24, gd: 9, pts: 33 },
          { name: 'Leicester City', color: '#2196f3', d: 2, l: 5, ga: 11, gd: 10, pts: 32 },
          { name: 'Villareal', color: '#ffc107', d: 8, l: 2, ga: 10, gd: 16, pts: 32 },
          { name: 'Villareal', color: '#ffc107', d: 8, l: 2, ga: 10, gd: 16, pts: 32 },
        ]}
      />

      <TrendingNow />
    </div>
  )
}
