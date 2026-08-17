import './style.css'

const resumeData = {
  name: 'Dhanasekar E',
  title: 'Full Stack Developer -- JavaScript, TypeScript, Node.js, Express.js, React.js, SQL',
  email: 'devpdhanasekar@gmail.com',
  phone: '8525907295',
  linkedin: 'https://www.linkedin.com/in/dhanasekare/',
  github: 'https://github.com/devpdhanasekar',
  profile: 'Software Engineer with 3+ years of hands-on full stack development experience building scalable web and backend applications using JavaScript, TypeScript, Node.js, Express.js, React.js, and SQL/RDBMS systems. Experienced in designing and developing REST APIs, microservice-based architectures, and backend data processing services, with a strong foundation in software design principles, modular architecture, and scalable application development. Proficient with Git, CI/CD pipelines, and Docker, with additional backend experience in Python FastAPI, MongoDB, and SQL query optimization. Proven track record of end-to-end module/feature ownership from requirements gathering and technical design through implementation, testing, deployment, and post-release support while collaborating closely with Product Owners, business teams, and cross-functional stakeholders.',
  competencies: [
    'Full Stack Development (Node.js + React.js)',
    'JavaScript / TypeScript',
    'REST API Design',
    'Express.js',
    'SQL / RDBMS',
    'Microservices & Modular Architecture',
    'Scalable Application Design',
    'Code Reviews & Code Quality',
    'CI/CD & Deployment',
    'Git / Version Control',
    'Docker',
    'Technical Design Documentation',
    'Stakeholder Communication',
    'Mentoring & Team Collaboration'
  ],
  experience: [
    {
      dates: 'Feb 2026 -- Jun 2026',
      company: 'ZEB AI',
      location: 'Chennai, India',
      role: 'Software Engineer',
      duties: [
        'Developed and maintained React.js web applications using JavaScript and TypeScript alongside Flutter mobile applications, delivering scalable, user-focused, and reusable UI components.',
        'Designed and implemented scalable backend services and REST APIs using Python FastAPI, SQL databases, and microservice-based architecture, applying modular design and software engineering best practices.',
        'Built and maintained backend data processing workflows, authentication, and JSON-based API communication for production applications.',
        'Integrated the Razorpay payment gateway and in-app purchase workflows, implementing secure server-side payment and transaction logic.',
        'Used Git/GitHub for version control and collaborated within CI/CD-driven release pipelines to manage builds, versioning, and production deployments.',
        'Collaborated with Product, Design, Backend, and QA teams throughout the full software development lifecycle, ensuring scalability, code quality, and production readiness.'
      ]
    },
    {
      dates: 'Feb 2024 -- Feb 2026',
      company: 'AVASOFT TECHNOLOGIES',
      location: 'Chennai, India',
      role: 'Software Engineer',
      duties: [
        'Architected and developed backend services and REST APIs using Python FastAPI, Node.js, and Express.js, applying modular, service-oriented design for maintainability and scale.',
        'Built production-grade APIs consumed by both web and mobile clients, working with SQL, MongoDB, and SQLAlchemy for data modelling and query optimization.',
        'Designed and implemented secure authentication and authorization systems using JWT-based flows and role-based access control.',
        'Built reusable, maintainable application architectures (MVVM, Clean Architecture) that translate directly into modular, scalable backend and frontend design practices.',
        'Developed AI-enabled backend services using LLMs, Retrieval-Augmented Generation (RAG), and vector databases for context-aware workflows and intelligent search.',
        'Collaborated closely with Product, Design, Backend, and QA teams across the complete development lifecycle -- from requirements and technical design to testing and production deployment -- while communicating status, risks, and dependencies to stakeholders.'
      ]
    },
    {
      dates: 'Feb 2023 -- Jan 2024',
      company: 'INNOCRAFT TECHNOLOGIES',
      location: 'Vellore, India',
      role: 'Full Stack Developer -- MERN',
      duties: [
        'Developed responsive, production-grade web applications using React.js, JavaScript, and modern frontend development practices.',
        'Designed and built RESTful APIs using Node.js and Express.js, integrating MongoDB and SQL databases and third-party services.',
        'Implemented secure authentication and authorization workflows using JWT and safe credential handling practices.',
        'Built a production-grade ride-sharing and bike-taxi platform end-to-end using TypeScript, with backend services in Node.js, Express.js, Supabase, and SQL, covering user/rider registration, ride booking, fare estimation, trip management, and ride history.',
        'Implemented real-time GPS ride tracking using WebSockets and Supabase realtime capabilities to provide live location updates throughout the ride lifecycle.',
        'Developed a dynamic fare negotiation and bidding workflow, enabling users to propose fares and riders to accept or counter-offer, with backend logic to manage state transitions.',
        'Built responsive React.js admin dashboards for managing riders, trips, and users, and integrated Google Maps APIs and location-based services.',
        'Collaborated across frontend, backend, and product requirements to design, implement, and troubleshoot end-to-end features, optimizing database queries and API performance for reliability and maintainability.'
      ]
    }
  ],
  education: [
    {
      year: '2024',
      degree: 'Bachelor of Engineering -- Computer Science and Engineering',
      school: 'Adhi College of Engineering and Technology'
    }
  ],
  keyProjects: [
    {
      title: 'Ride-Sharing & Bike-Taxi Platform -- End-to-End Backend & Admin Dashboard',
      tags: ['TypeScript', 'Node.js', 'Express.js', 'React.js', 'Supabase', 'SQL', 'WebSockets'],
      duties: [
        'Built REST APIs for rider/user management, trip lifecycle, and fare negotiation using Node.js and Express.js.',
        'Implemented real-time ride tracking and status updates via WebSockets and Supabase realtime.',
        'Developed React.js-based admin dashboards for trip, rider, and user management, with Google Maps integration.'
      ]
    },
    {
      title: 'Microservice-Based Payment Platform',
      tags: ['Python FastAPI', 'SQL', 'Razorpay', 'Microservices'],
      duties: [
        'Designed and developed scalable microservice-based backend APIs supporting production web and mobile applications.',
        'Integrated Razorpay payment gateway and built REST APIs supporting subscription and payment workflows, applying modular architecture and reusable service design.'
      ]
    },
    {
      title: 'AI-Powered Investor Intelligence Platform',
      tags: ['Python FastAPI', 'RAG', 'LLMs', 'Vector Database'],
      duties: [
        'Built FastAPI backend services and REST APIs to process, retrieve, and serve AI-generated responses at scale.',
        'Integrated Large Language Models and vector databases for contextual, retrieval-augmented information access.'
      ]
    }
  ],
  technicalSkills: {
    frontend: 'React.js, JavaScript, TypeScript, HTML, CSS, Responsive Web Development, Reusable Component Design',
    backend: 'Node.js, Express.js, REST API Development, Backend Data Processing, Microservices, Python, FastAPI, Modular & Scalable Application Architecture, Software Design Principles',
    databases: 'SQL, RDBMS, MySQL, PostgreSQL, MongoDB, Supabase, SQLAlchemy, Query Optimization, Data Modeling',
    authRealTime: 'JWT Authentication, Role-Based Access Control, WebSockets, Secure Payment Integration (Razorpay)',
    devops: 'Git, GitHub, Docker, CI/CD, Postman, Code Reviews, Deployment Pipelines',
    aiEngineering: 'LLMs, Retrieval-Augmented Generation (RAG), Prompt Engineering, Vector Databases',
    additionalMobile: 'Flutter, Dart, Kotlin, Android, Firebase, FCM, REST API Integration'
  }
}

