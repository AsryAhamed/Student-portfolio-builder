export const downloadPortfolioAsHTML = (username, profile, portfolio) => {
  const about = portfolio?.about || ''
  const education = portfolio?.education || []
  const skills = portfolio?.skills || []
  const projects = portfolio?.projects || []
  const achievements = portfolio?.achievements || []
  const contact = portfolio?.contact || {}

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${profile?.full_name || 'Portfolio'} - Portfolio</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 20px;
            overflow: hidden;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 60px 40px;
            text-align: center;
        }

        .avatar {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            margin: 0 auto 20px;
            border: 5px solid white;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            ${profile?.avatar ? `background: url('${profile.avatar}') center/cover;` : `background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; font-size: 60px; font-weight: bold;`}
        }

        .name {
            font-size: 48px;
            font-weight: bold;
            margin-bottom: 10px;
        }

        .username {
            font-size: 20px;
            opacity: 0.9;
            margin-bottom: 15px;
        }

        .bio {
            font-size: 18px;
            opacity: 0.95;
            max-width: 600px;
            margin: 0 auto;
        }

        .social-links {
            display: flex;
            justify-content: center;
            gap: 15px;
            margin-top: 25px;
        }

        .social-link {
            background: rgba(255, 255, 255, 0.2);
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            text-decoration: none;
            transition: all 0.3s;
            font-weight: 500;
        }

        .social-link:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: translateY(-2px);
        }

        .content {
            padding: 40px;
        }

        .section {
            margin-bottom: 50px;
        }

        .section-title {
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 25px;
            color: #667eea;
            border-bottom: 3px solid #667eea;
            padding-bottom: 10px;
        }

        .about-text {
            font-size: 18px;
            line-height: 1.8;
            color: #555;
            white-space: pre-wrap;
        }

        .education-item {
            border-left: 3px solid #667eea;
            padding-left: 20px;
            margin-bottom: 25px;
        }

        .education-degree {
            font-size: 22px;
            font-weight: bold;
            color: #333;
            margin-bottom: 5px;
        }

        .education-institute {
            font-size: 18px;
            color: #666;
            margin-bottom: 5px;
        }

        .education-year {
            font-size: 14px;
            color: #999;
            margin-bottom: 10px;
        }

        .education-description {
            color: #555;
            line-height: 1.6;
        }

        .skills-container {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
        }

        .skill-tag {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 10px 20px;
            border-radius: 25px;
            font-weight: 500;
            font-size: 16px;
        }

        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }

        .project-card {
            border: 2px solid #e0e0e0;
            border-radius: 15px;
            overflow: hidden;
            transition: all 0.3s;
        }

        .project-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .project-image {
            width: 100%;
            height: 200px;
            object-fit: cover;
            background: #f0f0f0;
        }

        .project-content {
            padding: 20px;
        }

        .project-title {
            font-size: 22px;
            font-weight: bold;
            margin-bottom: 10px;
            color: #333;
        }

        .project-description {
            color: #666;
            margin-bottom: 15px;
            line-height: 1.6;
        }

        .project-link {
            color: #667eea;
            text-decoration: none;
            font-weight: 500;
            display: inline-flex;
            align-items: center;
            gap: 5px;
        }

        .project-link:hover {
            text-decoration: underline;
        }

        .achievements-list {
            list-style: none;
        }

        .achievement-item {
            padding: 15px 0;
            border-bottom: 1px solid #e0e0e0;
            display: flex;
            align-items: flex-start;
            gap: 15px;
        }

        .achievement-item:last-child {
            border-bottom: none;
        }

        .achievement-bullet {
            width: 12px;
            height: 12px;
            background: #667eea;
            border-radius: 50%;
            margin-top: 5px;
            flex-shrink: 0;
        }

        .achievement-text {
            color: #555;
            font-size: 16px;
            line-height: 1.6;
        }

        .footer {
            background: #f8f9fa;
            padding: 30px;
            text-align: center;
            color: #666;
        }

        .footer a {
            color: #667eea;
            text-decoration: none;
            font-weight: 500;
        }

        @media print {
            body {
                padding: 0;
                background: white;
            }
            .container {
                box-shadow: none;
            }
        }

        @media (max-width: 768px) {
            .header {
                padding: 40px 20px;
            }
            .name {
                font-size: 36px;
            }
            .content {
                padding: 20px;
            }
            .section-title {
                font-size: 24px;
            }
            .projects-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <header class="header">
            <div class="avatar">${!profile?.avatar ? (profile?.full_name?.charAt(0)?.toUpperCase() || 'U') : ''}</div>
            <h1 class="name">${profile?.full_name || 'Portfolio'}</h1>
            <p class="username">@${profile?.username || 'user'}</p>
            ${profile?.bio ? `<p class="bio">${profile.bio}</p>` : ''}
            
            ${Object.keys(contact).length > 0 ? `
            <div class="social-links">
                ${contact.email ? `<a href="mailto:${contact.email}" class="social-link">📧 Email</a>` : ''}
                ${contact.phone ? `<a href="tel:${contact.phone}" class="social-link">📱 Phone</a>` : ''}
                ${contact.linkedin ? `<a href="https://${contact.linkedin}" class="social-link" target="_blank">💼 LinkedIn</a>` : ''}
                ${contact.github ? `<a href="https://${contact.github}" class="social-link" target="_blank">💻 GitHub</a>` : ''}
                ${contact.website ? `<a href="https://${contact.website}" class="social-link" target="_blank">🌐 Website</a>` : ''}
                ${contact.twitter ? `<a href="https://twitter.com/${contact.twitter.replace('@', '')}" class="social-link" target="_blank">🐦 Twitter</a>` : ''}
            </div>
            ` : ''}
        </header>

        <!-- Content -->
        <div class="content">
            ${about ? `
            <section class="section">
                <h2 class="section-title">About Me</h2>
                <p class="about-text">${about}</p>
            </section>
            ` : ''}

            ${education.length > 0 ? `
            <section class="section">
                <h2 class="section-title">Education</h2>
                ${education.map(edu => `
                    <div class="education-item">
                        <div class="education-degree">${edu.degree || 'Degree'}</div>
                        <div class="education-institute">${edu.institute || 'Institute'}</div>
                        <div class="education-year">${edu.year || ''}</div>
                        ${edu.description ? `<div class="education-description">${edu.description}</div>` : ''}
                    </div>
                `).join('')}
            </section>
            ` : ''}

            ${skills.length > 0 ? `
            <section class="section">
                <h2 class="section-title">Skills</h2>
                <div class="skills-container">
                    ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </section>
            ` : ''}

            ${projects.length > 0 ? `
            <section class="section">
                <h2 class="section-title">Projects</h2>
                <div class="projects-grid">
                    ${projects.map(project => `
                        <div class="project-card">
                            ${project.image ? `<img src="${project.image}" alt="${project.title}" class="project-image">` : ''}
                            <div class="project-content">
                                <h3 class="project-title">${project.title || 'Untitled Project'}</h3>
                                <p class="project-description">${project.description || 'No description available'}</p>
                                ${project.link ? `<a href="${project.link}" class="project-link" target="_blank">View Project →</a>` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}

            ${achievements.length > 0 ? `
            <section class="section">
                <h2 class="section-title">Achievements</h2>
                <ul class="achievements-list">
                    ${achievements.map(achievement => `
                        <li class="achievement-item">
                            <div class="achievement-bullet"></div>
                            <div class="achievement-text">${achievement}</div>
                        </li>
                    `).join('')}
                </ul>
            </section>
            ` : ''}
        </div>

        <!-- Footer -->
        <footer class="footer">
            <p>Built with Portfolio Builder | <a href="https://yourapp.com">Create your own</a></p>
        </footer>
    </div>
</body>
</html>
  `.trim()

  // Create blob and download
  const blob = new Blob([htmlContent], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${username || 'portfolio'}.html`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}