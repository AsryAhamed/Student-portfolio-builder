import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Palette, 
  Settings, 
  FileText,
  Briefcase,
  Award,
  GraduationCap,
  Mail
} from 'lucide-react'

const Sidebar = () => {
  const links = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/templates', icon: Palette, label: 'Templates' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ]

  const sections = [
    { icon: FileText, label: 'About Me' },
    { icon: GraduationCap, label: 'Education' },
    { icon: Briefcase, label: 'Projects' },
    { icon: Award, label: 'Achievements' },
    { icon: Mail, label: 'Contact' },
  ]

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 backdrop-blur-lg bg-white/5 border-r border-white/10 overflow-y-auto">
      <div className="p-6 space-y-8">
        {/* Main Navigation */}
        <div>
          <h3 className="text-xs uppercase text-gray-400 font-semibold mb-4">Navigation</h3>
          <nav className="space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-gray-400 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <link.icon className="w-5 h-5" />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Portfolio Sections */}
        <div>
          <h3 className="text-xs uppercase text-gray-400 font-semibold mb-4">Portfolio Sections</h3>
          <div className="space-y-2">
            {sections.map((section, index) => (
              <button
                key={index}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/10 hover:text-white transition"
                onClick={() => {
                  // Scroll to section in dashboard
                  const element = document.getElementById(section.label.toLowerCase().replace(' ', '-'))
                  element?.scrollIntoView({ behavior: 'smooth' })
                }}
              >
                <section.icon className="w-5 h-5" />
                <span>{section.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar