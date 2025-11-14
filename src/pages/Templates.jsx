import { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { Check, Loader } from 'lucide-react'
import { usePortfolioStore } from '../store/portfolioStore'

const Templates = () => {
  const { portfolio, changeTemplate } = usePortfolioStore()
  const [loading, setLoading] = useState(null)

  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Clean and minimal design with glassmorphism effects',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
      colors: ['#6366F1', '#A855F7', '#EC4899']
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Corporate and elegant layout for business portfolios',
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&q=80',
      colors: ['#1E40AF', '#0EA5E9', '#06B6D4']
    },
    {
      id: 'creative',
      name: 'Creative',
      description: 'Bold and artistic design for creative professionals',
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80',
      colors: ['#F97316', '#EAB308', '#84CC16']
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Simple and elegant with focus on content',
      image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
      colors: ['#64748B', '#475569', '#334155']
    },
    {
      id: 'dark',
      name: 'Dark Mode',
      description: 'Sleek dark theme with neon accents',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
      colors: ['#10B981', '#14B8A6', '#06B6D4']
    },
    {
      id: 'gradient',
      name: 'Gradient',
      description: 'Vibrant gradient backgrounds and smooth transitions',
      image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800&q=80',
      colors: ['#8B5CF6', '#D946EF', '#F43F5E']
    }
  ]

  const handleSelectTemplate = async (templateId) => {
    setLoading(templateId)
    try {
      await changeTemplate(templateId)
      setTimeout(() => setLoading(null), 1000)
    } catch (error) {
      console.error('Template change error:', error)
      setLoading(null)
    }
  }

  return (
    <div className="max-w-7xl mx-auto py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold gradient-text">Choose Your Template</h1>
        <p className="text-gray-400 mt-1">
          Select a template that best represents your style. You can change it anytime.
        </p>
      </div>

      {/* Current Template Info */}
      {portfolio?.template && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4 mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Check className="w-5 h-5 text-green-400" />
              <span className="text-sm">
                Currently using:{' '}
                <span className="font-semibold">
                  {templates.find(t => t.id === portfolio.template)?.name || 'Modern'}
                </span>
              </span>
            </div>
            <span className="text-xs text-gray-400">Click any template to switch</span>
          </div>
        </motion.div>
      )}

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card overflow-hidden cursor-pointer transition-all hover:scale-105 ${
              portfolio?.template === template.id
                ? 'ring-2 ring-indigo-500'
                : ''
            }`}
            onClick={() => handleSelectTemplate(template.id)}
          >
            {/* Template Preview Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={template.image}
                alt={template.name}
                className="w-full h-full object-cover"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

              {/* Active Badge */}
              {portfolio?.template === template.id && (
                <div className="absolute top-3 right-3 glass-card px-3 py-1 flex items-center space-x-1">
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-xs font-medium">Active</span>
                </div>
              )}

              {/* Loading */}
              {loading === template.id && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Loader className="w-8 h-8 animate-spin text-white" />
                </div>
              )}

              {/* Color Palette */}
              <div className="absolute bottom-3 left-3 flex space-x-1">
                {template.colors.map((color, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full border-2 border-white/50"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Template Info */}
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-1">{template.name}</h3>
              <p className="text-sm text-gray-400">{template.description}</p>
            </div>

            {/* Select Button */}
            <div className="p-4 pt-0">
              <button
                className={`w-full py-2 rounded-lg transition-all ${
                  portfolio?.template === template.id
                    ? 'bg-green-500/20 text-green-400 cursor-default'
                    : 'glass-button'
                }`}
                disabled={loading === template.id || portfolio?.template === template.id}
              >
                {loading === template.id ? (
                  <span className="flex items-center justify-center space-x-2">
                    <Loader className="w-4 h-4 animate-spin" />
                    <span>Applying...</span>
                  </span>
                ) : portfolio?.template === template.id ? (
                  'Currently Active'
                ) : (
                  'Select Template'
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 glass-card p-6"
      >
        <h3 className="text-lg font-semibold mb-2">💡 Template Tips</h3>
        <ul className="space-y-2 text-sm text-gray-400">
          <li>• Templates are instantly applied to your portfolio</li>
          <li>• You can switch templates anytime without losing your content</li>
          <li>• Each template is fully responsive and mobile-friendly</li>
          <li>• Preview your portfolio to see how it looks with the new template</li>
        </ul>
      </motion.div>
    </div>
  )
}

export default Templates