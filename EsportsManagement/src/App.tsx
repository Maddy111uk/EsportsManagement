import { useMemo, useState } from 'react'
import './App.css'

type Team = {
  id: string
  name: string
  abbreviation: string
  region: string
  seed: string
  players: string[]
}

const navigationItems = [
  {
    label: 'Dashboard',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h7v7H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 13h7v7H4z" />
      </svg>
    ),
    active: true,
  },
  {
    label: 'Teams',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.31 0-6 1.79-6 4v2h12v-2c0-2.21-2.69-4-6-4Z" />
      </svg>
    ),
  },
  {
    label: 'Matches',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h16v2H4zm2 4h12v2H6zm-2 4h16v2H4zm2 4h12v2H6z" />
      </svg>
    ),
  },
  {
    label: 'Brackets',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 3h6v3h-6z" />
      </svg>
    ),
  },
  {
    label: 'Standings',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 21v-8h4v8zm5 0V3h4v18zm5 0v-11h4v11z" />
      </svg>
    ),
  },
]

const schedule = [
  {
    id: 'match-01',
    stage: 'Upper Final',
    date: 'Jun 21, 17:00 UTC',
    teams: ['Fnatic', 'Paper Rex'],
    venue: 'Arena Reykjavík',
  },
  {
    id: 'match-02',
    stage: 'Lower Final',
    date: 'Jun 22, 19:30 UTC',
    teams: ['Sentinels', 'T1'],
    venue: 'Arena Reykjavík',
  },
  {
    id: 'match-03',
    stage: 'Grand Final',
    date: 'Jun 24, 20:00 UTC',
    teams: ['Winner Upper', 'Winner Lower'],
    venue: 'Arena Reykjavík',
  },
]

const matchDetail = {
  stage: 'Upper Final',
  map: 'Sunset',
  startTime: 'Jun 21, 17:00 UTC',
  teams: ['Fnatic', 'Paper Rex'],
  scores: [13, 10],
  agents: {
    fnatic: ['Jett', 'Skye', 'Omen', 'Viper', 'Cypher'],
    paperRex: ['Raze', 'Fade', 'Brimstone', 'Killjoy', 'Harbor'],
  },
}

const bracketRounds = [
  {
    title: 'Quarterfinals',
    matches: [
      {
        id: 'qf-1',
        teams: ['Fnatic', 'DRX'],
        scores: [2, 0],
        winner: 'Fnatic',
      },
      {
        id: 'qf-2',
        teams: ['Sentinels', 'LOUD'],
        scores: [2, 1],
        winner: 'Sentinels',
      },
    ],
  },
  {
    title: 'Semifinals',
    matches: [
      {
        id: 'sf-1',
        teams: ['Fnatic', 'Paper Rex'],
        scores: [2, 1],
        winner: 'Fnatic',
      },
      {
        id: 'sf-2',
        teams: ['Sentinels', 'T1'],
        scores: [0, 2],
        winner: 'T1',
      },
    ],
  },
  {
    title: 'Finals',
    matches: [
      {
        id: 'gf',
        teams: ['Fnatic', 'T1'],
        scores: [3, 1],
        winner: 'Fnatic',
      },
    ],
  },
]

const leagueStandings = [
  { rank: 1, team: 'Fnatic', points: 24, matchesPlayed: 12, wins: 10, losses: 2, differential: '+45' },
  { rank: 2, team: 'Sentinels', points: 21, matchesPlayed: 12, wins: 9, losses: 3, differential: '+32' },
  { rank: 3, team: 'Paper Rex', points: 18, matchesPlayed: 12, wins: 8, losses: 4, differential: '+18' },
  { rank: 4, team: 'T1', points: 15, matchesPlayed: 12, wins: 7, losses: 5, differential: '+12' },
  { rank: 5, team: 'LOUD', points: 12, matchesPlayed: 12, wins: 6, losses: 6, differential: '+5' },
  { rank: 6, team: 'DRX', points: 9, matchesPlayed: 12, wins: 4, losses: 8, differential: '-7' },
]

let teamCounter = 0
const createBlankTeam = (): Team => {
  teamCounter += 1
  return {
    id: `team-${teamCounter}`,
    name: '',
    abbreviation: '',
    region: '',
    seed: '',
    players: Array.from({ length: 5 }, () => ''),
  }
}

