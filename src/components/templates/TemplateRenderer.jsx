import ModernTemplate from './ModernTemplate'
import ProfessionalTemplate from './ProfessionalTemplate'
import CreativeTemplate from './CreativeTemplate'

const TemplateRenderer = ({ template, profile, portfolio }) => {
  switch (template) {
    case 'professional':
      return <ProfessionalTemplate profile={profile} portfolio={portfolio} />
    case 'creative':
      return <CreativeTemplate profile={profile} portfolio={portfolio} />
    case 'minimal':
    case 'dark':
    case 'gradient':
    case 'modern':
    default:
      return <ModernTemplate profile={profile} portfolio={portfolio} />
  }
}

export default TemplateRenderer