import { useEffect, useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { 
  Plus, 
  Save, 
  Eye, 
  Trash2,
  Image as ImageIcon,
  Loader,
  CheckCircle
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { usePortfolioStore } from '../store/portfolioStore'
import { supabase } from '../lib/supabase'

const Dashboard = () => {
  const { user, profile } = useAuthStore()
  const { portfolio, fetchPortfolio, updateField, setLocalPortfolio } = usePortfolioStore()
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  // Local state for form fields
  const [formData, setFormData] = useState({
    about: '',
    education: [],
    skills: [],
    projects: [],
    achievements: [],
    contact: {}
  })

  useEffect(() => {
    if (user) {
      fetchPortfolio(user.id).then(() => setLoading(false))
    }
  }, [user, fetchPortfolio])

  useEffect(() => {
    if (portfolio) {
      setFormData({
        about: portfolio.about || '',
        education: portfolio.education || [],
        skills: portfolio.skills || [],
        projects: portfolio.projects || [],
        achievements: portfolio.achievements || [],
        contact: portfolio.contact || {}
      })
    }
  }, [portfolio])

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    // Update local store for live preview
    setLocalPortfolio({ [field]: value })
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      await updateField('about', formData.about)
      await updateField('education', formData.education)
      await updateField('skills', formData.skills)
      await updateField('projects', formData.projects)
      await updateField('achievements', formData.achievements)
      await updateField('contact', formData.contact)
      
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (error) {
      console.error('Save error:', error)
      alert('Failed to save changes')
    } finally {
      setSaving(false)
    }
  }

  // Education functions
  const addEducation = () => {
    handleChange('education', [
      ...formData.education,
      { degree: '', institute: '', year: '', description: '' }
    ])
  }

  const updateEducation = (index, field, value) => {
    const newEducation = [...formData.education]
    newEducation[index][field] = value
    handleChange('education', newEducation)
  }

  const removeEducation = (index) => {
    handleChange('education', formData.education.filter((_, i) => i !== index))
  }

  // Skills functions
  const addSkill = () => {
    const skillInput = document.getElementById('skillInput')
    const skill = skillInput.value.trim()
    if (skill && !formData.skills.includes(skill)) {
      handleChange('skills', [...formData.skills, skill])
      skillInput.value = ''
    }
  }

  const removeSkill = (skill) => {
    handleChange('skills', formData.skills.filter(s => s !== skill))
  }

  // Project functions
  const addProject = () => {
    handleChange('projects', [
      ...formData.projects,
      { title: '', description: '', image: '', link: '', technologies: [] }
    ])
  }

  const updateProject = (index, field, value) => {
    const newProjects = [...formData.projects]
    newProjects[index][field] = value
    handleChange('projects', newProjects)
  }

  const removeProject = (index) => {
    handleChange('projects', formData.projects.filter((_, i) => i !== index))
  }

  const uploadProjectImage = async (index, file) => {
    try {
      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}-${Date.now()}.${fileExt}`
      const filePath = `${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('project-images')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data } = supabase.storage
        .from('project-images')
        .getPublicUrl(filePath)

      updateProject(index, 'image', data.publicUrl)
    } catch (error) {
      console.error('Upload error:', error)
      alert('Failed to upload image')
    }
  }

  // Achievement functions
  const addAchievement = () => {
    const achievementInput = document.getElementById('achievementInput')
    const achievement = achievementInput.value.trim()
    if (achievement) {
      handleChange('achievements', [...formData.achievements, achievement])
      achievementInput.value = ''
    }
  }

  const removeAchievement = (index) => {
    handleChange('achievements', formData.achievements.filter((_, i) => i !== index))
  }

  // Contact functions
  const updateContact = (field, value) => {
    handleChange('contact', {
      ...formData.contact,
      [field]: value
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader className="w-8 h-8 animate-spin text-indigo-500" />
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold gradient-text">Portfolio Builder</h1>
          <p className="text-gray-400 mt-1">Build and customize your portfolio</p>
        </div>
        
        <div className="flex gap-3">
  <a
    href={`/portfolio/${profile?.username}`}
    target="_blank"
    rel="noopener noreferrer"
    className="glass-card px-4 py-2 flex items-center space-x-2 hover:bg-white/20 transition"
  >
    <Eye className="w-4 h-4" />
    <span>Preview</span>
  </a>

  <button
    onClick={handleSave}
    disabled={saving}
    className="glass-button flex items-center space-x-2"
  >
    {saving ? (
      <>
        <Loader className="w-4 h-4 animate-spin" />
        <span>Saving...</span>
      </>
    ) : saveSuccess ? (
      <>
        <CheckCircle className="w-4 h-4" />
        <span>Saved!</span>
      </>
    ) : (
      <>
        <Save className="w-4 h-4" />
        <span>Save Changes</span>
      </>
    )}
  </button>
</div>

      </div>

      <div className="space-y-8">
        {/* About Me Section */}
        <section id="about-me" className="glass-card p-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mr-3 text-sm">
              01
            </span>
            About Me
          </h2>
          <textarea
            value={formData.about}
            onChange={(e) => handleChange('about', e.target.value)}
            placeholder="Tell us about yourself, your passion, and what drives you..."
            className="glass-input w-full min-h-[150px] resize-y"
          />
        </section>

        {/* Education Section */}
        <section id="education" className="glass-card p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold flex items-center">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mr-3 text-sm">
                02
              </span>
              Education
            </h2>
            <button
              onClick={addEducation}
              className="glass-button text-sm flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Education</span>
            </button>
          </div>

          <div className="space-y-4">
            {formData.education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl backdrop-blur-lg bg-white/5 border border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Degree (e.g., BSc in Computer Science)"
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                    className="glass-input"
                  />
                  <input
                    type="text"
                    placeholder="Institute (e.g., MIT)"
                    value={edu.institute}
                    onChange={(e) => updateEducation(index, 'institute', e.target.value)}
                    className="glass-input"
                  />
                </div>
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="Year (e.g., 2020-2024)"
                    value={edu.year}
                    onChange={(e) => updateEducation(index, 'year', e.target.value)}
                    className="glass-input flex-1"
                  />
                  <button
                    onClick={() => removeEducation(index)}
                    className="p-3 rounded-xl backdrop-blur-lg bg-red-500/20 hover:bg-red-500/30 transition"
                  >
                    <Trash2 className="w-5 h-5 text-red-400" />
                  </button>
                </div>
                <textarea
                  placeholder="Description (optional)"
                  value={edu.description || ''}
                  onChange={(e) => updateEducation(index, 'description', e.target.value)}
                  className="glass-input w-full mt-4 min-h-[80px]"
                />
              </motion.div>
            ))}

            {formData.education.length === 0 && (
              <p className="text-gray-400 text-center py-8">No education added yet. Click "Add Education" to get started.</p>
            )}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="glass-card p-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mr-3 text-sm">
              03
            </span>
            Skills
          </h2>

          <div className="flex gap-2 mb-4">
            <input
              id="skillInput"
              type="text"
              placeholder="Enter a skill (e.g., React, Python, Design)"
              className="glass-input flex-1"
              onKeyPress={(e) => e.key === 'Enter' && addSkill()}
            />
            <button
              onClick={addSkill}
              className="glass-button"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {formData.skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card px-4 py-2 flex items-center space-x-2 group"
              >
                <span>{skill}</span>
                <button
                  onClick={() => removeSkill(skill)}
                  className="opacity-0 group-hover:opacity-100 transition"
                >
                  <Trash2 className="w-4 h-4 text-red-400" />
                </button>
              </motion.div>
            ))}
          </div>

          {formData.skills.length === 0 && (
            <p className="text-gray-400 text-center py-8">No skills added yet. Add your skills above.</p>
          )}
        </section>

        {/* Projects Section */}
        <section id="projects" className="glass-card p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold flex items-center">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mr-3 text-sm">
                04
              </span>
              Projects
            </h2>
            <button
              onClick={addProject}
              className="glass-button text-sm flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add Project</span>
            </button>
          </div>

          <div className="space-y-6">
            {formData.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl backdrop-blur-lg bg-white/5 border border-white/10"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input
                    type="text"
                    placeholder="Project Title"
                    value={project.title}
                    onChange={(e) => updateProject(index, 'title', e.target.value)}
                    className="glass-input"
                  />
                  <input
                    type="text"
                    placeholder="Project Link (optional)"
                    value={project.link || ''}
                    onChange={(e) => updateProject(index, 'link', e.target.value)}
                    className="glass-input"
                  />
                </div>

                <textarea
                  placeholder="Project Description"
                  value={project.description}
                  onChange={(e) => updateProject(index, 'description', e.target.value)}
                  className="glass-input w-full mb-4 min-h-[100px]"
                />

                {/* Image Upload */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Project Image</label>
                  {project.image ? (
                    <div className="relative">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover rounded-xl"
                      />
                      <button
                        onClick={() => updateProject(index, 'image', '')}
                        className="absolute top-2 right-2 p-2 rounded-lg bg-red-500/80 hover:bg-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="block cursor-pointer">
                      <div className="glass-card p-8 text-center hover:bg-white/20 transition">
                        <ImageIcon className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                        <p className="text-sm text-gray-400">Click to upload image</p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files[0]
                          if (file) uploadProjectImage(index, file)
                        }}
                      />
                    </label>
                  )}
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={() => removeProject(index)}
                    className="p-3 rounded-xl backdrop-blur-lg bg-red-500/20 hover:bg-red-500/30 transition"
                  >
                    <Trash2 className="w-5 h-5 text-red-400" />
                  </button>
                </div>
              </motion.div>
            ))}

            {formData.projects.length === 0 && (
              <p className="text-gray-400 text-center py-8">No projects added yet. Click "Add Project" to showcase your work.</p>
            )}
          </div>
        </section>

        {/* Achievements Section */}
        <section id="achievements" className="glass-card p-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mr-3 text-sm">
              05
            </span>
            Achievements
          </h2>

          <div className="flex gap-2 mb-4">
            <input
              id="achievementInput"
              type="text"
              placeholder="Enter an achievement"
              className="glass-input flex-1"
              onKeyPress={(e) => e.key === 'Enter' && addAchievement()}
            />
            <button
              onClick={addAchievement}
              className="glass-button"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2">
            {formData.achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-3 rounded-xl backdrop-blur-lg bg-white/5 border border-white/10"
              >
                <span>{achievement}</span>
                <button
                  onClick={() => removeAchievement(index)}
                  className="p-2 hover:bg-white/10 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4 text-red-400" />
                </button>
              </motion.div>
            ))}
          </div>

          {formData.achievements.length === 0 && (
            <p className="text-gray-400 text-center py-8">No achievements added yet. Add your accomplishments above.</p>
          )}
        </section>

        {/* Contact Section */}
        <section id="contact" className="glass-card p-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mr-3 text-sm">
              06
            </span>
            Contact Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                value={formData.contact.email || ''}
                onChange={(e) => updateContact('email', e.target.value)}
                className="glass-input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input
                type="tel"
                placeholder="+1 234 567 8900"
                value={formData.contact.phone || ''}
                onChange={(e) => updateContact('phone', e.target.value)}
                className="glass-input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">LinkedIn</label>
              <input
                type="url"
                placeholder="linkedin.com/in/yourprofile"
                value={formData.contact.linkedin || ''}
                onChange={(e) => updateContact('linkedin', e.target.value)}
                className="glass-input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">GitHub</label>
              <input
                type="url"
                placeholder="github.com/yourusername"
                value={formData.contact.github || ''}
                onChange={(e) => updateContact('github', e.target.value)}
                className="glass-input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Portfolio Website</label>
              <input
                type="url"
                placeholder="yourwebsite.com"
                value={formData.contact.website || ''}
                onChange={(e) => updateContact('website', e.target.value)}
                className="glass-input w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Twitter</label>
              <input
                type="text"
                placeholder="@yourusername"
                value={formData.contact.twitter || ''}
                onChange={(e) => updateContact('twitter', e.target.value)}
                className="glass-input w-full"
              />
            </div>
          </div>
        </section>
      </div>

      {/* Save Button (Sticky Bottom) */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={handleSave}
          disabled={saving}
          className="glass-button px-6 py-3 flex items-center space-x-2 shadow-2xl hover:scale-105 transition-transform"
        >
          {saving ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              <span>Saving...</span>
            </>
          ) : saveSuccess ? (
            <>
              <CheckCircle className="w-5 h-5" />
              <span>Saved!</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Save All Changes</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default Dashboard