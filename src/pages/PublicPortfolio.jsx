import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Loader, ArrowLeft } from 'lucide-react'
import { usePortfolioStore } from '../store/portfolioStore'
import ModernTemplate from '../components/templates/ModernTemplate'
import ProfessionalTemplate from '../components/templates/ProfessionalTemplate'
import CreativeTemplate from '../components/templates/CreativeTemplate'

const PublicPortfolio = () => {
  const { username } = useParams()
  const { fetchPortfolioByUsername, portfolio } = usePortfolioStore()
  const [profileData, setProfileData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadPortfolio = async () => {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchPortfolioByUsername(username)
        setProfileData(data)
      } catch (err) {
        console.error('Error loading portfolio:', err)
        setError('Portfolio not found')
      } finally {
        setLoading(false)
      }
    }

    if (username) {
      loadPortfolio()
    }
  }, [username, fetchPortfolioByUsername])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="glass-card p-8">
          <Loader className="w-12 h-12 animate-spin text-indigo-500 mx-auto" />
          <p className="text-gray-400 mt-4">Loading portfolio...</p>
        </div>
      </div>
    )
  }

  if (error || !profileData || !portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="glass-card p-12 text-center max-w-md">
          <h1 className="text-4xl font-bold gradient-text mb-4">404</h1>
          <p className="text-gray-400 mb-6">Portfolio not found.</p>
          <Link to="/" className="glass-button inline-flex items-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    )
  }

  // Render template based on selection
  const renderTemplate = () => {
    switch (portfolio?.template) {
      case 'professional':
        return <ProfessionalTemplate profile={profileData} portfolio={portfolio} />
      case 'creative':
        return <CreativeTemplate profile={profileData} portfolio={portfolio} />
      case 'minimal':
      case 'dark':
      case 'gradient':
      case 'modern':
      default:
        return <ModernTemplate profile={profileData} portfolio={portfolio} />
    }
  }

  return renderTemplate()
}

export default PublicPortfolio