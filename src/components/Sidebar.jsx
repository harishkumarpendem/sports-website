import {
  LayoutGrid, Users, BarChart3, Trophy, Pencil, PenTool,
  Volleyball, Menu
} from 'lucide-react'
import './Sidebar.css'

const sidebarItems = [
  { icon: LayoutGrid, active: true },
  { icon: Users },
  { icon: BarChart3 },
  { icon: Trophy },
  { icon: Pencil },
  { icon: PenTool },
  { icon: Volleyball },
]

export default function Sidebar() {
  return (
    <aside className="sidebar" role="navigation" aria-label="Main navigation">
      <button className="sidebar-menu-btn" aria-label="Toggle menu">
        <Menu size={22} />
      </button>
      <nav className="sidebar-nav">
        {sidebarItems.map((item, i) => (
          <button
            key={i}
            className={`sidebar-item ${item.active ? 'active' : ''}`}
            aria-label={`Navigation item ${i + 1}`}
          >
            <item.icon size={20} />
          </button>
        ))}
      </nav>
    </aside>
  )
}