function App() {
  const [teams, setTeams] = useState<Team[]>([])

  const registeredPlayers = useMemo(
    () => teams.reduce((total, team) => total + team.players.filter(Boolean).length, 0),
    [teams],
  )

  const headerStats = useMemo(
    () => [
      { label: 'Active Teams', value: teams.length.toString(), accent: 'primary' },
      { label: 'Scheduled Matches', value: schedule.length.toString(), accent: 'secondary' },
      { label: 'Registered Players', value: registeredPlayers.toString(), accent: 'tertiary' },
    ],
    [registeredPlayers, teams.length],
  )

  const handleAddTeam = () => {
    setTeams((prev) => [...prev, createBlankTeam()])
  }

  const updateTeam = (teamId: string, updater: (team: Team) => Team) => {
    setTeams((prev) => prev.map((team) => (team.id === teamId ? updater(team) : team)))
  }

  const handleTeamFieldChange = (teamId: string, field: 'name' | 'abbreviation' | 'region' | 'seed', value: string) => {
    updateTeam(teamId, (team) => ({ ...team, [field]: value }))
  }

  const handlePlayerChange = (teamId: string, slotIndex: number, value: string) => {
    updateTeam(teamId, (team) => ({
      ...team,
      players: team.players.map((player, index) => (index === slotIndex ? value : player)),
    }))
  }

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar-branding">
          <span className="sidebar-pulse" aria-hidden="true" />
          <p className="sidebar-subtitle">Valorant League</p>
          <h1 className="sidebar-title">Command Nexus</h1>
        </div>
        <nav className="sidebar-navigation" aria-label="Primary">
          {navigationItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`nav-button${item.active ? ' is-active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p className="sidebar-season">International Split · Stage 2</p>
          <div className="status-chip">Systems Nominal</div>
        </div>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-copy">
            <p className="header-subtitle">Live Operations Console</p>
            <h2 className="header-title">Valorant Esports Management Dashboard</h2>
          </div>
          <div className="header-stat-group">
            {headerStats.map((stat) => (
              <div key={stat.label} className={`header-stat header-stat-${stat.accent}`}>
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </header>
        <div className="dashboard-grid">
          <section className="section-card team-management" aria-labelledby="team-management-title">
            <div className="section-heading">
              <h3 id="team-management-title" className="section-title">
                Teams &amp; Player Rosters
              </h3>
              <p className="section-description">Manage active squads and in-game leaders</p>
            </div>
            <div className="team-card-grid">
              {teams.length === 0 && (
                <div className="team-empty-state">
                  <p>No teams registered yet.</p>
                  <p>Add your first Valorant roster to begin tracking.</p>
                </div>
              )}
              {teams.map((team) => (
                <article key={team.id} className="team-card">
                  <div className="team-card-header">
                    <div className="logo-placeholder">
                      <input
                        value={team.abbreviation}
                        onChange={(event) => handleTeamFieldChange(team.id, 'abbreviation', event.target.value.toUpperCase())}
                        placeholder="TAG"
                        aria-label="Team abbreviation"
                        maxLength={4}
                        className="abbreviation-input"
                      />
                    </div>
                    <input
                      className="team-name-input"
                      value={team.name}
                      onChange={(event) => handleTeamFieldChange(team.id, 'name', event.target.value)}
                      placeholder="Enter team name"
                      aria-label="Team name"
                    />
                  </div>
                  <ul className="player-grid">
                    {team.players.map((player, index) => (
                      <li key={`${team.id}-player-${index}`} className="player-item">
                        <input
                          className="player-input"
                          value={player}
                          onChange={(event) => handlePlayerChange(team.id, index, event.target.value)}
                          placeholder={`Player ${index + 1}`}
                          aria-label={`Player slot ${index + 1}`}
                        />
                      </li>
                    ))}
                  </ul>
                  <div className="team-metadata">
                    <input
                      className="metadata-input"
                      value={team.region}
                      onChange={(event) => handleTeamFieldChange(team.id, 'region', event.target.value)}
                      placeholder="Region"
                      aria-label="Team region"
                    />
                    <input
                      className="metadata-input"
                      value={team.seed}
                      onChange={(event) => handleTeamFieldChange(team.id, 'seed', event.target.value)}
                      placeholder="Seed"
                      aria-label="Team seed"
                    />
                  </div>
                </article>
              ))}
            </div>
            <button type="button" className="accent-button" onClick={handleAddTeam}>
              Add New Team
            </button>
          </section>

          <section className="section-card schedule-card" aria-labelledby="match-schedule-title">
            <div className="section-heading">
              <h3 id="match-schedule-title" className="section-title">
                Upcoming Matches
              </h3>
              <p className="section-description">Sync broadcast schedules and venue details</p>
            </div>
            <div className="schedule-list">
              {schedule.map((match) => (
                <article key={match.id} className="schedule-item">
                  <div className="schedule-header">
                    <span className="match-stage">{match.stage}</span>
                    <span className="match-date">{match.date}</span>
                  </div>
                  <div className="match-versus">
                    <span className="team-label">{match.teams[0]}</span>
                    <span className="versus-divider">vs</span>
                    <span className="team-label">{match.teams[1]}</span>
                  </div>
                  <p className="match-venue">{match.venue}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="section-card match-entry-card" aria-labelledby="match-entry-title">
            <div className="section-heading">
              <h3 id="match-entry-title" className="section-title">
                Match Result Entry
              </h3>
              <p className="section-description">Record scores and agent compositions</p>
            </div>
            <div className="match-meta">
              <span className="meta-chip">{matchDetail.stage}</span>
              <span className="meta-chip">{matchDetail.map}</span>
              <span className="meta-chip">{matchDetail.startTime}</span>
            </div>
            <form className="match-form">
              <div className="scoreboard-inputs">
                {matchDetail.teams.map((team, index) => (
                  <label key={team} className="score-input">
                    <span className="score-label">{team}</span>
                    <input
                      type="number"
                      min="0"
                      defaultValue={matchDetail.scores[index]}
                      className="score-field"
                    />
                  </label>
                ))}
              </div>
              <div className="agent-lineup">
                <div className="agent-column">
                  <h4 className="agent-column-label">Fnatic Agent Picks</h4>
                  <div className="agent-grid">
                    {matchDetail.agents.fnatic.map((agent) => (
                      <div key={agent} className="agent-slot">
                        <span className="agent-icon" aria-hidden="true">
                          {agent.slice(0, 1)}
                        </span>
                        <span className="agent-name">{agent}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="agent-column">
                  <h4 className="agent-column-label">Paper Rex Agent Picks</h4>
                  <div className="agent-grid">
                    {matchDetail.agents.paperRex.map((agent) => (
                      <div key={agent} className="agent-slot">
                        <span className="agent-icon" aria-hidden="true">
                          {agent.slice(0, 1)}
                        </span>
                        <span className="agent-name">{agent}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <button type="submit" className="accent-button">
                Record Match Result
              </button>
            </form>
          </section>

          <section className="section-card bracket-card" aria-labelledby="bracket-title">
            <div className="section-heading">
              <h3 id="bracket-title" className="section-title">
                Elimination Bracket
              </h3>
              <p className="section-description">Track progression with illuminated paths</p>
            </div>
            <div className="bracket-grid">
              {bracketRounds.map((round) => (
                <div key={round.title} className="bracket-round">
                  <h4 className="bracket-round-title">{round.title}</h4>
                  {round.matches.map((match) => (
                    <div key={match.id} className="bracket-match">
                      {match.teams.map((team, index) => (
                        <div
                          key={team}
                          className={`bracket-team${match.winner === team ? ' is-advancing' : ''}`}
                        >
                          <span className="bracket-team-name">{team}</span>
                          {match.scores && (
                            <span className="bracket-team-score">{match.scores[index]}</span>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section className="section-card standings-card" aria-labelledby="standings-title">
            <div className="section-heading">
              <h3 id="standings-title" className="section-title">
                League Standings
              </h3>
              <p className="section-description">Auto-calculated performance rankings</p>
            </div>
            <div className="table-wrapper">
              <table className="standings-table">
                <thead>
                  <tr>
                    <th scope="col">Rank</th>
                    <th scope="col">Team</th>
                    <th scope="col">Pts</th>
                    <th scope="col">MP</th>
                    <th scope="col">W</th>
                    <th scope="col">L</th>
                    <th scope="col">RD</th>
                  </tr>
                </thead>
                <tbody>
                  {leagueStandings.map((row) => (
                    <tr key={row.team}>
                      <td>{row.rank}</td>
                      <td>{row.team}</td>
                      <td>{row.points}</td>
                      <td>{row.matchesPlayed}</td>
                      <td>{row.wins}</td>
                      <td>{row.losses}</td>
                      <td>{row.differential}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