function createElement(
  tag: string,
  classes?: string[],
  text?: string,
  attrs?: Record<string, string>
) {
  const el = document.createElement(tag)
  if (classes) el.className = classes.join(' ')
  if (text) el.textContent = text
  if (attrs) {
    Object.entries(attrs).forEach(([key, value]) => {
      el.setAttribute(key, value)
    })
  }
  return el
}

function createSkillTag(comp: string) {
  const tag = createElement('span', ['skill-tag'])
  tag.textContent = comp
  return tag
}

function createTechBadge(skill: string) {
  const badge = createElement('div', ['tech-badge'])
  badge.textContent = skill
  return badge
}

function createDuty(duty: string) {
  const p = createElement('p', ['duty'])
  const strong = createElement('strong', [], duty)
  p.appendChild(strong)
  return p
}

function createExperienceItem(exp: { company: string; role: string; dates: string; duties: string[] }) {
  const item = createElement('article', ['experience-item'])
  const companyName = createElement('div', ['company-name'])
  const strong = createElement('strong', [], exp.company)
  companyName.appendChild(strong)
  const roleSpan = createElement('span', [], exp.role)
  companyName.appendChild(roleSpan)
  item.appendChild(companyName)
  
  const dates = createElement('div', ['role-dates'], exp.dates)
  item.appendChild(dates)
  
  exp.duties.forEach(duty => {
    item.appendChild(createDuty(duty))
  })
  
  return item
}

