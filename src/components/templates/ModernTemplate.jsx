// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Globe, 
  Twitter,
  ExternalLink,
  Download
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { downloadPortfolioAsHTML } from '../../utils/htmlExport'

const ModernTemplate = ({ profile, portfolio }) => {
  const contactIcons = {
    email: Mail,
    phone: Phone,
    linkedin: Linkedin,
    github: Github,
    website: Globe,
    twitter: Twitter
  }

  const about = portfolio?.about || ''
  const education = portfolio?.education || []
  const skills = portfolio?.skills || []
  const projects = portfolio?.projects || []
  const achievements = portfolio?.achievements || []
  const contact = portfolio?.contact || {}

  return (
    <div id="portfolio-content" className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 mb-8"
        >
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar */}
            {profile?.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.full_name || 'User'}
                className="w-32 h-32 rounded-full object-cover ring-4 ring-white/20"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-4xl font-bold">
                {profile?.full_name?.charAt(0)?.toUpperCase() || profile?.username?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-bold gradient-text mb-2">
                {profile?.full_name || 'Unnamed User'}
              </h1>
              <p className="text-gray-400 text-lg mb-4">@{profile?.username || 'user'}</p>
              {profile?.bio && (
                <p className="text-gray-300 mb-4">{profile.bio}</p>
              )}

              {/* Social Links */}
              {contact && Object.keys(contact).length > 0 && (
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  {Object.entries(contact).map(([key, value]) => {
                    if (!value) return null
                    const Icon = contactIcons[key]
                    return (
                      <a
                        key={key}
                        href={
                          key === 'email' ? `mailto:${value}` :
                          key === 'phone' ? `tel:${value}` :
                          value.startsWith('http') ? value : `https://${value}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-card p-3 hover:bg-white/20 transition"
                        title={key}
                      >
                        {Icon && <Icon className="w-5 h-5" />}
                      </a>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Download HTML Button */}
            <button 
              onClick={() => downloadPortfolioAsHTML(profile?.username, profile, portfolio)}
              className="glass-button flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download HTML</span>
            </button>
          </div>
        </motion.header>

        {/* About Me */}
        {about && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 mb-8"
          >
            <h2 className="text-2xl font-bold mb-4 gradient-text">About Me</h2>
            <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{about}</p>
          </motion.section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 mb-8"
          >
            <h2 className="text-2xl font-bold mb-6 gradient-text">Education</h2>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="border-l-2 border-indigo-500 pl-4">
                  <h3 className="text-xl font-semibold">{edu.degree || 'Degree'}</h3>
                  <p className="text-gray-400">{edu.institute || 'Institute'}</p>
                  <p className="text-sm text-gray-500">{edu.year || ''}</p>
                  {edu.description && (
                    <p className="text-gray-300 mt-2">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-8 mb-8"
          >
            <h2 className="text-2xl font-bold mb-6 gradient-text">Skills</h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="glass-card px-4 py-2 text-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 mb-8"
          >
            <h2 className="text-2xl font-bold mb-6 gradient-text">Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="backdrop-blur-lg bg-white/5 rounded-xl border border-white/10 overflow-hidden hover:bg-white/10 transition"
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title || 'Project'}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{project.title || 'Untitled Project'}</h3>
                    <p className="text-gray-400 mb-4">{project.description || 'No description'}</p>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-indigo-400 hover:text-indigo-300 transition"
                      >
                        <span>View Project</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-8 mb-8"
          >
            <h2 className="text-2xl font-bold mb-6 gradient-text">Achievements</h2>
            <ul className="space-y-3">
              {achievements.map((achievement, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.05 }}
                  className="flex items-start space-x-3"
                >
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 flex-shrink-0"></div>
                  <span className="text-gray-300">{achievement}</span>
                </motion.li>
              ))}
            </ul>
          </motion.section>
        )}

        {/* Empty State */}
        {!about && education.length === 0 && skills.length === 0 && projects.length === 0 && achievements.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card p-12 text-center"
          >
            <p className="text-gray-400 text-lg">This portfolio is under construction. Check back soon!</p>
          </motion.div>
        )}

        {/* Footer */}
        <footer className="text-center py-8 text-gray-400">
          <p>Built with Portfolio Builder</p>
          <Link to="/" className="text-indigo-400 hover:text-indigo-300 mt-2 inline-block">
            Create your own →
          </Link>
        </footer>
      </div>
    </div>
  )
}

export default ModernTemplate
