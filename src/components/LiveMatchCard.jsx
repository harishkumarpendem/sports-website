import './LiveMatchCard.css'

export default function LiveMatchCard({ league, homeTeam, awayTeam, homeScore, awayScore, minute, odds }) {
  return (
    <div className="live-match-card">
      <div className="match-teams">
        <div className="team-side">
          <div className="team-logo home">
            <img
              src="https://ui-avatars.com/api/?name=CH&background=0d47a1&color=fff&size=40&bold=true"
              alt={homeTeam}
            />
          </div>
          <span className="team-name">{homeTeam}</span>
        </div>

        <div className="match-score-area">
          <span className="league-badge">{league}</span>
          <div className="score-display">
            <span className="score">{homeScore}</span>
            <span className="score-separator">:</span>
            <span className="score">{awayScore}</span>
          </div>
          <span className="match-minute">
            <span className="live-dot" aria-hidden="true"></span>
            {minute}
          </span>
        </div>

        <div className="team-side">
          <div className="team-logo away">
            <img
              src="https://ui-avatars.com/api/?name=LC&background=1565c0&color=fff&size=40&bold=true"
              alt={awayTeam}
            />
          </div>
          <span className="team-name">{awayTeam}</span>
        </div>
      </div>

      <div className="match-odds">
        {odds.map((odd, i) => (
          <button key={i} className="odd-btn">{odd}</button>
        ))}
      </div>
    </div>
  )
}