function createEducationItem(edu: { degree: string; school: string; year: string }) {
  const item = createElement('article', ['education-item'])
  const degree = createElement('div', ['degree'], edu.degree)
  item.appendChild(degree)
  const school = createElement('div', ['school'], edu.school)
  item.appendChild(school)
  const year = createElement('div', ['degree-field'], edu.year)
  item.appendChild(year)
  return item
}

function createProjectCard(proj: { title: string; tags: string[]; duties: string[] }) {
  const div = createElement('div', [])
  const h3 = createElement('h3', [], proj.title)
  div.appendChild(h3)
  
  const tagsP = createElement('p', [])
  tagsP.innerHTML = `<strong>Technologies:</strong> ${proj.tags.join(', ')}`
  div.appendChild(tagsP)
  
  const ul = createElement('ul', [])
  proj.duties.forEach(duty => {
    const li = createElement('li', [], duty)
    const strong = createElement('strong', [], duty)
    li.appendChild(strong)
    ul.appendChild(li)
  })
  div.appendChild(ul)
  return div
}

// Initialize custom cursor
function initCustomCursor() {
  const cursor = document.createElement('div')
  cursor.className = 'custom-cursor'
  document.body.appendChild(cursor)
  
  let mouseX = 0
  let mouseY = 0
  let cursorX = 0
  let cursorY = 0
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX
    mouseY = e.clientY
  })
  
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.15
    cursorY += (mouseY - cursorY) * 0.15
    cursor.style.left = cursorX + 'px'
    cursor.style.top = cursorY + 'px'
    requestAnimationFrame(animateCursor)
  }
  
  animateCursor()
  
  // Hover effects
  const interactiveElements = document.querySelectorAll('a, .skill-tag, .tech-badge, .filter-btn')
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)'
    })
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)'
    })
  })
}

// Initialize scroll reveal
function initScrollReveal() {
  const reveals = document.querySelectorAll('.section')
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active')
      }
    })
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  })
  
  reveals.forEach(reveal => {
    revealObserver.observe(reveal)
  })
}

// Initialize project filtering
function initProjectFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn') as NodeListOf<HTMLButtonElement>
  const projectCards = document.querySelectorAll('.project-card') as NodeListOf<HTMLDivElement>
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'))
      btn.classList.add('active')
      
      const filter = btn.getAttribute('data-filter')
      
      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.tag === filter) {
          card.style.display = 'block'
          setTimeout(() => {
            card.style.opacity = '1'
            card.style.transform = 'scale(1)'
          }, 100)
        } else {
          card.style.opacity = '0'
          card.style.transform = 'scale(0.8)'
          setTimeout(() => {
            card.style.display = 'none'
          }, 300)
        }
      })
    })
  })
}

// Start typewriter effect for profile
function initTypewriter() {
  const profileText = document.querySelector('.section-content p')
  if (!profileText) return
  
  const text = resumeData.profile
  profileText.textContent = ''
  let i = 0
  
  const typeWriter = () => {
    if (i < text.length) {
      profileText.textContent += text.charAt(i)
      i++
      setTimeout(typeWriter, 2 + Math.random() * 2)
    }
  }
  
  setTimeout(typeWriter, 500)
}

