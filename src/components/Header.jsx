import { Search, Bell, Mail, MessageSquare, Heart } from 'lucide-react'
import './Header.css'

const navItems = ['Live Match', 'Scorecard', 'Commentary', 'Players', 'My Matches']

export default function Header() {
  return (
    <header className="header">
      <nav className="header-nav" aria-label="Page navigation">
        {navItems.map((item) => (
          <a
            key={item}
            href="#"
            className={`header-nav-item ${item === 'Live Match' ? 'active' : ''}`}
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="header-search">
        <Search size={16} className="search-icon" />
        <input
          type="text"
          placeholder="Search Matches, Players, Stats ..."
          aria-label="Search matches, players, and stats"
        />
      </div>

      <div className="header-actions">
        <button className="header-icon-btn" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <button className="header-icon-btn" aria-label="Messages">
          <Mail size={18} />
        </button>
        <button className="header-icon-btn" aria-label="Chat">
          <MessageSquare size={18} />
        </button>
        <button className="header-icon-btn" aria-label="Favorites">
          <Heart size={18} />
        </button>
        <div className="header-profile">
          <div className="profile-avatar">
            <img
              src="https://ui-avatars.com/api/?name=Jane+Doe&background=2196f3&color=fff&size=32"
              alt="Jane Doe profile"
            />
          </div>
          <span className="profile-name">Jane Doe</span>
          <span className="profile-chevron">▾</span>
        </div>
      </div>
    </header>
  )
}
