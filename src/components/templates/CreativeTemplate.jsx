// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Mail, Github, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { downloadPortfolioAsHTML } from '../../utils/htmlExport'

const CreativeTemplate = ({ profile, portfolio }) => {
  const about = portfolio?.about || ''
  const education = portfolio?.education || []
  const skills = portfolio?.skills || []
  const projects = portfolio?.projects || []
  const achievements = portfolio?.achievements || []
  const contact = portfolio?.contact || {}

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900">
      {/* Creative Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 opacity-10"></div>
        
        <div className="max-w-6xl mx-auto px-4 py-20 relative">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center"
          >
            {profile?.avatar ? (
              <img
                src={profile.avatar}
                alt={profile.full_name}
                className="w-40 h-40 rounded-full mx-auto mb-6 border-8 border-white shadow-2xl"
              />
            ) : (
              <div className="w-40 h-40 rounded-full mx-auto mb-6 bg-gradient-to-r from-orange-400 to-pink-600 flex items-center justify-center text-6xl font-bold text-white">
                {profile?.full_name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
            )}
            
            <h1 className="text-6xl font-black mb-4 bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              {profile?.full_name || 'Creative Professional'}
            </h1>
            
            <p className="text-2xl text-gray-700 dark:text-gray-300 mb-8 font-light">
              {profile?.bio || 'Creative Designer & Developer'}
            </p>

            <div className="flex justify-center gap-4 mb-6">
              {contact.email && (
                <a href={`mailto:${contact.email}`} className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-3 rounded-full hover:scale-110 transition">
                  <Mail className="w-5 h-5" />
                </a>
              )}
              {contact.github && (
                <a href={`https://${contact.github}`} className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full hover:scale-110 transition" target="_blank" rel="noopener noreferrer">
                  <Github className="w-5 h-5" />
                </a>
              )}
            </div>

            {/* Download Button */}
            <button 
              onClick={() => downloadPortfolioAsHTML(profile?.username, profile, portfolio)}
              className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white px-8 py-3 rounded-full hover:scale-105 transition flex items-center space-x-2 mx-auto"
            >
              <Download className="w-5 h-5" />
              <span>Download HTML</span>
            </button>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* About */}
        {about && (
          <section className="mb-16 bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl">
            <h2 className="text-4xl font-black mb-6 text-center bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
              ✨ About Me
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed whitespace-pre-wrap text-center max-w-3xl mx-auto">
              {about}
            </p>
          </section>
        )}

        {/* Projects Grid - Creative Layout */}
        {projects.length > 0 && (
          <section className="mb-16">
            <h2 className="text-4xl font-black mb-8 text-center bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
              ✨ Featured Work
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2"
                >
                  {project.image && (
                    <img src={project.image} alt={project.title} className="w-full h-64 object-cover" />
                  )}
                  <div className="p-6">
                    <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                    {project.link && (
                      <a
                        href={project.link}
                        className="inline-block bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-2 rounded-full hover:scale-105 transition"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Project
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Skills - Creative Bubbles */}
        {skills.length > 0 && (
          <section className="mb-16">
            <h2 className="text-4xl font-black mb-8 text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              🎨 Skills & Tools
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              {skills.map((skill, index) => (
                <motion.span
                  key={index}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white px-6 py-3 rounded-full text-lg font-semibold shadow-lg"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className="mb-16 bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-xl">
            <h2 className="text-4xl font-black mb-6 text-center bg-gradient-to-r from-purple-500 to-pink-600 bg-clip-text text-transparent">
              🎓 Education
            </h2>
            <div className="space-y-4 max-w-2xl mx-auto">
              {education.map((edu, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">{edu.degree}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{edu.institute}</p>
                  <p className="text-sm text-gray-500">{edu.year}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Achievements */}
        {achievements.length > 0 && (
          <section className="mb-16">
            <h2 className="text-4xl font-black mb-8 text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              🏆 Achievements
            </h2>
            <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
                >
                  <p className="text-gray-700 dark:text-gray-300">{achievement}</p>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 py-8 text-center text-gray-600 dark:text-gray-400">
        <p>Built with Portfolio Builder</p>
        <Link to="/" className="text-pink-600 hover:text-pink-700 mt-2 inline-block font-semibold">
          Create your own →
        </Link>
      </footer>
    </div>
  )
}

export default CreativeTemplate