// Initialize pulse animations
function initPulseAnimations() {
  const skillTags = document.querySelectorAll('.skill-tag')
  skillTags.forEach((tag, i) => {
    ;(tag as HTMLElement).style.animation = `pulse 2s ease-in-out ${i * 0.1}s infinite`
  })
  
  const techBadges = document.querySelectorAll('.tech-badge')
  techBadges.forEach((badge, i) => {
    ;(badge as HTMLElement).style.animation = `pulse 2s ease-in-out ${i * 0.1}s infinite`
  })
}

const app = document.querySelector('#app')
if (app) {
  app.innerHTML = `
  <div class="terminal-overlay">
    <span class="terminal-cmd">dhanasekar@portfolio: ~$</span>
  </div>

  <div class="cursor-line" id="cursor-line">
    <span>dhanasekar@portfolio</span>
  </div>

  <main class="main-content">
    <article class="section profile-card">
      <div class="profile-header">
        <h1 class="profile-name">${resumeData.name}</h1>
        <p class="profile-title">${resumeData.title}</p>
      </div>
      <p class="profile-contact">
        <a href="mailto:devpdhanasekar@gmail.com">📧 ${resumeData.email}</a>
        <span> | </span>
        <a href="tel:8525907295">📞 ${resumeData.phone}</a>
        <span> | </span>
        <a href="${resumeData.linkedin}">💼 ${resumeData.linkedin}</a>
        <span> | </span>
        <a href="${resumeData.github}">🐱 ${resumeData.github}</a>
      </p>
    </article>

    <section class="section">
      <h2 class="section-title">Professional Profile</h2>
      <div class="section-content">
        <p>${resumeData.profile}</p>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Core Competencies</h2>
      <div class="skills-grid" id="skills-grid">
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Professional Experience</h2>
      <div id="experience-list">
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Key Projects</h2>
      <div class="projects-filter">
        <button class="filter-btn active" data-filter="all">All Projects</button>
        <button class="filter-btn" data-filter="backend">Backend</button>
        <button class="filter-btn" data-filter="frontend">Frontend</button>
        <button class="filter-btn" data-filter="fullstack">Full-Stack</button>
      </div>
      <div class="projects-list" id="projects-list">
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Education</h2>
      <div id="education-list">
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">Technical Skills</h2>
      <div class="skills-grid" id="tech-skills">
      </div>
    </main>
`
}

// Initialize effects
initCustomCursor()
initScrollReveal()
initProjectFiltering()
initTypewriter()
initPulseAnimations()

// Populate skills grid
const skillsGrid = document.getElementById('skills-grid')
if (skillsGrid) {
  resumeData.competencies.forEach((comp, _i) => {
    const tag = createSkillTag(comp)
    tag.style.animation = `pulse 2s ease-in-out ${_i * 0.1}s infinite`
    skillsGrid.appendChild(tag)
  })
}

// Populate experience list
const experienceList = document.getElementById('experience-list')
if (experienceList) {
  resumeData.experience.forEach((exp, _i) => {
    const item = createExperienceItem(exp)
    experienceList.appendChild(item)
  })
}

// Populate projects list with filtering
const projectsList = document.getElementById('projects-list')
if (projectsList) {
  resumeData.keyProjects.forEach((proj, _i) => {
    const projectCard = createProjectCard(proj)
    projectCard.dataset.tag = getProjectCategory(proj.tags)
    projectsList.appendChild(projectCard)
  })
}

// Get project category from tags
function getProjectCategory(tags: string[]) {
  if (tags.some(t => t.includes('Node') || t.includes('Express') || t.includes('Backend'))) {
    return 'backend'
  }
  if (tags.some(t => t.includes('React') || t.includes('Frontend'))) {
    return 'frontend'
  }
  return 'fullstack'
}

// Populate education list
const educationList = document.getElementById('education-list')
if (educationList) {
  resumeData.education.forEach((edu, _i) => {
    const item = createEducationItem(edu)
    educationList.appendChild(item)
  })
}

// Populate technical skills
const techSkills = document.getElementById('tech-skills')
if (techSkills) {
  Object.values(resumeData.technicalSkills).forEach((skill, i) => {
    const badge = createTechBadge(skill)
    badge.style.animation = `pulse 2s ease-in-out ${i * 0.1}s infinite`
    techSkills.appendChild(badge)
  })
}