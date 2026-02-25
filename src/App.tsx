import { useState, useEffect, useRef } from 'react'
import './App.css'

// Componentes de ícone simples para evitar problemas com Material UI
const MaterialIcon = ({ name, className }: { name: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className || ''}`} aria-hidden="true">
    {name}
  </span>
)

const LanguageIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="language" className={className} />
)

const NotificationsIcon = () => <MaterialIcon name="notifications" />

const PersonIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
  </svg>
)

const BusinessCenterIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="business_center" className={className} />
)

const CodeIcon = ({ className }: { className?: string }) => (
  <span className={`material-symbols-rounded pp-role-icon--filled ${className || ''}`} aria-hidden="true">
    code
  </span>
)

const SyncAltIcon = ({ className }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7.41 13.41L6 12l-4 4 4 4 1.41-1.41L5.83 17H21v-2H5.83zm9.18-2.82L18 12l4-4-4-4-1.41 1.41L18.17 7H3v2h15.17z"/>
  </svg>
)

const MapIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="map" className={className} />
)

const SchoolIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="school" className={className} />
)

const KeyboardArrowDownIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="keyboard_arrow_down" className={className} />
)

const CheckIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="check" className={className} />
)

const ArrowForwardIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="arrow_forward" className={className} />
)

const ArrowBackIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="arrow_back" className={className} />
)

const SearchIcon = ({ className }: { className?: string }) => (
  <MaterialIcon name="search" className={className} />
)

const MaterialIconFilled = ({ name, className }: { name: string; className?: string }) => (
  <span 
    className={`material-symbols-rounded ${className || ''}`} 
    style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 20" }} 
    aria-hidden="true"
  >
    {name}
  </span>
)

const WarningIcon = ({ className }: { className?: string }) => (
  <span 
    className={`material-symbols-rounded ${className || ''}`} 
    style={{ 
      fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 20",
      color: '#fbbf24'
    }} 
    aria-hidden="true"
  >
    warning
  </span>
)

interface ProfessionalProfile {
  id: string
  role: string | null
  experience: 'work' | 'academic' | 'none' | null
  seniority: string | null
  yearsOfExperience: number | null
  confirmed?: boolean
  categoryIcon?: string
  categoryColor?: string
}

interface Category {
  id: string
  name: string
  icon: string
  examples: string[]
  moreCount: number
  color: string
  bgColor: string
}

interface Role {
  id: string
  name: string
  categoryId?: string
}

interface Skill {
  id: string
  name: string
  experience?: 'work' | 'academic' | 'none'
  yearsOfExperience?: string
  knowledgeLevel?: string
  frequency?: string
  addedDate?: Date
}

function App() {
  const [profiles, setProfiles] = useState<ProfessionalProfile[]>([])
  const [view, setView] = useState<'home' | 'categories' | 'profile' | 'skills' | 'self-assessment'>('home')
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null)
  const [isSeniorityDropdownOpen, setIsSeniorityDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const [openSkillModal, setOpenSkillModal] = useState<string | null>(null) // 'front-end', 'back-end', 'ux-design'
  const [skillSearchQuery, setSkillSearchQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null)
  const [candidateExperience, setCandidateExperience] = useState<'work' | 'academic' | 'none' | null>(null)
  const [yearsOfExperience, setYearsOfExperience] = useState<string>('')
  const [isKnowledgeLevelOpen, setIsKnowledgeLevelOpen] = useState(false)
  const [selectedKnowledgeLevel, setSelectedKnowledgeLevel] = useState<string | null>(null)
  const [isFrequencyOpen, setIsFrequencyOpen] = useState(false)
  const [selectedFrequency, setSelectedFrequency] = useState<string | null>(null)
  const skillModalRef = useRef<HTMLDivElement>(null)
  const [skillsByType, setSkillsByType] = useState<Record<string, Skill[]>>({
    'front-end': [],
    'back-end': [],
    'ux-design': []
  })
  const [hoveredSkill, setHoveredSkill] = useState<{skill: Skill, type: string} | null>(null)
  const [editingSkill, setEditingSkill] = useState<{skill: Skill, type: string} | null>(null)
  const [isSkillDropdownOpen, setIsSkillDropdownOpen] = useState(false)
  const [additionalSkills, setAdditionalSkills] = useState<string[]>([])
  const [additionalSkillsSearch, setAdditionalSkillsSearch] = useState('')
  const [hoveredAdditionalSkill, setHoveredAdditionalSkill] = useState<string | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [assessmentAnswers, setAssessmentAnswers] = useState<Record<number, string>>({})
  const [isCardAnimating, setIsCardAnimating] = useState(false)
  
  const allAdditionalSkills = [
    'Collaboration', 'Design Thinking', 'User Research', 'Figma', 'Communication Skills', 'Python',
    'Data Modeling', 'UI Design', 'Cloud Computing', 'Network Security', 'Machine Learning Skills',
    'Software Testing', 'Banking', 'Biotech', 'Project Management', 'Agile Methodology',
    'Team Leadership', 'Problem Solving', 'Critical Thinking', 'Data Analysis', 'JavaScript',
    'TypeScript', 'React', 'Vue.js', 'Angular', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL',
    'AWS', 'Docker', 'Kubernetes', 'Git', 'CI/CD', 'REST API', 'GraphQL', 'Microservices',
    'Agile', 'Scrum', 'HTML', 'CSS', 'SASS', 'Java', 'C#', 'PHP', 'Ruby', 'Go', 'Rust',
    'Swift', 'Kotlin', 'Azure', 'GCP', 'MySQL', 'Redis', 'Sketch', 'Adobe XD', 'Photoshop',
    'Illustrator', 'Prototyping', 'Wireframing', 'Usability Testing'
  ]

  const filteredAdditionalSkills = additionalSkillsSearch.trim()
    ? allAdditionalSkills.filter(skill =>
        skill.toLowerCase().includes(additionalSkillsSearch.toLowerCase())
      )
    : []

  const categories: Category[] = [
    {
      id: 'software',
      name: 'Software Development & Engineering',
      icon: 'code',
      examples: ['Data Scientist', 'Back-End Eng.'],
      moreCount: 31,
      color: '#1a73e8',
      bgColor: '#e0edff',
    },
    {
      id: 'ux',
      name: 'User Experience & Research',
      icon: 'psychology',
      examples: ['Data Scientist', 'Back-End Eng.', 'Front-End Eng.'],
      moreCount: 34,
      color: '#fbbf24',
      bgColor: '#fef3c7',
    },
    {
      id: 'hr',
      name: 'HR & Talent Management',
      icon: 'groups',
      examples: ['Data Scientist', 'Back-End Eng.', 'Front-End Eng.'],
      moreCount: 34,
      color: '#10b981',
      bgColor: '#dcfce7',
    },
    {
      id: 'sales',
      name: 'Sales, Account & Customer Management',
      icon: 'trending_up',
      examples: ['Front-End Eng.'],
      moreCount: 34,
      color: '#f97316',
      bgColor: '#ffe9d3',
    },
    {
      id: 'marketing',
      name: 'Marketing, Branding & Communication',
      icon: 'share',
      examples: ['Front-End Eng.'],
      moreCount: 34,
      color: '#1a73e8',
      bgColor: '#e0edff',
    },
    {
      id: 'data',
      name: 'Data Base & AI',
      icon: 'database',
      examples: ['Data Scientist', 'Back-End Eng.', 'Front-End Eng.'],
      moreCount: 34,
      color: '#fbbf24',
      bgColor: '#fef3c7',
    },
    {
      id: 'finance',
      name: 'Finance, Accounting & Administration',
      icon: 'account_balance_wallet',
      examples: ['Front-End Eng.'],
      moreCount: 34,
      color: '#10b981',
      bgColor: '#dcfce7',
    },
    {
      id: 'executive',
      name: 'Executive Leadership',
      icon: 'workspace_premium',
      examples: ['Data Scientist', 'Back-End Eng.', 'Front-End Eng.'],
      moreCount: 34,
      color: '#f97316',
      bgColor: '#ffe9d3',
    },
    {
      id: 'operations',
      name: 'Operations & Process Management',
      icon: 'account_tree',
      examples: ['Front-End Eng.'],
      moreCount: 34,
      color: '#1a73e8',
      bgColor: '#e0edff',
    },
    {
      id: 'infrastructure',
      name: 'Infrastructure & IT Operations',
      icon: 'dns',
      examples: ['Data Scientist', 'Back-End Eng.', 'Front-End Eng.'],
      moreCount: 34,
      color: '#1a73e8',
      bgColor: '#e0edff',
    },
    {
      id: 'project',
      name: 'Program, Project & Delivery Management',
      icon: 'call_split',
      examples: ['Front-End Eng.'],
      moreCount: 34,
      color: '#10b981',
      bgColor: '#dcfce7',
    },
    {
      id: 'others',
      name: 'Others',
      icon: 'help_outline',
      examples: ['Data Scientist', 'Back-End Eng.', 'Front-End Eng.'],
      moreCount: 34,
      color: '#f97316',
      bgColor: '#ffe9d3',
    },
  ]

  const availableSkills = [
    'UI Design', 'UX Design', 'React', 'Vue.js', 'Angular', 'JavaScript', 'TypeScript',
    'HTML', 'CSS', 'SASS', 'Node.js', 'Express', 'Python', 'Java', 'C#', 'PHP',
    'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin', 'Docker', 'Kubernetes', 'AWS',
    'Azure', 'GCP', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'GraphQL',
    'REST API', 'Microservices', 'CI/CD', 'Git', 'Agile', 'Scrum', 'Figma',
    'Sketch', 'Adobe XD', 'Photoshop', 'Illustrator', 'Design Thinking',
    'User Research', 'Prototyping', 'Wireframing', 'Usability Testing'
  ]

  const knowledgeLevels = ['Expert Level', 'Advanced Level', 'Intermediate Level', 'Beginner Level']
  const frequencyOptions = ['Daily', 'Frequently', 'Sometimes', 'Never']

  const formatDate = (date: Date | undefined): string => {
    if (!date) return ''
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const month = months[date.getMonth()]
    const day = date.getDate()
    const year = date.getFullYear()
    return `${month} ${day}, ${year}`
  }

  const renderSkillTooltip = (skill: Skill) => (
    <div className="pp-skill-tooltip">
      <div className="pp-skill-tooltip-title">{skill.name}</div>
      <div className="pp-skill-tooltip-content">
        {skill.experience === 'work' && skill.yearsOfExperience && (
          <>
            <div className="pp-skill-tooltip-line">Work Experience</div>
            <div className="pp-skill-tooltip-line">{skill.yearsOfExperience} Years of Experience</div>
          </>
        )}
        {skill.experience === 'academic' && skill.yearsOfExperience && (
          <>
            <div className="pp-skill-tooltip-line">Only Academic Experience</div>
            <div className="pp-skill-tooltip-line">{skill.yearsOfExperience} Years of Experience</div>
          </>
        )}
        {skill.experience === 'academic' && !skill.yearsOfExperience && (
          <div className="pp-skill-tooltip-line">Only Academic Experience</div>
        )}
        {skill.experience === 'none' && (
          <div className="pp-skill-tooltip-line">No Experience</div>
        )}
        {skill.knowledgeLevel && (
          <div className="pp-skill-tooltip-line">Knowledge Level: {skill.knowledgeLevel}</div>
        )}
      </div>
      {skill.addedDate && (
        <div className="pp-skill-tooltip-footer">
          Added by you on {formatDate(skill.addedDate)}
        </div>
      )}
    </div>
  )

  const filteredSkills = skillSearchQuery.trim()
    ? availableSkills.filter((skill) =>
        skill.toLowerCase().includes(skillSearchQuery.toLowerCase())
      )
    : availableSkills

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getRolesForCategory = (categoryId: string): Role[] => {
    const rolesMap: Record<string, Role[]> = {
      software: [
        { id: '1', name: 'Site Reliability Specialist', categoryId: 'software' },
        { id: '2', name: 'Cloud Solutions Architect', categoryId: 'software' },
        { id: '3', name: 'Continuous Deployment Engineer', categoryId: 'software' },
        { id: '4', name: 'Full-Stack Engineer', categoryId: 'software' },
        { id: '5', name: 'Release Manager', categoryId: 'software' },
        { id: '6', name: 'Platform Architect', categoryId: 'software' },
        { id: '7', name: 'Build Automation Engineer', categoryId: 'software' },
        { id: '8', name: 'Network Architect', categoryId: 'software' },
        { id: '9', name: 'Cybersecurity Specialist', categoryId: 'software' },
        { id: '10', name: 'Software Engineer', categoryId: 'software' },
        { id: '11', name: 'Front-end Developer', categoryId: 'software' },
        { id: '12', name: 'DevOps Engineer', categoryId: 'software' },
        { id: '13', name: 'Back-end Developer', categoryId: 'software' },
        { id: '14', name: 'Product Engineer', categoryId: 'software' },
        { id: '15', name: 'Sales Engineer', categoryId: 'software' },
        { id: '16', name: 'Legal Engineer', categoryId: 'software' },
        { id: '17', name: 'Quality Assurance Engineer', categoryId: 'software' },
        { id: '18', name: 'Network Engineer', categoryId: 'software' },
        { id: '19', name: 'Data Engineer', categoryId: 'software' },
      ],
      ux: [
        { id: '1', name: 'UX Designer', categoryId: 'ux' },
        { id: '2', name: 'UI Designer', categoryId: 'ux' },
        { id: '3', name: 'User Researcher', categoryId: 'ux' },
        { id: '4', name: 'Product Designer', categoryId: 'ux' },
        { id: '5', name: 'Interaction Designer', categoryId: 'ux' },
      ],
      hr: [
        { id: '1', name: 'HR Manager', categoryId: 'hr' },
        { id: '2', name: 'Talent Acquisition Specialist', categoryId: 'hr' },
        { id: '3', name: 'People Operations', categoryId: 'hr' },
      ],
      sales: [
        { id: '1', name: 'Sales Manager', categoryId: 'sales' },
        { id: '2', name: 'Account Executive', categoryId: 'sales' },
        { id: '3', name: 'Customer Success Manager', categoryId: 'sales' },
      ],
      marketing: [
        { id: '1', name: 'Marketing Manager', categoryId: 'marketing' },
        { id: '2', name: 'Brand Manager', categoryId: 'marketing' },
        { id: '3', name: 'Content Strategist', categoryId: 'marketing' },
      ],
      data: [
        { id: '1', name: 'Data Scientist', categoryId: 'data' },
        { id: '2', name: 'Data Engineer', categoryId: 'data' },
        { id: '3', name: 'ML Engineer', categoryId: 'data' },
      ],
      finance: [
        { id: '1', name: 'Financial Analyst', categoryId: 'finance' },
        { id: '2', name: 'Accountant', categoryId: 'finance' },
        { id: '3', name: 'Finance Manager', categoryId: 'finance' },
      ],
      executive: [
        { id: '1', name: 'CEO', categoryId: 'executive' },
        { id: '2', name: 'CTO', categoryId: 'executive' },
        { id: '3', name: 'VP of Engineering', categoryId: 'executive' },
      ],
      operations: [
        { id: '1', name: 'Operations Manager', categoryId: 'operations' },
        { id: '2', name: 'Process Manager', categoryId: 'operations' },
        { id: '3', name: 'Operations Analyst', categoryId: 'operations' },
      ],
      infrastructure: [
        { id: '1', name: 'Infrastructure Engineer', categoryId: 'infrastructure' },
        { id: '2', name: 'IT Operations Manager', categoryId: 'infrastructure' },
        { id: '3', name: 'System Administrator', categoryId: 'infrastructure' },
      ],
      project: [
        { id: '1', name: 'Project Manager', categoryId: 'project' },
        { id: '2', name: 'Program Manager', categoryId: 'project' },
        { id: '3', name: 'Delivery Manager', categoryId: 'project' },
      ],
      others: [
        { id: '1', name: 'Other Role 1', categoryId: 'others' },
        { id: '2', name: 'Other Role 2', categoryId: 'others' },
        { id: '3', name: 'Other Role 3', categoryId: 'others' },
      ],
    }
    return rolesMap[categoryId] || []
  }

  // Get all roles from all categories with their category info
  const getAllRoles = (): Array<Role & { category: Category }> => {
    const allRoles: Array<Role & { category: Category }> = []
    categories.forEach((category) => {
      const roles = getRolesForCategory(category.id)
      roles.forEach((role) => {
        allRoles.push({ ...role, category })
      })
    })
    return allRoles
  }

  // Filter roles based on search query
  const filteredRoles = searchQuery.trim()
    ? getAllRoles().filter((role) =>
        role.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : []

  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category)
    setSearchQuery('')
  }

  const handleBackToCategories = () => {
    setSelectedCategory(null)
    setSearchQuery('')
  }

  const handleRoleSelect = (role: Role, category?: Category) => {
    // Use provided category or find it from role.categoryId
    let categoryToUse: Category | undefined = category
    if (!categoryToUse && role.categoryId) {
      categoryToUse = categories.find((cat) => cat.id === role.categoryId)
    }
    if (!categoryToUse && selectedCategory) {
      categoryToUse = selectedCategory
    }
    if (!categoryToUse) return
    
    let profileId = selectedProfileId
    
    // Create a new profile if none exists
    if (!profileId || !profiles.find((p) => p.id === profileId)) {
      const newProfile: ProfessionalProfile = {
        id: Date.now().toString(),
        role: role.name,
        experience: null,
        seniority: null,
        yearsOfExperience: null,
        confirmed: false,
        categoryIcon: categoryToUse.icon,
        categoryColor: categoryToUse.color,
      }
      setProfiles([...profiles, newProfile])
      profileId = newProfile.id
      setSelectedProfileId(profileId)
    } else {
      // Update existing profile
      setProfiles(
        profiles.map((p) => (p.id === profileId ? { 
          ...p, 
          role: role.name,
          categoryIcon: categoryToUse.icon,
          categoryColor: categoryToUse.color,
        } : p))
      )
    }
    
    goToProfileForm()
  }

  const unconfirmedProfiles = profiles.filter((p) => !p.confirmed)
  const confirmedProfiles = profiles.filter((p) => p.confirmed)

  // Auto-select first unconfirmed profile if no profile is selected
  useEffect(() => {
    if (!selectedProfileId && unconfirmedProfiles.length > 0) {
      setSelectedProfileId(unconfirmedProfiles[0].id)
    } else if (selectedProfileId) {
      const profile = profiles.find((p) => p.id === selectedProfileId)
      if (profile?.confirmed) {
        // If selected profile is confirmed, select first unconfirmed or null
        const firstUnconfirmed = unconfirmedProfiles[0]
        setSelectedProfileId(firstUnconfirmed?.id || null)
      }
    }
  }, [profiles, selectedProfileId, unconfirmedProfiles.length])

  // Create empty profile when entering profile view with no unconfirmed profiles
  useEffect(() => {
    if (view === 'profile' && unconfirmedProfiles.length === 0 && profiles.length === 0) {
      const newProfile: ProfessionalProfile = {
        id: Date.now().toString(),
        role: null,
        experience: null,
        seniority: null,
        yearsOfExperience: null,
        confirmed: false,
      }
      setProfiles([newProfile])
      setSelectedProfileId(newProfile.id)
    }
  }, [view, unconfirmedProfiles.length, profiles.length])

  const selectedProfile = selectedProfileId
    ? profiles.find((p) => p.id === selectedProfileId) ?? null
    : unconfirmedProfiles[0] || null

  const seniorityOptions = ['Junior', 'Mid-Level', 'Senior']

  const isProfileComplete = (profile: ProfessionalProfile | null) => {
    if (!profile) return false
    if (!profile.role || !profile.experience || !profile.seniority) return false
    if (
      profile.experience !== 'none' &&
      (profile.yearsOfExperience === null || Number.isNaN(profile.yearsOfExperience))
    ) {
      return false
    }
    return true
  }

  const isConfirmDisabled = !isProfileComplete(selectedProfile)

  const goToProfile = () => {
    setView('categories')
  }

  const goToProfileForm = () => {
    setView('profile')
  }

  const goBackToCategories = () => {
    setView('categories')
    setSelectedCategory(null)
  }

  const goToSkills = () => {
    setView('skills')
  }

  const goToSelfAssessment = () => {
    setView('self-assessment')
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0 && !isCardAnimating) {
      setIsCardAnimating(true)
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev - 1)
        setIsCardAnimating(false)
      }, 300)
    }
  }

  const handleNextQuestion = () => {
    if (assessmentAnswers[currentQuestionIndex] && currentQuestionIndex < 4 && !isCardAnimating) {
      setIsCardAnimating(true)
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev + 1)
        setIsCardAnimating(false)
      }, 300)
    }
  }


  const handleOpenSkillModal = (skillType: string, skillToEdit?: Skill) => {
    setOpenSkillModal(skillType)
    if (skillToEdit) {
      setEditingSkill({ skill: skillToEdit, type: skillType })
      setSkillSearchQuery(skillToEdit.name)
      setSelectedSkill(skillToEdit.name)
      setCandidateExperience(skillToEdit.experience || null)
      setYearsOfExperience(skillToEdit.yearsOfExperience || '')
      setSelectedKnowledgeLevel(skillToEdit.knowledgeLevel || null)
      setSelectedFrequency(skillToEdit.frequency || null)
    } else {
      setEditingSkill(null)
      setSkillSearchQuery('')
      setSelectedSkill(null)
      setCandidateExperience(null)
      setYearsOfExperience('')
      setSelectedKnowledgeLevel(null)
      setSelectedFrequency(null)
    }
  }

  const handleCloseSkillModal = () => {
    setOpenSkillModal(null)
    setEditingSkill(null)
    setSkillSearchQuery('')
    setSelectedSkill(null)
    setCandidateExperience(null)
    setYearsOfExperience('')
    setSelectedKnowledgeLevel(null)
    setSelectedFrequency(null)
    setIsKnowledgeLevelOpen(false)
    setIsFrequencyOpen(false)
    setIsSkillDropdownOpen(false)
  }

  const handleAddSkill = () => {
    if (!openSkillModal) return
    
    // Use selectedSkill if available, otherwise use skillSearchQuery
    const skillName = selectedSkill || skillSearchQuery.trim()
    if (!skillName) return

    if (editingSkill) {
      // Update existing skill
      setSkillsByType(prev => ({
        ...prev,
        [openSkillModal]: prev[openSkillModal].map(skill => 
          skill.id === editingSkill.skill.id 
            ? {
                ...skill,
                name: skillName,
                experience: candidateExperience || undefined,
                yearsOfExperience: yearsOfExperience || undefined,
                knowledgeLevel: selectedKnowledgeLevel || undefined,
                frequency: selectedFrequency || undefined,
                addedDate: skill.addedDate || new Date()
              }
            : skill
        )
      }))
    } else {
      // Add new skill
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: skillName,
        experience: candidateExperience || undefined,
        yearsOfExperience: yearsOfExperience || undefined,
        knowledgeLevel: selectedKnowledgeLevel || undefined,
        frequency: selectedFrequency || undefined,
        addedDate: new Date()
      }

      setSkillsByType(prev => ({
        ...prev,
        [openSkillModal]: [...prev[openSkillModal], newSkill]
      }))
    }

    handleCloseSkillModal()
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSeniorityDropdownOpen(false)
      }
    }

    if (isSeniorityDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isSeniorityDropdownOpen])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node
      if (skillModalRef.current && !skillModalRef.current.contains(target)) {
        setIsKnowledgeLevelOpen(false)
        setIsFrequencyOpen(false)
        setIsSkillDropdownOpen(false)
      }
    }

    if (isKnowledgeLevelOpen || isFrequencyOpen || isSkillDropdownOpen) {
      // Use a small delay to avoid closing immediately when opening
      setTimeout(() => {
        document.addEventListener('click', handleClickOutside, true)
      }, 0)
    }

    return () => {
      document.removeEventListener('click', handleClickOutside, true)
    }
  }, [isKnowledgeLevelOpen, isFrequencyOpen, isSkillDropdownOpen])

  const handleUpdateSeniority = (seniority: string) => {
    if (!selectedProfileId) return
    setProfiles(
      profiles.map((p) => (p.id === selectedProfileId ? { ...p, seniority } : p))
    )
    setIsSeniorityDropdownOpen(false)
  }

  const handleUpdateExperience = (experience: 'work' | 'academic' | 'none') => {
    if (!selectedProfileId) return
    setProfiles(
      profiles.map((p) => (p.id === selectedProfileId ? { ...p, experience } : p))
    )
  }

  const handleUpdateYearsOfExperience = (years: number | null) => {
    if (!selectedProfileId) return
    setProfiles(
      profiles.map((p) => (p.id === selectedProfileId ? { ...p, yearsOfExperience: years } : p))
    )
  }

  const handleConfirm = () => {
    if (!selectedProfileId) return
    const profile = profiles.find((p) => p.id === selectedProfileId) || null
    if (!isProfileComplete(profile)) return
    setProfiles(
      profiles.map((p) => (p.id === selectedProfileId ? { ...p, confirmed: true } : p))
    )
  }

  const handleEdit = (profileId: string) => {
    setProfiles(
      profiles.map((p) => (p.id === profileId ? { ...p, confirmed: false } : p))
    )
    setSelectedProfileId(profileId)
    setIsSeniorityDropdownOpen(false)
  }

  const handleAddProfile = () => {
    const newProfile: ProfessionalProfile = {
      id: Date.now().toString(),
      role: null,
      experience: null,
      seniority: null,
      yearsOfExperience: null,
      confirmed: false,
    }
    setProfiles([...profiles, newProfile])
    setSelectedProfileId(newProfile.id)
    setIsSeniorityDropdownOpen(false)
  }

  const handleDeleteProfile = (profileId: string) => {
    // Não permite deletar se houver apenas um perfil
    if (profiles.length <= 1) {
      return
    }
    setProfiles(profiles.filter((p) => p.id !== profileId))
    if (selectedProfileId === profileId) {
      const remainingUnconfirmed = profiles.filter((p) => !p.confirmed && p.id !== profileId)
      setSelectedProfileId(remainingUnconfirmed[0]?.id || null)
    }
  }

  return (
    <div className="pp-page">
      <header className="pp-header">
        <div className="pp-header-left">
          <div className="pp-logo-mark" />
          <span className="pp-header-divider" />
          <span className="pp-site-title">CANDIDATE&apos;S SITE</span>
        </div>

        <div className="pp-header-right">
          <button className="pp-chip" type="button">
            <LanguageIcon className="pp-chip-icon" />
            <span>English</span>
            <KeyboardArrowDownIcon className="pp-chip-arrow" />
          </button>

          <button className="pp-icon-button" type="button" aria-label="Notifications">
            <NotificationsIcon />
          </button>

          <button className="pp-ghost-button" type="button">
            <PersonIcon className="pp-chip-icon" />
            <span>Log out</span>
          </button>
        </div>
      </header>

      <main className="pp-main">
        {view === 'home' ? (
          <section className="pp-welcome">
            <div className="pp-welcome-layout">
              <div className="pp-welcome-visual" aria-hidden="true">
                <div className="pp-welcome-shape" />
                <div className="pp-welcome-photo" />
              </div>

              <div className="pp-welcome-content">
                <h1 className="pp-welcome-title">
                  We would like to
                  <br />
                  <span>know you</span> better!
                </h1>
                <p className="pp-welcome-text">
                  We’ve received your interest in applying for <strong>UX Designer</strong> position.
                </p>
                <p className="pp-welcome-text">
                  In just 5–10 minutes, complete your profile and let us find the best-fit role for you at BairesDev.
                </p>
                <div className="pp-welcome-actions">
                  <button className="pp-primary-button pp-welcome-primary" type="button" onClick={goToProfile}>
                    Complete my profile
                    <ArrowForwardIcon className="pp-primary-icon" />
                  </button>
                  <button className="pp-text-button" type="button">
                    I&apos;ll complete my profile later
                  </button>
                </div>
              </div>
            </div>
          </section>
        ) : view === 'categories' ? (
          <section className="pp-card">
            <header className="pp-card-header">
              <p className="pp-step-label">STEP 1/6</p>
              <div className="pp-title-container">
                <h1 className="pp-title">Professional Profiles</h1>
                <p className="pp-subtitle">
                  These are the roles that reflect your career path. One profile is usually enough—create more only if truly
                  necessary.
                </p>
              </div>
            </header>

            <div className="pp-categories-body">
              {selectedCategory ? (
                <>
                  <div className="pp-categories-search-section">
                    <button
                      className="pp-back-button"
                      type="button"
                      onClick={handleBackToCategories}
                      aria-label="Back to categories"
                    >
                      <ArrowBackIcon className="pp-back-icon" />
                    </button>
                    <div className="pp-category-breadcrumb">
                      <div
                        className="pp-category-icon-small"
                        style={{ color: selectedCategory.color }}
                      >
                        <MaterialIconFilled name={selectedCategory.icon} />
                      </div>
                      <h2 className="pp-categories-question">{selectedCategory.name}</h2>
                    </div>
                  </div>

                  <div className="pp-roles-grid">
                    {getRolesForCategory(selectedCategory.id).map((role) => (
                      <button
                        key={role.id}
                        className="pp-role-card"
                        type="button"
                        onClick={() => handleRoleSelect(role, selectedCategory)}
                      >
                        <div
                          className="pp-role-icon-small"
                          style={{ color: selectedCategory.color }}
                        >
                          <MaterialIconFilled name={selectedCategory.icon} />
                        </div>
                        <span className="pp-role-name">{role.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <div className="pp-categories-search-section">
                    <h2 className="pp-categories-question">What is your professional role?</h2>
                    <div className="pp-search-wrapper">
                      <SearchIcon className="pp-search-icon" />
                      <input
                        type="text"
                        className="pp-search-input"
                        placeholder="Type your role"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  {searchQuery.trim() && filteredRoles.length > 0 ? (
                    <div className="pp-roles-grid">
                      {filteredRoles.map((roleWithCategory) => (
                        <button
                          key={`${roleWithCategory.category.id}-${roleWithCategory.id}`}
                          className="pp-role-card"
                          type="button"
                          onClick={() => handleRoleSelect(roleWithCategory, roleWithCategory.category)}
                        >
                          <div
                            className="pp-role-icon-small"
                            style={{ color: roleWithCategory.category.color }}
                          >
                            <MaterialIconFilled name={roleWithCategory.category.icon} />
                          </div>
                          <span className="pp-role-name">{roleWithCategory.name}</span>
                        </button>
                      ))}
                    </div>
                  ) : searchQuery.trim() && filteredRoles.length === 0 ? (
                    <div className="pp-no-results">
                      <p>No roles found matching "{searchQuery}"</p>
                    </div>
                  ) : (
                    <div className="pp-categories-grid">
                      {filteredCategories.map((category) => (
                        <button
                          key={category.id}
                          className="pp-category-card"
                          type="button"
                          onClick={() => handleCategoryClick(category)}
                        >
                          <div className="pp-category-header">
                            <div
                              className="pp-category-icon"
                              style={{ color: category.color }}
                            >
                              <MaterialIconFilled name={category.icon} />
                            </div>
                            <h3 className="pp-category-name">{category.name}</h3>
                          </div>
                          <p className="pp-category-examples">
                            {category.examples.join(', ')} +{category.moreCount} more
                          </p>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            <footer className="pp-card-footer">
              <button className="pp-ghost-button" type="button">
                Save and Exit
              </button>
            </footer>
          </section>
        ) : view === 'profile' ? (
          <section className="pp-card">
            <header className="pp-card-header">
              <p className="pp-step-label">Step 1/6</p>
              <div className="pp-title-container">
                <h1 className="pp-title">Professional Profiles</h1>
                <p className="pp-subtitle">
                  These are the roles that reflect your career path. One profile is usually enough—create more only if truly
                  necessary.
                </p>
              </div>
            </header>

            <div className="pp-body-with-cards">
              {selectedProfile && !selectedProfile.confirmed && (
                <div className="pp-form-card pp-form-card-expand" aria-label="Professional profile form">
                  <div className="pp-form-group">
                    <div className="pp-form-group-header">
                      <BusinessCenterIcon className="pp-form-icon" />
                      <h2>Professional Role</h2>
                    </div>
                    <button className="pp-role-button" type="button" onClick={goBackToCategories}>
                      {selectedProfile.role && selectedProfile.categoryIcon ? (
                        <div 
                          className="pp-role-icon" 
                          style={{ color: selectedProfile.categoryColor || '#1a73e8' }}
                        >
                          <MaterialIconFilled name={selectedProfile.categoryIcon} />
                        </div>
                      ) : null}
                      <span>{selectedProfile.role || 'Select Professional Role'}</span>
                      <SyncAltIcon className="pp-role-swap-icon" />
                    </button>
                  </div>

                  <div className="pp-form-group">
                    <div className="pp-form-group-header">
                      <MapIcon className="pp-form-icon" />
                      <h2>My Experience</h2>
                    </div>
                    <div className="pp-choices">
                      <button
                        className={`pp-choice-button ${selectedProfile.experience === 'work' ? 'pp-choice-button--selected pp-choice-button--work' : ''}`}
                        type="button"
                        onClick={() => handleUpdateExperience('work')}
                      >
                        <div className="pp-choice-content">
                          <span className="pp-choice-text">Work Experience</span>
                          {selectedProfile.experience === 'work' && (
                            <div className="pp-years-inline">
                              <label className="pp-years-label">Years of Experience</label>
                              <input
                                type="number"
                                className="pp-years-input"
                                value={selectedProfile.yearsOfExperience ?? ''}
                                placeholder="Years of Experience"
                                onChange={(e) => {
                                  e.stopPropagation()
                                  const value = e.target.value
                                  const parsed = value === '' ? null : Number(value)
                                  handleUpdateYearsOfExperience(Number.isNaN(parsed) ? null : parsed)
                                }}
                                onClick={(e) => e.stopPropagation()}
                                min="0"
                                max="50"
                              />
                            </div>
                          )}
                        </div>
                      </button>
                      <button
                        className={`pp-choice-button ${selectedProfile.experience === 'academic' ? 'pp-choice-button--selected pp-choice-button--academic' : ''}`}
                        type="button"
                        onClick={() => handleUpdateExperience('academic')}
                      >
                        <div className="pp-choice-content">
                          <span className="pp-choice-text">Only Academic Experience</span>
                          {selectedProfile.experience === 'academic' && (
                            <div className="pp-years-inline">
                              <label className="pp-years-label">Years of Experience</label>
                              <input
                                type="number"
                                className="pp-years-input"
                                value={selectedProfile.yearsOfExperience ?? ''}
                                onChange={(e) => {
                                  e.stopPropagation()
                                  const value = e.target.value
                                  const parsed = value === '' ? null : Number(value)
                                  handleUpdateYearsOfExperience(Number.isNaN(parsed) ? null : parsed)
                                }}
                                onClick={(e) => e.stopPropagation()}
                                min="0"
                                max="50"
                              />
                            </div>
                          )}
                        </div>
                      </button>
                      <button
                        className={`pp-choice-button ${selectedProfile.experience === 'none' ? 'pp-choice-button--selected' : ''}`}
                        type="button"
                        onClick={() => handleUpdateExperience('none')}
                      >
                        <span className="pp-choice-text">No Experience</span>
                      </button>
                    </div>
                  </div>

                  <div className="pp-form-group">
                    <div className="pp-form-group-header">
                      <SchoolIcon className="pp-form-icon" />
                      <h2>My Seniority</h2>
                    </div>
                    <div className="pp-dropdown-wrapper" ref={dropdownRef}>
                      <button
                        className={`pp-input-button pp-input-button--select ${isSeniorityDropdownOpen ? 'pp-input-button--open' : ''}`}
                        type="button"
                        onClick={() => setIsSeniorityDropdownOpen(!isSeniorityDropdownOpen)}
                      >
                        <span className={selectedProfile.seniority ? '' : 'pp-input-placeholder'}>
                          {selectedProfile.seniority || 'Select Seniority'}
                        </span>
                        <KeyboardArrowDownIcon className={`pp-input-chevron ${isSeniorityDropdownOpen ? 'pp-input-chevron--open' : ''}`} />
                      </button>
                      {isSeniorityDropdownOpen && (
                        <div className="pp-dropdown">
                          {seniorityOptions.map((option) => (
                            <button
                              key={option}
                              className={`pp-dropdown-item ${selectedProfile.seniority === option ? 'pp-dropdown-item--selected' : ''}`}
                              type="button"
                              onClick={() => handleUpdateSeniority(option)}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pp-confirm-button-container">
                    {profiles.length > 1 && (
                      <button 
                        className="pp-delete-button" 
                        type="button" 
                        onClick={() => handleDeleteProfile(selectedProfile.id)}
                      >
                        Delete
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                        </svg>
                      </button>
                    )}
                    {isConfirmDisabled ? (
                      <div 
                        className="pp-confirm-button-wrapper"
                        title="Complete the information to confirm the Professional Profile"
                      >
                        <button 
                          className="pp-confirm-button" 
                          type="button" 
                          onClick={handleConfirm} 
                          disabled={isConfirmDisabled}
                        >
                          Confirm
                          <CheckIcon className="pp-confirm-icon" />
                        </button>
                      </div>
                    ) : (
                      <button 
                        className="pp-confirm-button" 
                        type="button" 
                        onClick={handleConfirm} 
                        disabled={isConfirmDisabled}
                      >
                        Confirm
                        <CheckIcon className="pp-confirm-icon" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {confirmedProfiles.length > 0 && (
                <div className="pp-cards-container">
                  {profiles.length === 3 ? (
                    <div className="pp-limit-banner">
                      <div className="pp-limit-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
                        </svg>
                      </div>
                      <p className="pp-limit-text">
                        You reach the limit of Profiles for now, you can add others after this onboarding.
                      </p>
                    </div>
                  ) : (
                    <p className="pp-help-text">
                      You usually only need <strong>one Professional Profile</strong>, but you can add up to three as part of the
                      onboarding.
                    </p>
                  )}

                  <div className="pp-confirmed-cards-wrapper">
                    <div className="pp-confirmed-cards">
                      {confirmedProfiles.map((profile) => (
                        <div key={profile.id} className="pp-confirmed-card pp-card-animate-in">
                          <div className="pp-confirmed-card-actions">
                            {profiles.length > 1 && (
                              <button 
                                className="pp-confirmed-card-action-button" 
                                type="button" 
                                aria-label="Delete profile"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleDeleteProfile(profile.id)
                                }}
                              >
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                                </svg>
                              </button>
                            )}
                            <button 
                              className="pp-confirmed-card-action-button" 
                              type="button" 
                              aria-label="Edit profile"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleEdit(profile.id)
                              }}
                            >
                              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                              </svg>
                            </button>
                          </div>
                          <div className="pp-confirmed-card-content">
                            <div className="pp-confirmed-card-header">
                              <CodeIcon className="pp-confirmed-card-icon" />
                              <h3 className="pp-confirmed-card-title">{profile.role || 'Unnamed Profile'}</h3>
                            </div>
                            {profile.experience === 'work' && profile.yearsOfExperience !== null && (
                              <div className="pp-confirmed-card-item pp-card-item-animate">
                                <svg className="pp-confirmed-item-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/>
                                </svg>
                                <span className="pp-confirmed-card-text">
                                  <strong>{profile.yearsOfExperience}</strong> years of experience
                                </span>
                              </div>
                            )}
                            {profile.experience === 'academic' && (
                              <div className="pp-confirmed-card-item pp-card-item-animate">
                                <svg className="pp-confirmed-item-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
                                </svg>
                                <span className="pp-confirmed-card-text">Only Academic Experience</span>
                              </div>
                            )}
                            {profile.experience === 'none' && (
                              <div className="pp-confirmed-card-item pp-card-item-animate">
                                <svg className="pp-confirmed-item-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                                </svg>
                                <span className="pp-confirmed-card-text">No Experience</span>
                              </div>
                            )}
                            {profile.seniority && (
                              <div className="pp-confirmed-card-item pp-card-item-animate">
                                <svg className="pp-confirmed-item-icon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                                </svg>
                                <span className="pp-confirmed-card-text">{profile.seniority}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}

                      {confirmedProfiles.length < 3 && unconfirmedProfiles.length === 0 && (
                        <div className="pp-add-card" onClick={handleAddProfile}>
                          <svg className="pp-add-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                          </svg>
                          <span>Add Other Professional Profile</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <footer className="pp-card-footer">
              <button className="pp-ghost-button" type="button">
                Save and Exit
              </button>
              <button className="pp-primary-button" type="button" onClick={goToSkills}>
                Next: Skills
                <ArrowForwardIcon className="pp-primary-icon" />
              </button>
            </footer>
          </section>
        ) : view === 'skills' ? (
          <section className="pp-card">
            <header className="pp-card-header">
              <p className="pp-step-label">STEP 2/4</p>
              <div className="pp-title-container">
                <h1 className="pp-title">Skills</h1>
                <p className="pp-subtitle">
                  Tell us your skills and competencies to understand which opportunities most closely match with you.
                </p>
              </div>
            </header>

            <div className="pp-skills-body">
              <div className="pp-skills-main">
                <div className="pp-skills-section">
                  <h2 className="pp-skills-section-title">
                    Because you added the {confirmedProfiles.map((p, i) => (
                      <span key={p.id}>
                        {i > 0 && ', '}
                        <strong>{p.role || 'Professional Profile'}</strong>
                      </span>
                    ))} as Professional Profile...
                  </h2>
                  <p className="pp-skills-section-description">
                    Add skills that closely relate to the professional profiles you've selected. These skills will{' '}
                    <strong>ask you to provide additional details</strong>.
                  </p>

                  <div className="pp-skills-cards">
                    <div className="pp-skill-card">
                      <div className="pp-skill-card-header">
                        {skillsByType['front-end'].length === 0 ? (
                          <WarningIcon className="pp-skill-warning-icon" />
                        ) : (
                          <CheckIcon className="pp-skill-check-icon" />
                        )}
                        <div>
                          <h3 className="pp-skill-name">Front-End</h3>
                          {skillsByType['front-end'].length === 0 && (
                            <p className="pp-skill-requirement">Add at least one skill</p>
                          )}
                        </div>
                      </div>
                      {skillsByType['front-end'].length > 0 ? (
                        <div className="pp-skill-tags">
                          {skillsByType['front-end'].map((skill) => (
                            <div 
                              key={skill.id} 
                              className="pp-skill-tag"
                              onMouseEnter={() => setHoveredSkill({ skill, type: 'front-end' })}
                              onMouseLeave={() => setHoveredSkill(null)}
                              onClick={() => handleOpenSkillModal('front-end', skill)}
                            >
                              {skill.name}
                              {hoveredSkill?.skill.id === skill.id && renderSkillTooltip(skill)}
                            </div>
                          ))}
                          <button className="pp-add-skill-button" type="button" onClick={() => handleOpenSkillModal('front-end')}>
                            Add Skill
                            <span className="pp-add-icon">+</span>
                          </button>
                        </div>
                      ) : (
                        <button className="pp-add-skill-button" type="button" onClick={() => handleOpenSkillModal('front-end')}>
                          Add Skill
                          <span className="pp-add-icon">+</span>
                        </button>
                      )}
                    </div>

                    <div className="pp-skill-card">
                      <div className="pp-skill-card-header">
                        {skillsByType['back-end'].length === 0 ? (
                          <WarningIcon className="pp-skill-warning-icon" />
                        ) : (
                          <CheckIcon className="pp-skill-check-icon" />
                        )}
                        <div>
                          <h3 className="pp-skill-name">Back-End</h3>
                          {skillsByType['back-end'].length === 0 && (
                            <p className="pp-skill-requirement">Add at least one skill</p>
                          )}
                        </div>
                      </div>
                      {skillsByType['back-end'].length > 0 ? (
                        <div className="pp-skill-tags">
                          {skillsByType['back-end'].map((skill) => (
                            <div 
                              key={skill.id} 
                              className="pp-skill-tag"
                              onMouseEnter={() => setHoveredSkill({ skill, type: 'back-end' })}
                              onMouseLeave={() => setHoveredSkill(null)}
                              onClick={() => handleOpenSkillModal('back-end', skill)}
                            >
                              {skill.name}
                              {hoveredSkill?.skill.id === skill.id && renderSkillTooltip(skill)}
                            </div>
                          ))}
                          <button className="pp-add-skill-button" type="button" onClick={() => handleOpenSkillModal('back-end')}>
                            Add Skill
                            <span className="pp-add-icon">+</span>
                          </button>
                        </div>
                      ) : (
                        <button className="pp-add-skill-button" type="button" onClick={() => handleOpenSkillModal('back-end')}>
                          Add Skill
                          <span className="pp-add-icon">+</span>
                        </button>
                      )}
                    </div>

                    <div className="pp-skill-card">
                      <div className="pp-skill-card-header">
                        {skillsByType['ux-design'].length === 0 ? (
                          <WarningIcon className="pp-skill-warning-icon" />
                        ) : (
                          <CheckIcon className="pp-skill-check-icon" />
                        )}
                        <div>
                          <h3 className="pp-skill-name">UX Design</h3>
                          {skillsByType['ux-design'].length === 0 && (
                            <p className="pp-skill-requirement">Add at least one skill</p>
                          )}
                        </div>
                      </div>
                      {skillsByType['ux-design'].length > 0 ? (
                        <div className="pp-skill-tags">
                          {skillsByType['ux-design'].map((skill) => (
                            <div 
                              key={skill.id} 
                              className="pp-skill-tag"
                              onMouseEnter={() => setHoveredSkill({ skill, type: 'ux-design' })}
                              onMouseLeave={() => setHoveredSkill(null)}
                              onClick={() => handleOpenSkillModal('ux-design', skill)}
                            >
                              {skill.name}
                              {hoveredSkill?.skill.id === skill.id && renderSkillTooltip(skill)}
                            </div>
                          ))}
                          <button className="pp-add-skill-button" type="button" onClick={() => handleOpenSkillModal('ux-design')}>
                            Add Skill
                            <span className="pp-add-icon">+</span>
                          </button>
                        </div>
                      ) : (
                        <button className="pp-add-skill-button" type="button" onClick={() => handleOpenSkillModal('ux-design')}>
                          Add Skill
                          <span className="pp-add-icon">+</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="pp-additional-skills">
                  <h2 className="pp-additional-skills-title">Additional Skills</h2>
                  <p className="pp-additional-skills-description">
                    You can add skills here <strong>without providing details</strong> for now, but completing them later will help improve your match with better opportunities.
                  </p>
                  
                  <div className="pp-additional-skills-search">
                    <SearchIcon className="pp-search-icon" />
                    <input
                      type="text"
                      className="pp-search-input"
                      placeholder="Specific Item"
                      value={additionalSkillsSearch}
                      onChange={(e) => setAdditionalSkillsSearch(e.target.value)}
                    />
                    {additionalSkillsSearch && filteredAdditionalSkills.length > 0 && (
                      <div className="pp-additional-skills-dropdown">
                        {filteredAdditionalSkills.map((skill) => {
                          const isAdded = additionalSkills.includes(skill)
                          const isHovered = hoveredAdditionalSkill === skill
                          return (
                            <div
                              key={skill}
                              className={`pp-additional-skill-option ${isAdded ? 'pp-additional-skill-option--added' : ''}`}
                              onMouseEnter={() => setHoveredAdditionalSkill(skill)}
                              onMouseLeave={() => setHoveredAdditionalSkill(null)}
                              onClick={() => {
                                if (!isAdded) {
                                  setAdditionalSkills(prev => [...prev, skill])
                                  setAdditionalSkillsSearch('')
                                } else {
                                  setAdditionalSkills(prev => prev.filter(s => s !== skill))
                                }
                              }}
                            >
                              <span className="pp-additional-skill-name">{skill}</span>
                              {isAdded ? (
                                <div className="pp-additional-skill-status">
                                  {isHovered ? (
                                    <>
                                      <span className="pp-additional-skill-remove-text">Remove</span>
                                      <span className="pp-additional-skill-remove-icon">×</span>
                                    </>
                                  ) : (
                                    <>
                                      <span className="pp-additional-skill-added-text">Added</span>
                                      <CheckIcon className="pp-additional-skill-check-icon" />
                                    </>
                                  )}
                                </div>
                              ) : (
                                isHovered && (
                                  <div className="pp-additional-skill-status">
                                    <span className="pp-additional-skill-add-text">Add</span>
                                    <span className="pp-additional-skill-add-icon">+</span>
                                  </div>
                                )
                              )}
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>

                  {!additionalSkillsSearch && (
                    <div className="pp-skill-pills">
                      {allAdditionalSkills
                        .filter(skill => !additionalSkills.includes(skill))
                        .slice(0, 6)
                        .map((skill) => (
                          <div key={skill} className="pp-skill-pill pp-skill-pill-animate">
                            <span>{skill}</span>
                            <button 
                              className="pp-skill-pill-add" 
                              type="button" 
                              aria-label={`Add ${skill}`}
                              onClick={() => setAdditionalSkills(prev => [...prev, skill])}
                            >
                              +
                            </button>
                          </div>
                        ))}
                    </div>
                  )}

                  {additionalSkills.length > 0 ? (
                    <div className="pp-additional-skills-added">
                      {additionalSkills.map((skill) => (
                        <div 
                          key={skill} 
                          className="pp-skill-tag pp-skill-tag--additional pp-skill-tag-animate-in"
                          onMouseEnter={() => setHoveredAdditionalSkill(skill)}
                          onMouseLeave={() => setHoveredAdditionalSkill(null)}
                        >
                          {skill}
                          {hoveredAdditionalSkill === skill && (
                            <button 
                              className="pp-skill-tag-remove" 
                              type="button" 
                              aria-label={`Remove ${skill}`}
                              onClick={() => setAdditionalSkills(prev => prev.filter(s => s !== skill))}
                            >
                              ×
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    !additionalSkillsSearch && <p className="pp-no-skills-text">No Skill added yet...</p>
                  )}
                </div>
              </div>
            </div>

            <footer className="pp-card-footer">
              <button className="pp-ghost-button" type="button">
                Save and Exit
              </button>
              <div className="pp-footer-buttons">
                <button className="pp-secondary-button" type="button" onClick={goToProfileForm}>
                  <ArrowBackIcon className="pp-button-icon" />
                  Previous Step
                </button>
                <button className="pp-primary-button" type="button" onClick={goToSelfAssessment}>
                  Next: Self Assessment
                  <ArrowForwardIcon className="pp-primary-icon" />
                </button>
              </div>
            </footer>
          </section>
        ) : view === 'self-assessment' ? (
          <section className="pp-card">
            <header className="pp-card-header">
              <p className="pp-step-label">STEP 3/4</p>
              <div className="pp-title-container">
                <h1 className="pp-title">Self Assessment</h1>
                <p className="pp-subtitle">
                  There are no right or wrong answers. Simply choose the statements that best reflect how you see yourself.
                </p>
              </div>
            </header>

            <div className="pp-assessment-body">
              <h2 className="pp-assessment-question-title">How well do these statements describe you?</h2>
              
              <div className="pp-assessment-cards-stack">
                <div className={`pp-assessment-card pp-assessment-card-back pp-assessment-card-3 ${isCardAnimating ? 'pp-assessment-card-slide-up-2' : ''}`}>
                  <div className="pp-assessment-card-header">
                    <p className="pp-assessment-progress">Sentence {Math.min(currentQuestionIndex + 3, 5)}/5</p>
                  </div>
                  <div className="pp-assessment-card-content">
                    <p className="pp-assessment-statement">
                      I am able to express my ideas clearly, adjust how I communicate to the context, and understand information in different situations.
                    </p>
                    <div className="pp-assessment-options">
                      {['Not me', 'A bit me', 'Mostly me', 'Totally me'].map((option) => (
                        <label
                          key={option}
                          className={`pp-assessment-option ${assessmentAnswers[currentQuestionIndex + 2] === option ? 'pp-assessment-option--selected' : ''}`}
                        >
                          <span className="pp-assessment-option-label">{option}</span>
                          <input
                            type="radio"
                            name={`assessment-${currentQuestionIndex + 2}`}
                            value={option}
                            checked={assessmentAnswers[currentQuestionIndex + 2] === option}
                            onChange={() => {}}
                            className="pp-assessment-radio"
                            disabled
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={`pp-assessment-card pp-assessment-card-back pp-assessment-card-2 ${isCardAnimating ? 'pp-assessment-card-slide-up-1' : ''}`}>
                  <div className="pp-assessment-card-header">
                    <p className="pp-assessment-progress">Sentence {Math.min(currentQuestionIndex + 2, 5)}/5</p>
                  </div>
                  <div className="pp-assessment-card-content">
                    <p className="pp-assessment-statement">
                      I am able to express my ideas clearly, adjust how I communicate to the context, and understand information in different situations.
                    </p>
                    <div className="pp-assessment-options">
                      {['Not me', 'A bit me', 'Mostly me', 'Totally me'].map((option) => (
                        <label
                          key={option}
                          className={`pp-assessment-option ${assessmentAnswers[currentQuestionIndex + 1] === option ? 'pp-assessment-option--selected' : ''}`}
                        >
                          <span className="pp-assessment-option-label">{option}</span>
                          <input
                            type="radio"
                            name={`assessment-${currentQuestionIndex + 1}`}
                            value={option}
                            checked={assessmentAnswers[currentQuestionIndex + 1] === option}
                            onChange={() => {}}
                            className="pp-assessment-radio"
                            disabled
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={`pp-assessment-card pp-assessment-card-front ${isCardAnimating ? 'pp-assessment-card-slide-out' : 'pp-assessment-card-animate'}`}>
                  <div className="pp-assessment-card-header">
                    <p className="pp-assessment-progress">Sentence {currentQuestionIndex + 1}/5</p>
                  </div>
                  <div className="pp-assessment-card-content">
                    <p className="pp-assessment-statement">
                      I am able to express my ideas clearly, adjust how I communicate to the context, and understand information in different situations.
                    </p>
                    <div className="pp-assessment-options">
                      {['Not me', 'A bit me', 'Mostly me', 'Totally me'].map((option) => (
                        <label
                          key={option}
                          className={`pp-assessment-option ${assessmentAnswers[currentQuestionIndex] === option ? 'pp-assessment-option--selected' : ''}`}
                        >
                          <span className="pp-assessment-option-label">{option}</span>
                          <input
                            type="radio"
                            name={`assessment-${currentQuestionIndex}`}
                            value={option}
                            checked={assessmentAnswers[currentQuestionIndex] === option}
                            onChange={(e) => {
                              setAssessmentAnswers(prev => ({
                                ...prev,
                                [currentQuestionIndex]: e.target.value
                              }))
                            }}
                            className="pp-assessment-radio"
                            disabled={isCardAnimating}
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="pp-assessment-card-actions">
                    {currentQuestionIndex > 0 && (
                      <button className="pp-assessment-nav-button pp-assessment-nav-button--previous" type="button" onClick={handlePreviousQuestion} disabled={isCardAnimating}>
                        <ArrowBackIcon className="pp-assessment-nav-icon" />
                        Previous
                      </button>
                    )}
                    {assessmentAnswers[currentQuestionIndex] && (
                      <button className="pp-assessment-nav-button pp-assessment-nav-button--next" type="button" onClick={handleNextQuestion} disabled={isCardAnimating}>
                        Next
                        <ArrowForwardIcon className="pp-assessment-nav-icon" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <footer className="pp-card-footer">
              <button className="pp-ghost-button" type="button">
                Save and Exit
              </button>
              <div className="pp-footer-buttons">
                <button className="pp-secondary-button" type="button" onClick={goToSkills}>
                  <ArrowBackIcon className="pp-button-icon" />
                  Previous Step
                </button>
                <button className="pp-primary-button" type="button">
                  Next: English Level
                  <ArrowForwardIcon className="pp-primary-icon" />
                </button>
              </div>
            </footer>
          </section>
        ) : null}

        {openSkillModal && (
          <div className="pp-modal-overlay" onClick={handleCloseSkillModal}>
            <div className="pp-modal-content" onClick={(e) => e.stopPropagation()} ref={skillModalRef}>
              <button className="pp-modal-close" type="button" onClick={handleCloseSkillModal} aria-label="Close modal">
                ×
              </button>
              
              <div className="pp-modal-header">
                <h2 className="pp-modal-title">{editingSkill ? 'Edit Skill' : 'New Skill'}</h2>
              </div>

              <div className="pp-modal-body">
                <div className="pp-modal-field">
                  <label className="pp-modal-label">Search and select a skill or competence</label>
                  <div className="pp-skill-search-wrapper">
                    <SearchIcon className="pp-search-icon" />
                    <input
                      type="text"
                      className="pp-skill-search-input"
                      placeholder="Search skills..."
                      value={skillSearchQuery}
                      onChange={(e) => {
                        setSkillSearchQuery(e.target.value)
                        setIsSkillDropdownOpen(true)
                      }}
                      onFocus={() => {
                        if (skillSearchQuery) {
                          setIsSkillDropdownOpen(true)
                        }
                      }}
                      onClick={() => {
                        setIsKnowledgeLevelOpen(false)
                        if (skillSearchQuery) {
                          setIsSkillDropdownOpen(true)
                        }
                      }}
                    />
                    {skillSearchQuery && isSkillDropdownOpen && (
                      <div className="pp-skill-dropdown">
                        {filteredSkills.slice(0, 10).map((skill) => (
                          <button
                            key={skill}
                            type="button"
                            className={`pp-skill-option ${selectedSkill === skill ? 'pp-skill-option--selected' : ''}`}
                            onClick={() => {
                              setSelectedSkill(skill)
                              setSkillSearchQuery(skill)
                              setIsSkillDropdownOpen(false)
                            }}
                          >
                            {skill}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pp-modal-section">
                  <h3 className="pp-modal-section-title">Candidate Experience</h3>
                  <div className="pp-experience-options">
                    <button
                      type="button"
                      className={`pp-experience-option ${candidateExperience === 'work' ? 'pp-experience-option--selected' : ''}`}
                      onClick={() => setCandidateExperience('work')}
                    >
                      <span className={`pp-radio-button ${candidateExperience === 'work' ? 'pp-radio-button--selected' : ''}`}>
                        {candidateExperience === 'work' && <span className="pp-radio-dot"></span>}
                      </span>
                      <span className="pp-experience-option-text">Work Experience</span>
                    </button>
                    <button
                      type="button"
                      className={`pp-experience-option ${candidateExperience === 'academic' ? 'pp-experience-option--selected' : ''}`}
                      onClick={() => setCandidateExperience('academic')}
                    >
                      <span className={`pp-radio-button ${candidateExperience === 'academic' ? 'pp-radio-button--selected' : ''}`}>
                        {candidateExperience === 'academic' && <span className="pp-radio-dot"></span>}
                      </span>
                      <span className="pp-experience-option-text">Only Academic Experience</span>
                    </button>
                    <button
                      type="button"
                      className={`pp-experience-option ${candidateExperience === 'none' ? 'pp-experience-option--selected' : ''}`}
                      onClick={() => setCandidateExperience('none')}
                    >
                      <span className={`pp-radio-button ${candidateExperience === 'none' ? 'pp-radio-button--selected' : ''}`}>
                        {candidateExperience === 'none' && <span className="pp-radio-dot"></span>}
                      </span>
                      <span className="pp-experience-option-text">No Experience</span>
                    </button>
                  </div>
                </div>

                {candidateExperience && (
                  <div className="pp-modal-fields-row">
                    {(candidateExperience === 'work' || candidateExperience === 'academic') && (
                      <div className="pp-modal-field">
                        <label className="pp-modal-label">Years of Experience</label>
                        <input
                          type="number"
                          className="pp-modal-input"
                          placeholder=" "
                          value={yearsOfExperience}
                          onChange={(e) => setYearsOfExperience(e.target.value)}
                          min="0"
                          max="50"
                        />
                      </div>
                    )}

                    <div className="pp-modal-field">
                      <label className="pp-modal-label">Knowledge Level</label>
                      <div className="pp-modal-dropdown-wrapper">
                        <button
                          type="button"
                          className="pp-modal-dropdown-button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setIsKnowledgeLevelOpen(!isKnowledgeLevelOpen)
                            setIsFrequencyOpen(false)
                          }}
                        >
                          <span className={selectedKnowledgeLevel ? '' : 'pp-placeholder'}>
                            {selectedKnowledgeLevel || 'Select an option'}
                          </span>
                          <KeyboardArrowDownIcon className={`pp-dropdown-chevron ${isKnowledgeLevelOpen ? 'pp-dropdown-chevron--open' : ''}`} />
                        </button>
                        {isKnowledgeLevelOpen && (
                          <div className="pp-modal-dropdown" onClick={(e) => e.stopPropagation()}>
                            {knowledgeLevels.map((level) => (
                              <button
                                key={level}
                                type="button"
                                className="pp-modal-dropdown-item"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setSelectedKnowledgeLevel(level)
                                  setIsKnowledgeLevelOpen(false)
                                }}
                              >
                                {level}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pp-modal-field">
                      <label className="pp-modal-label">Frequency of usage</label>
                      <div className="pp-modal-dropdown-wrapper">
                        <button
                          type="button"
                          className="pp-modal-dropdown-button"
                          onClick={(e) => {
                            e.stopPropagation()
                            setIsFrequencyOpen(!isFrequencyOpen)
                            setIsKnowledgeLevelOpen(false)
                          }}
                        >
                          <span className={selectedFrequency ? '' : 'pp-placeholder'}>
                            {selectedFrequency || 'Select an option'}
                          </span>
                          <KeyboardArrowDownIcon className={`pp-dropdown-chevron ${isFrequencyOpen ? 'pp-dropdown-chevron--open' : ''}`} />
                        </button>
                        {isFrequencyOpen && (
                          <div className="pp-modal-dropdown" onClick={(e) => e.stopPropagation()}>
                            {frequencyOptions.map((freq) => (
                              <button
                                key={freq}
                                type="button"
                                className="pp-modal-dropdown-item"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setSelectedFrequency(freq)
                                  setIsFrequencyOpen(false)
                                }}
                              >
                                {freq}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="pp-modal-footer">
                <button className="pp-modal-cancel-button" type="button" onClick={handleCloseSkillModal}>
                  Cancel
                </button>
                <button 
                  className="pp-modal-add-button" 
                  type="button" 
                  onClick={handleAddSkill}
                  disabled={!skillSearchQuery.trim() && !selectedSkill}
                >
                  {editingSkill ? 'Update Skill' : 'Add Skill'}
                </button>
              </div>
            </div>
          </div>
        )}

        <p className="pp-support-text">
          Need help? Please send a message to our <a href="#chat">Chat</a> or mail{' '}
          <a href="mailto:recruiting.process@bairesdev.com">recruiting.process@bairesdev.com</a>
        </p>
      </main>
    </div>
  )
}

export default App
