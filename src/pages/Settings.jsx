import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'
import { 
  User, 
  Mail, 
  Camera, 
  Save, 
  Loader,
  CheckCircle,
  AlertCircle,
  Trash2
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { supabase } from '../lib/supabase'

const Settings = () => {
  const { profile, updateProfile } = useAuthStore()
  
  const [formData, setFormData] = useState({
    full_name: '',
    username: '',
    bio: '',
    avatar: ''
  })
  
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        username: profile.username || '',
        bio: profile.bio || '',
        avatar: profile.avatar || ''
      })
    }
  }, [profile])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const uploadAvatar = async (file) => {
    try {
      setUploading(true)
      
      const fileExt = file.name.split('.').pop()
      const fileName = `${profile.id}-${Date.now()}.${fileExt}`
      const filePath = `${fileName}`

      // Delete old avatar if exists
      if (formData.avatar) {
        const oldPath = formData.avatar.split('/').pop()
        await supabase.storage.from('avatars').remove([oldPath])
      }

      // Upload new avatar
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file)

      if (uploadError) throw uploadError

      const { data } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath)

      setFormData(prev => ({
        ...prev,
        avatar: data.publicUrl
      }))
    } catch (error) {
      console.error('Upload error:', error)
      setError('Failed to upload avatar')
    } finally {
      setUploading(false)
    }
  }

  const removeAvatar = () => {
    setFormData(prev => ({
      ...prev,
      avatar: ''
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await updateProfile(formData)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      console.error('Update error:', err)
      setError(err.message || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold gradient-text">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account settings and profile</p>
      </div>

      {/* Success Message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-green-500/20 border border-green-500/50 flex items-start space-x-3"
        >
          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-green-200">Profile updated successfully!</p>
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 rounded-xl bg-red-500/20 border border-red-500/50 flex items-start space-x-3"
        >
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-200">{error}</p>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Avatar Section */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Profile Picture</h2>
          
          <div className="flex items-center space-x-6">
            {/* Avatar Display */}
            <div className="relative">
              {formData.avatar ? (
                <img
                  src={formData.avatar}
                  alt="Avatar"
                  className="w-24 h-24 rounded-full object-cover"
                />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center">
                  <User className="w-12 h-12" />
                </div>
              )}
              
              {uploading && (
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                  <Loader className="w-6 h-6 animate-spin" />
                </div>
              )}
            </div>

            {/* Upload Controls */}
            <div className="flex-1">
              <label className="glass-button inline-flex items-center space-x-2 cursor-pointer">
                <Camera className="w-4 h-4" />
                <span>Upload Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files[0]
                    if (file) uploadAvatar(file)
                  }}
                />
              </label>
              
              {formData.avatar && (
                <button
                  type="button"
                  onClick={removeAvatar}
                  className="ml-3 p-2 rounded-lg backdrop-blur-lg bg-red-500/20 hover:bg-red-500/30 transition"
                >
                  <Trash2 className="w-4 h-4 text-red-400" />
                </button>
              )}
              
              <p className="text-sm text-gray-400 mt-2">
                JPG, PNG or GIF. Max size 2MB.
              </p>
            </div>
          </div>
        </div>

        {/* Basic Info */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
          
          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="glass-input pl-10 w-full"
                  required
                />
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-medium mb-2">Username</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  placeholder="johndoe"
                  className="glass-input pl-10 w-full"
                  required
                  disabled
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Your portfolio URL: yourapp.com/portfolio/{formData.username}
              </p>
              <p className="text-xs text-yellow-400 mt-1">
                Username cannot be changed after registration
              </p>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium mb-2">Bio</label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell us a bit about yourself..."
                className="glass-input w-full min-h-[100px] resize-y"
              />
              <p className="text-xs text-gray-400 mt-1">
                {formData.bio.length}/200 characters
              </p>
            </div>
          </div>
        </div>

        {/* Account Info */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Account Information</h2>
          
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-white/10">
              <span className="text-gray-400">Email</span>
              <span>{profile?.id}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/10">
              <span className="text-gray-400">Account Created</span>
              <span>{new Date(profile?.created_at).toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">Account ID</span>
              <span className="font-mono text-xs">{profile?.id?.slice(0, 8)}...</span>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="glass-button px-8 py-3 flex items-center space-x-2"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : success ? (
              <>
                <CheckCircle className="w-5 h-5" />
                <span>Saved!</span>
              </>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Settings