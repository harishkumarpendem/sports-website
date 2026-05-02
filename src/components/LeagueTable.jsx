import { ChevronRight } from 'lucide-react'
import './LeagueTable.css'

export default function LeagueTable({ league, country, teams }) {
  return (
    <div className="league-table">
      <div className="league-header">
        <div className="league-info">
          <span className="league-flag" aria-hidden="true">⚽</span>
          <span className="league-name">{league}</span>
          <span className="league-country">{country}</span>
        </div>
        <ChevronRight size={16} className="league-chevron" />
      </div>

      <table className="standings-table" role="table">
        <thead>
          <tr>
            <th>Team</th>
            <th>D</th>
            <th>L</th>
            <th>Ga</th>
            <th>Gd</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team, i) => (
            <tr key={i}>
              <td className="team-cell">
                <span
                  className="team-dot"
                  style={{ background: team.color }}
                  aria-hidden="true"
                ></span>
                {team.name}
              </td>
              <td>{team.d}</td>
              <td>{team.l}</td>
              <td>{team.ga}</td>
              <td>{team.gd}</td>
              <td className="pts-cell">{team.pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
