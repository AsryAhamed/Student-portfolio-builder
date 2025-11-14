// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Mail, Phone, Linkedin, Github, Globe, Twitter, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { downloadPortfolioAsHTML } from '../../utils/htmlExport'

const ProfessionalTemplate = ({ profile, portfolio }) => {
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
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900">
      {/* Professional Header - Blue Theme */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {profile?.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.full_name}
                className="w-32 h-32 rounded-full border-4 border-white shadow-xl"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-white text-blue-600 flex items-center justify-center text-4xl font-bold">
                {profile?.full_name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
            
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl font-bold mb-2">{profile?.full_name || 'User'}</h1>
              <p className="text-xl text-blue-100 mb-4">{profile?.bio || 'Professional'}</p>
              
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
                      className="bg-white/20 hover:bg-white/30 p-3 rounded-lg transition"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {Icon && <Icon className="w-5 h-5" />}
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Download Button */}
            <button 
              onClick={() => downloadPortfolioAsHTML(profile?.username, profile, portfolio)}
              className="bg-white/20 hover:bg-white/30 px-6 py-3 rounded-lg transition flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download HTML</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* About */}
        {about && (
          <section className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4 border-b-2 border-blue-600 pb-2">
              Professional Summary
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">{about}</p>
          </section>
        )}

        {/* Experience/Projects */}
        {projects.length > 0 && (
          <section className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 border-b-2 border-blue-600 pb-2">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {projects.map((project, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">{project.description}</p>
                  {project.link && (
                    <a
                      href={project.link}
                      className="text-blue-600 hover:underline text-sm"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Project →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 border-b-2 border-blue-600 pb-2">
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">{edu.institute}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500">{edu.year}</p>
                  {edu.description && (
                    <p className="text-gray-600 dark:text-gray-400 mt-1">{edu.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 border-b-2 border-blue-600 pb-2">
              Core Competencies
            </h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <section className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6 border-b-2 border-blue-600 pb-2">
              Achievements & Certifications
            </h2>
            <ul className="space-y-2">
              {achievements.map((achievement, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-600 mr-2">▪</span>
                  <span className="text-gray-700 dark:text-gray-300">{achievement}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 py-8 text-center text-gray-600 dark:text-gray-400">
        <p>Built with Portfolio Builder</p>
        <Link to="/" className="text-blue-600 hover:text-blue-700 mt-2 inline-block">
          Create your own →
        </Link>
      </footer>
    </div>
  )
}

export default ProfessionalTemplate
