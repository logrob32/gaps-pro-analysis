import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [showModal, setShowModal] = useState(true)
  const [companyName, setCompanyName] = useState('')
  const [workspaceId, setWorkspaceId] = useState('')
  const [data, setData] = useState({
    clientInfo: {
      companyName: '',
      companyWebsite: '',
      companyFacebook: '',
      facebookAdLibrary: '',
      companyInstagram: '',
      companyAddress: '',
      yearsInBusiness: '',
      phoenixUrl: '',
      phoenixUrlMobile: '',
      contacts: [{
        id: 1,
        contactName: '',
        contactTitle: '',
        contactEmail: '',
        contactPhone: '',
        profilePicture: '',
        linkedinUrl: '',
        facebookUrl: '',
        instagramUrl: '',
        twitterUrl: '',
        isPrimary: true
      }],
      businessOverview: '',
      businessType: 'Lead Gen',
      coverPhoto: '',
      profilePicture: ''
    },
    marketOverview: {
      audienceSize: '',
      buyerPercentage: '',
      avgYearlyCustomerValue: ''
    },
    companyOverview: {
      annualRevenue: '',
      newPercentage: '',
      currentPercentage: ''
    },
    gapsOpportunities: {
      annualWebsiteVisitors: '',
      annualLeads: '',
      annualNewClosedAccounts: ''
    },
    scenarioPlanning: {
      reachIncrease: 0,
      frequencyIncrease: 0,
      closingIncrease: 0
    },
    dataCollection: {
      // Lead Gen fields
      crmDms: '',
      schedulingReservation: '',
      accountingInvoicing: '',
      voip: '',
      other: '',
      // Retail fields  
      posSystem: '',
      voipRetail: '',
      onlineDelivery: '',
      loyaltyRewards: '',
      schedulingBooking: '',
      otherRetail: '',
      // Customer journey
      journeySteps: [
        {
          id: 1,
          title: 'Call/Lead Received',
          description: '',
          daysToNext: ''
        }
      ],
      showJourney: true
    },
    marketingSpend: {
      channels: [
        {
          id: 1,
          channel: '',
          monthlyManagementFee: '',
          monthlyAdSpend: ''
        }
      ]
    },
    sbaForecast: {
      annualRevenue: ''
    },
    strategy: {
      questions: {
        q1: { answer: '', reason: '' },
        q2: { answer: '', reason: '' },
        q3: { answer: '', reason: '' },
        q4: { answer: '', reason: '' },
        q5: { answer: '', reason: '' }
      },
      meetingValue: ''
    },
    comments: {},
    likes: {}
  })
  const [editMode, setEditMode] = useState(false)
  const [currentPage, setCurrentPage] = useState('Home')
  const [showBusinessOverview, setShowBusinessOverview] = useState(false)
  
  // Auto-save functionality
  useEffect(() => {
    if (!workspaceId) return
    
    const timeoutId = setTimeout(() => {
      localStorage.setItem(`gaps-pro-${workspaceId}`, JSON.stringify(data))
    }, 1000)

    return () => clearTimeout(timeoutId)
  }, [data, workspaceId])

  // Load data on workspace change
  useEffect(() => {
    if (!workspaceId) return
    
    const savedData = localStorage.getItem(`gaps-pro-${workspaceId}`)
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        setData(parsedData)
      } catch (error) {
        console.error('Error loading saved data:', error)
      }
    }
  }, [workspaceId])

  // Check URL for workspace parameter
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const workspace = urlParams.get('workspace')
    if (workspace) {
      setWorkspaceId(workspace)
      setShowModal(false)
    }
  }, [])

  const createWorkspace = () => {
    if (companyName.trim()) {
      const workspaceSlug = companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
      setWorkspaceId(workspaceSlug)
      window.history.pushState({}, '', `?workspace=${workspaceSlug}`)
      setShowModal(false)
    }
  }

  const updateData = (section, updates) => {
    setData(prev => ({
      ...prev,
      [section]: { ...prev[section], ...updates }
    }))
  }

  // Contact management functions
  const addContact = () => {
    const newContact = {
      id: Date.now(),
      contactName: '',
      contactTitle: '',
      contactEmail: '',
      contactPhone: '',
      isPrimary: false
    }
    
    setData(prev => ({
      ...prev,
      clientInfo: {
        ...prev.clientInfo,
        contacts: [...prev.clientInfo.contacts, newContact]
      }
    }))
  }

  const removeContact = (contactId) => {
    setData(prev => ({
      ...prev,
      clientInfo: {
        ...prev.clientInfo,
        contacts: prev.clientInfo.contacts.filter(contact => contact.id !== contactId)
      }
    }))
  }

  const setPrimaryContact = (contactId) => {
    setData(prev => ({
      ...prev,
      clientInfo: {
        ...prev.clientInfo,
        contacts: prev.clientInfo.contacts.map(contact => ({
          ...contact,
          isPrimary: contact.id === contactId
        }))
      }
    }))
  }

  const updateContact = (contactId, field, value) => {
    setData(prev => ({
      ...prev,
      clientInfo: {
        ...prev.clientInfo,
        contacts: prev.clientInfo.contacts.map(contact =>
          contact.id === contactId ? { ...contact, [field]: value } : contact
        )
      }
    }))
  }

  // URL-based logo recognition function
  const getBrandLogo = (url) => {
    if (!url) return null
    
    const domain = url.toLowerCase()
    
    if (domain.includes('facebook.com')) return '📘'
    if (domain.includes('instagram.com')) return '📷'
    if (domain.includes('linkedin.com')) return '💼'
    if (domain.includes('twitter.com') || domain.includes('x.com')) return '🐦'
    if (domain.includes('tiktok.com')) return '🎵'
    if (domain.includes('youtube.com')) return '📺'
    if (domain.includes('snapchat.com')) return '👻'
    if (domain.includes('pinterest.com')) return '📌'
    if (domain.includes('whatsapp.com')) return '💬'
    if (domain.includes('telegram.org')) return '✈️'
    if (domain.includes('discord.com')) return '🎮'
    
    return '🌐'
  }

  // AI Format function for business overview
  const formatBusinessOverview = () => {
    const text = data.clientInfo.businessOverview || ''
    if (!text.trim()) return

    let formatted = text.trim()
    
    // Define the 4 main sections
    const sections = [
      'Company Snapshot',
      'Product & Revenue Matrix', 
      'Geographics and Demographics Fields',
      'Average Yearly Customer Value Calculation'
    ]
    
    // Split into lines for processing
    const lines = formatted.split('\n')
    const processedLines = []
    let currentSection = null
    
    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].trim()
      
      if (!line) {
        processedLines.push('')
        continue
      }
      
      // Check if line is one of the main sections
      const matchedSection = sections.find(section => 
        line.toLowerCase().includes(section.toLowerCase()) || 
        section.toLowerCase().includes(line.toLowerCase())
      )
      
      if (matchedSection) {
        currentSection = matchedSection
        processedLines.push(`\n# **${matchedSection}**\n`)
        continue
      }
      
      // Format data based on current section
      if (currentSection === 'Company Snapshot') {
        // Format company information fields
        if (/^[A-Za-z\s&'()]+:\s*.+$/.test(line)) {
          const [field, ...valueParts] = line.split(':')
          const value = valueParts.join(':').trim()
          processedLines.push(`**${field.trim()}:** ${value}`)
        } else {
          processedLines.push(line)
        }
      }
      
      else if (currentSection === 'Product & Revenue Matrix') {
        // Format table header
        if (/^(Service\/Product Type|Product|Service|Type)/.test(line)) {
          processedLines.push(`\n**${line}**\n`)
        }
        // Format service/product entries
        else if (/^[A-Za-z\s&]+\s+(Service|Product\/Service)\s+\$[0-9,]+\s+[0-9]+\s+[0-9]+%$/.test(line)) {
          const parts = line.split(/\s+/)
          const serviceName = parts.slice(0, -4).join(' ')
          const type = parts[parts.length - 4]
          const price = parts[parts.length - 3]
          const frequency = parts[parts.length - 2]
          const percentage = parts[parts.length - 1]
          processedLines.push(`• **${serviceName} ${type}:** ${price} | Frequency: ${frequency} | Revenue: **${percentage}**`)
        }
        else {
          // Handle any other matrix data
          if (/\$[0-9,]+|[0-9]+%/.test(line)) {
            line = line.replace(/\$([0-9,]+)/g, '**$$$1**')
            line = line.replace(/([0-9]+)%/g, '**$1%**')
          }
          processedLines.push(line)
        }
      }
      
      else if (currentSection === 'Geographics and Demographics Fields') {
        // Format demographic fields
        if (/^[A-Za-z\s&'()]+:\s*.+$/.test(line)) {
          const [field, ...valueParts] = line.split(':')
          const value = valueParts.join(':').trim()
          processedLines.push(`**${field.trim()}:** ${value}`)
        } else {
          // Bold numbers and percentages
          if (/\$[0-9,]+|[0-9,]+|[0-9]+%/.test(line)) {
            line = line.replace(/\$([0-9,]+)/g, '**$$$1**')
            line = line.replace(/([0-9,]+)/g, '**$1**')
            line = line.replace(/([0-9]+)%/g, '**$1%**')
          }
          processedLines.push(line)
        }
      }
      
      else if (currentSection === 'Average Yearly Customer Value Calculation') {
        // Format calculation lines with multiplication
        if (/\$[0-9,]+\s*×\s*[0-9]+.*=\s*\$[0-9,]+/.test(line)) {
          const match = line.match(/^([A-Za-z\s&]+).*\$([0-9,]+)\s*×\s*([0-9]+).*=\s*\$([0-9,]+)/)
          if (match) {
            processedLines.push(`• **${match[1].trim()}:** $${match[2]} × ${match[3]} = **$${match[4]}**`)
          } else {
            processedLines.push(line)
          }
        }
        // Format total calculation line
        else if (/^Total/.test(line)) {
          const [label, ...valueParts] = line.split(':')
          if (valueParts.length > 0) {
            const value = valueParts.join(':').trim()
            processedLines.push(`\n**${label.trim()}:** **${value}**`)
          } else {
            processedLines.push(`**${line}**`)
          }
        }
        // Format individual service calculation headers
        else if (/^[A-Za-z\s&]+$/.test(line) && !line.includes(':') && !line.includes('$')) {
          processedLines.push(`\n**${line}**`)
        }
        else {
          // Bold dollar amounts
          if (/\$[0-9,]+/.test(line)) {
            line = line.replace(/\$([0-9,]+)/g, '**$$$1**')
          }
          processedLines.push(line)
        }
      }
      
      else {
        // Default formatting for lines not in a specific section
        if (/^[A-Za-z\s&'()]+:\s*.+$/.test(line)) {
          const [field, ...valueParts] = line.split(':')
          const value = valueParts.join(':').trim()
          processedLines.push(`**${field.trim()}:** ${value}`)
        } else {
          processedLines.push(line)
        }
      }
    }
    
    // Join lines and clean up
    formatted = processedLines.join('\n')
    
    // Clean up multiple line breaks
    formatted = formatted.replace(/\n{3,}/g, '\n\n')
    formatted = formatted.replace(/^\n+/, '')
    formatted = formatted.replace(/\n+$/, '')

    // Update the data
    updateData('clientInfo', { businessOverview: formatted.trim() })
  }

  // File upload handler
  const handleFileUpload = (type, event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        updateData('clientInfo', { [type]: e.target.result })
      }
      reader.readAsDataURL(file)
    }
  }

  // Social media functions
  const handleLike = (cardId) => {
    setData(prev => ({
      ...prev,
      likes: {
        ...prev.likes,
        [cardId]: (prev.likes[cardId] || 0) + 1
      }
    }))
  }

  const handleComment = (cardId) => {
    // Get available commenters
    const availableCommenters = ['Drive Social Media']
    if (data.clientInfo.contacts && data.clientInfo.contacts.length > 0) {
      data.clientInfo.contacts.forEach(contact => {
        if (contact.contactName && contact.contactName.trim()) {
          availableCommenters.push(contact.contactName.trim())
        }
      })
    }

    // Ask for commenter selection
    let commenterOptions = availableCommenters.map((name, index) => `${index + 1}. ${name}`).join('\n')
    const commenterChoice = prompt(`Who is commenting?\n\n${commenterOptions}\n\nEnter the number of your choice:`)
    
    if (!commenterChoice || isNaN(commenterChoice) || commenterChoice < 1 || commenterChoice > availableCommenters.length) {
      return // Cancel if invalid selection
    }

    const selectedCommenter = availableCommenters[parseInt(commenterChoice) - 1]

    // Ask for comment text
    const comment = prompt(`Add a comment as ${selectedCommenter} for ${cardId}:`)
    if (comment && comment.trim()) {
      const newComment = {
        id: Date.now(),
        text: comment.trim(),
        author: selectedCommenter,
        timestamp: new Date().toLocaleString()
      }
      
      setData(prev => ({
        ...prev,
        comments: {
          ...prev.comments,
          [cardId]: [...(prev.comments[cardId] || []), newComment]
        }
      }))
    }
  }

  const handleEditComment = (cardId, commentId) => {
    const cardComments = data.comments[cardId] || []
    const commentToEdit = cardComments.find(comment => comment.id === commentId)
    
    if (!commentToEdit) return

    const newText = prompt(`Edit comment by ${commentToEdit.author}:`, commentToEdit.text)
    if (newText !== null && newText.trim()) {
      setData(prev => ({
        ...prev,
        comments: {
          ...prev.comments,
          [cardId]: prev.comments[cardId].map(comment =>
            comment.id === commentId 
              ? { ...comment, text: newText.trim(), timestamp: `${comment.timestamp} (edited)` }
              : comment
          )
        }
      }))
    }
  }

  const handleShare = (cardId) => {
    const url = `${window.location.origin}${window.location.pathname}?workspace=${workspaceId}&card=${cardId}`
    navigator.clipboard.writeText(url).then(() => {
      alert(`${cardId} URL copied to clipboard!`)
    })
  }

  // Calculation functions
  const parseNumber = (value) => {
    if (!value) return 0
    // Convert to string and clean up
    const str = value.toString().toLowerCase().replace(/[$,%\s]/g, '')
    
    // Handle different formats
    if (str.includes('b')) {
      return parseFloat(str.replace('b', '')) * 1000000000
    }
    if (str.includes('m')) {
      return parseFloat(str.replace('m', '')) * 1000000
    }
    if (str.includes('k')) {
      return parseFloat(str.replace('k', '')) * 1000
    }
    
    // Handle regular numbers (including those with removed commas)
    const num = parseFloat(str)
    return isNaN(num) ? 0 : num
  }

  const formatNumber = (num) => {
    if (num >= 1000000000) return (num / 1000000000).toFixed(1) + 'B'
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toLocaleString()
  }

  const calculatePotentialBuyers = () => {
    const audience = parseNumber(data.marketOverview.audienceSize)
    const buyerPercent = parseFloat(data.marketOverview.buyerPercentage) || 0
    return Math.round(audience * (buyerPercent / 100))
  }

  const calculatePotentialRevenue = () => {
    const buyers = calculatePotentialBuyers()
    const avgValue = parseNumber(data.marketOverview.avgYearlyCustomerValue)
    return buyers * avgValue
  }

  // Helper function to calculate % of market rev share
  const calculateMarketRevSharePercentage = () => {
    const annualRevenue = parseNumber(data.companyOverview.annualRevenue)
    const totalMarketRevenue = calculatePotentialRevenue()
    if (annualRevenue && totalMarketRevenue) {
      return ((annualRevenue / totalMarketRevenue) * 100)
    }
    return 0
  }

  if (showModal) {
    return (
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="modal-header">
            <div className="modal-icon">🏢</div>
            <h2>Gaps Pro Analysis Database</h2>
            <p>Enter your company name to create a workspace</p>
          </div>
          
          <div className="modal-body">
            <input
              type="text"
              placeholder="Enter company name..."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && createWorkspace()}
              className="company-input"
            />
            
            <div className="modal-buttons">
              <button 
                onClick={createWorkspace}
                className={`create-btn ${companyName.trim() ? 'active' : ''}`}
                disabled={!companyName.trim()}
              >
                Create Workspace 🚀
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="cancel-btn"
              >
                Cancel
              </button>
            </div>
          </div>
          
          <div className="modal-footer">
            <p>Your workspace will be accessible via a unique URL that you can share with your team.</p>
          </div>
        </div>
      </div>
    )
  }

  const renderCard1 = () => (
    <div className="card client-info-card">
      <div className="card-header">
        <h3>Client Information</h3>
        <button 
          className="edit-btn"
          onClick={() => setEditMode(!editMode)}
        >
          {editMode ? 'Save' : 'Edit'}
        </button>
      </div>
      
      <div className="card-content">
        {editMode ? (
          /* Edit Mode */
          <div className="edit-mode">
            {/* Cover Photo Upload */}
            <div className="cover-photo-section">
              <div className="cover-photo-container">
                <input
                  type="file"
                  id="cover-photo"
                  accept="image/*"
                  onChange={(e) => handleFileUpload('coverPhoto', e)}
                  style={{ display: 'none' }}
                />
                <label htmlFor="cover-photo" className="upload-label cover-upload">
                  {data.clientInfo.coverPhoto ? (
                    <img src={data.clientInfo.coverPhoto} alt="Cover" className="cover-preview" />
                  ) : (
                    <div className="upload-placeholder cover-placeholder">
                      <span>+ Add Cover Photo</span>
                    </div>
                  )}
                </label>
              </div>
            </div>

            {/* Company Information */}
            <div className="form-section">
              <h4>Company Information</h4>
              <div className="input-grid">
                <input 
                  placeholder="Company Name"
                  value={data.clientInfo.companyName || ''}
                  onChange={(e) => updateData('clientInfo', { companyName: e.target.value })}
                />
                <input 
                  placeholder="Company Website"
                  value={data.clientInfo.companyWebsite || ''}
                  onChange={(e) => updateData('clientInfo', { companyWebsite: e.target.value })}
                />
                <input 
                  placeholder="Company Facebook URL"
                  value={data.clientInfo.companyFacebook || ''}
                  onChange={(e) => updateData('clientInfo', { companyFacebook: e.target.value })}
                />
                <input 
                  placeholder="Facebook Ad Library URL"
                  value={data.clientInfo.facebookAdLibrary || ''}
                  onChange={(e) => updateData('clientInfo', { facebookAdLibrary: e.target.value })}
                />
                <input 
                  placeholder="Company Instagram URL"
                  value={data.clientInfo.companyInstagram || ''}
                  onChange={(e) => updateData('clientInfo', { companyInstagram: e.target.value })}
                />
                <input 
                  placeholder="Company Address"
                  value={data.clientInfo.companyAddress || ''}
                  onChange={(e) => updateData('clientInfo', { companyAddress: e.target.value })}
                />
                <input 
                  placeholder="Years in Business"
                  value={data.clientInfo.yearsInBusiness || ''}
                  onChange={(e) => updateData('clientInfo', { yearsInBusiness: e.target.value })}
                />
                <input 
                  placeholder="Phoenix URL"
                  value={data.clientInfo.phoenixUrl || ''}
                  onChange={(e) => updateData('clientInfo', { phoenixUrl: e.target.value })}
                />
                <input 
                  placeholder="Phoenix URL (Mobile)"
                  value={data.clientInfo.phoenixUrlMobile || ''}
                  onChange={(e) => updateData('clientInfo', { phoenixUrlMobile: e.target.value })}
                />
              </div>
            </div>

            {/* Client Information - Multiple Contacts */}
            <div className="form-section">
              <div className="contacts-header">
                <h4>Client Information</h4>
                <button 
                  className="add-contact-btn"
                  onClick={addContact}
                  type="button"
                >
                  + Add Contact
                </button>
              </div>
              
              {data.clientInfo.contacts?.map((contact, index) => (
                <div key={contact.id} className="contact-form">
                  <div className="contact-form-header">
                    <h5>Contact {index + 1} {contact.isPrimary && '(Primary)'}</h5>
                    <div className="contact-actions">
                      {!contact.isPrimary && (
                        <button 
                          className="set-primary-btn"
                          onClick={() => setPrimaryContact(contact.id)}
                          type="button"
                        >
                          Set as Primary
                        </button>
                      )}
                      {data.clientInfo.contacts.length > 1 && (
                        <button 
                          className="remove-contact-btn"
                          onClick={() => removeContact(contact.id)}
                          type="button"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {/* Contact Profile Picture Upload */}
                  <div className="contact-profile-section">
                    <h6>Profile Picture</h6>
                    <input
                      type="file"
                      id={`contact-picture-${contact.id}`}
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0]
                        if (file) {
                          const reader = new FileReader()
                          reader.onload = (e) => {
                            updateContact(contact.id, 'profilePicture', e.target.result)
                          }
                          reader.readAsDataURL(file)
                        }
                      }}
                      style={{ display: 'none' }}
                    />
                    <label htmlFor={`contact-picture-${contact.id}`} className="upload-label contact-profile-upload">
                      {contact.profilePicture ? (
                        <img src={contact.profilePicture} alt="Contact Profile" className="contact-profile-preview" />
                      ) : (
                        <div className="upload-placeholder contact-profile-placeholder">
                          <span>+</span>
                        </div>
                      )}
                    </label>
                  </div>

                  <div className="input-grid">
                    <input 
                      placeholder="Contact Name"
                      value={contact.contactName || ''}
                      onChange={(e) => updateContact(contact.id, 'contactName', e.target.value)}
                    />
                    <input 
                      placeholder="Contact Title"
                      value={contact.contactTitle || ''}
                      onChange={(e) => updateContact(contact.id, 'contactTitle', e.target.value)}
                    />
                    <input 
                      placeholder="📧 Contact Email"
                      value={contact.contactEmail || ''}
                      onChange={(e) => updateContact(contact.id, 'contactEmail', e.target.value)}
                    />
                    <input 
                      placeholder="📞 Contact Phone"
                      value={contact.contactPhone || ''}
                      onChange={(e) => updateContact(contact.id, 'contactPhone', e.target.value)}
                    />
                    <input 
                      placeholder="💼 LinkedIn URL"
                      value={contact.linkedinUrl || ''}
                      onChange={(e) => updateContact(contact.id, 'linkedinUrl', e.target.value)}
                    />
                    <input 
                      placeholder="📘 Facebook URL"
                      value={contact.facebookUrl || ''}
                      onChange={(e) => updateContact(contact.id, 'facebookUrl', e.target.value)}
                    />
                    <input 
                      placeholder="📷 Instagram URL"
                      value={contact.instagramUrl || ''}
                      onChange={(e) => updateContact(contact.id, 'instagramUrl', e.target.value)}
                    />
                    <input 
                      placeholder="🐦 Twitter/X URL"
                      value={contact.twitterUrl || ''}
                      onChange={(e) => updateContact(contact.id, 'twitterUrl', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Business Overview with AI Format Button */}
            <div className="form-section">
              <div className="business-overview-header">
                <h4>Business Overview</h4>
                <button 
                  className="ai-format-btn"
                  onClick={formatBusinessOverview}
                  type="button"
                  title="AI Format - Automatically format with headers, bullet points, and bold text"
                >
                  🤖 AI Format
                </button>
              </div>
              <textarea 
                placeholder="Enter business overview..."
                value={data.clientInfo.businessOverview || ''}
                onChange={(e) => updateData('clientInfo', { businessOverview: e.target.value })}
                rows="6"
                className="business-overview-textarea"
              />
            </div>

            {/* Business Type Toggle */}
            <div className="form-section">
              <h4>Business Type</h4>
              <div className="toggle-section">
                <label className="toggle-label">
                  <input
                    type="radio"
                    name="businessType"
                    value="Lead Gen"
                    checked={data.clientInfo.businessType === 'Lead Gen'}
                    onChange={(e) => updateData('clientInfo', { businessType: e.target.value })}
                  />
                  Lead Gen
                </label>
                <label className="toggle-label">
                  <input
                    type="radio"
                    name="businessType"
                    value="Retail"
                    checked={data.clientInfo.businessType === 'Retail'}
                    onChange={(e) => updateData('clientInfo', { businessType: e.target.value })}
                  />
                  Retail
                </label>
              </div>
              <p className="toggle-description">
                {data.clientInfo.businessType === 'Lead Gen' 
                  ? 'Lead Gen: Tracks Website Visitors → Leads → Closed Accounts'
                  : 'Retail: Tracks Website Visitors → Closed Accounts (Direct Sales)'
                }
              </p>
            </div>
          </div>
        ) : (
          /* Display Mode - LinkedIn Profile View */
          <div className="linkedin-display-mode">
            {/* Cover Photo */}
            <div className="linkedin-cover">
              {data.clientInfo.coverPhoto && (
                <img src={data.clientInfo.coverPhoto} alt="Cover" className="cover-image" />
              )}
            </div>

            {/* Profile Section */}
            <div className="linkedin-profile-section">
              {/* Profile Picture */}
              <div className="linkedin-profile-picture">
                {(() => {
                  const primaryContact = data.clientInfo.contacts?.find(c => c.isPrimary)
                  if (primaryContact?.profilePicture) {
                    return <img src={primaryContact.profilePicture} alt="Profile" />
                  } else if (data.clientInfo.profilePicture) {
                    return <img src={data.clientInfo.profilePicture} alt="Profile" />
                  } else {
                    return (
                      <div className="profile-initial">
                        {primaryContact?.contactName?.charAt(0) || '?'}
                      </div>
                    )
                  }
                })()}
              </div>

              {/* Profile Info */}
              <div className="linkedin-profile-info">
                <h2 className="profile-name">
                  {data.clientInfo.contacts?.find(c => c.isPrimary)?.contactName || 'Contact Name'}
                </h2>
                <p className="profile-title">
                  {data.clientInfo.contacts?.find(c => c.isPrimary)?.contactTitle || 'Contact Title'}
                </p>
                <p className="profile-company">
                  {data.clientInfo.companyName || 'Company Name'}
                </p>
                <p className="profile-location">
                  {data.clientInfo.companyAddress || 'Company Address'}
                </p>
                
                {/* Company Social Media Links */}
                <div className="company-social-links">
                  {data.clientInfo.companyWebsite && (
                    <a href={data.clientInfo.companyWebsite} target="_blank" rel="noopener noreferrer" className="social-link">
                      {getBrandLogo(data.clientInfo.companyWebsite)}
                    </a>
                  )}
                  {data.clientInfo.companyFacebook && (
                    <a href={data.clientInfo.companyFacebook} target="_blank" rel="noopener noreferrer" className="social-link">
                      {getBrandLogo(data.clientInfo.companyFacebook)}
                    </a>
                  )}
                  {data.clientInfo.companyInstagram && (
                    <a href={data.clientInfo.companyInstagram} target="_blank" rel="noopener noreferrer" className="social-link">
                      {getBrandLogo(data.clientInfo.companyInstagram)}
                    </a>
                  )}
                </div>
                
                <button className="contact-button">
                  📧 Contact
                </button>
              </div>
            </div>

            {/* Additional Contacts */}
            {data.clientInfo.contacts?.filter(c => !c.isPrimary).length > 0 && (
              <div className="additional-contacts">
                <h4>Additional Contacts</h4>
                {data.clientInfo.contacts.filter(c => !c.isPrimary).map(contact => (
                  <div key={contact.id} className="additional-contact-card">
                    <div className="contact-avatar">
                      {contact.profilePicture ? (
                        <img src={contact.profilePicture} alt={contact.contactName} className="contact-avatar-img" />
                      ) : (
                        <div className="contact-avatar-initial">
                          {contact.contactName?.charAt(0) || '?'}
                        </div>
                      )}
                    </div>
                    <div className="contact-info">
                      <h5>{contact.contactName || 'Contact Name'}</h5>
                      <p>{contact.contactTitle || 'Contact Title'}</p>
                      <div className="contact-details">
                        {contact.contactEmail && (
                          <p className="contact-email">📧 {contact.contactEmail}</p>
                        )}
                        {contact.contactPhone && (
                          <p className="contact-phone">📞 {contact.contactPhone}</p>
                        )}
                      </div>
                      <div className="contact-social-links">
                        {contact.linkedinUrl && (
                          <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="social-link">
                            {getBrandLogo(contact.linkedinUrl)}
                          </a>
                        )}
                        {contact.facebookUrl && (
                          <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer" className="social-link">
                            {getBrandLogo(contact.facebookUrl)}
                          </a>
                        )}
                        {contact.instagramUrl && (
                          <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="social-link">
                            {getBrandLogo(contact.instagramUrl)}
                          </a>
                        )}
                        {contact.twitterUrl && (
                          <a href={contact.twitterUrl} target="_blank" rel="noopener noreferrer" className="social-link">
                            {getBrandLogo(contact.twitterUrl)}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Business Overview Display */}
            {data.clientInfo.businessOverview && (
              <div className="business-overview-display">
                <div className="business-overview-header">
                  <h4>Business Overview</h4>
                  <button 
                    className="toggle-overview-btn"
                    onClick={() => setShowBusinessOverview(!showBusinessOverview)}
                  >
                    {showBusinessOverview ? 'Hide' : 'Show'}
                  </button>
                </div>
                {showBusinessOverview && (
                  <div 
                    className="formatted-business-overview"
                    dangerouslySetInnerHTML={{
                      __html: data.clientInfo.businessOverview
                        .replace(/# \*\*(.*?)\*\*/g, '<h1>$1</h1>')
                        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                        .replace(/• /g, '• ')
                        .replace(/\n/g, '<br>')
                    }}
                  />
                )}
              </div>
            )}

            {/* Business Details */}
            <div className="business-details">
              <p><strong>Years in Business:</strong> {data.clientInfo.yearsInBusiness || 'N/A'}</p>
              <p><strong>Business Type:</strong> {data.clientInfo.businessType || 'Lead Gen'}</p>
            </div>
          </div>
        )}
      </div>
      
      {/* Comments Section */}
      {data.comments['Client Information'] && data.comments['Client Information'].length > 0 && (
        <div className="comments-section">
          <h4>Comments</h4>
          {data.comments['Client Information'].map(comment => (
            <div key={comment.id} className="comment">
              <div className="comment-header">
                <div className="comment-author">{comment.author}</div>
                <button 
                  className="edit-comment-btn"
                  onClick={() => handleEditComment('Client Information', comment.id)}
                >
                  Edit
                </button>
              </div>
              <div className="comment-text">{comment.text}</div>
              <div className="comment-timestamp">{comment.timestamp}</div>
            </div>
          ))}
        </div>
      )}
      
      <div className="card-actions">
        <button onClick={() => handleLike('Client Information')}>
          👍 Like {data.likes['Client Information'] ? `(${data.likes['Client Information']})` : ''}
        </button>
        <button onClick={() => handleComment('Client Information')}>
          💬 Comment
        </button>
        <button onClick={() => handleShare('Client Information')}>
          📤 Share
        </button>
      </div>
    </div>
  )

  const renderCard2 = () => (
    <div className="card market-overview-card">
      <div className="card-header">
        <h3>Market Overview</h3>
      </div>
      <div className="card-content">
        <div className="input-group">
          <div className="input-field">
            <label className="input-label">Audience Size (#)</label>
            <input 
              placeholder="Audience Size (#)"
              value={data.marketOverview.audienceSize}
              onChange={(e) => updateData('marketOverview', { audienceSize: e.target.value })}
            />
          </div>
          <div className="input-field">
            <label className="input-label">Buyer % (%)</label>
            <input 
              placeholder="Buyer % (%)"
              value={data.marketOverview.buyerPercentage}
              onChange={(e) => updateData('marketOverview', { buyerPercentage: e.target.value })}
            />
          </div>
          <div className="input-field">
            <label className="input-label">Avg Yearly Customer Value ($)</label>
            <input 
              placeholder="Avg Yearly Customer Value ($)"
              value={data.marketOverview.avgYearlyCustomerValue}
              onChange={(e) => updateData('marketOverview', { avgYearlyCustomerValue: e.target.value })}
            />
          </div>
        </div>
        
        {data.marketOverview.audienceSize && data.marketOverview.buyerPercentage && (
          <div className="calculation-display">
            <p><strong>Calculated Buyers:</strong> <span style={{color: 'green', fontWeight: 'bold'}}>{formatNumber(calculatePotentialBuyers())}</span></p>
            {data.marketOverview.avgYearlyCustomerValue && (
              <p><strong>Calculated Market Rev Share:</strong> <span style={{color: 'black', fontWeight: 'bold'}}>${formatNumber(calculatePotentialRevenue())}</span></p>
            )}
          </div>
        )}
      </div>
      
      {/* Comments Section */}
      {data.comments['Market Overview'] && data.comments['Market Overview'].length > 0 && (
        <div className="comments-section">
          <h4>Comments</h4>
          {data.comments['Market Overview'].map(comment => (
            <div key={comment.id} className="comment">
              <div className="comment-header">
                <div className="comment-author">{comment.author}</div>
                <button 
                  className="edit-comment-btn"
                  onClick={() => handleEditComment('Market Overview', comment.id)}
                >
                  Edit
                </button>
              </div>
              <div className="comment-text">{comment.text}</div>
              <div className="comment-timestamp">{comment.timestamp}</div>
            </div>
          ))}
        </div>
      )}
      
      <div className="card-actions">
        <button onClick={() => handleLike('Market Overview')}>
          👍 Like {data.likes['Market Overview'] ? `(${data.likes['Market Overview']})` : ''}
        </button>
        <button onClick={() => handleComment('Market Overview')}>
          💬 Comment
        </button>
        <button onClick={() => handleShare('Market Overview')}>
          📤 Share
        </button>
      </div>
    </div>
  )

  const renderCard3 = () => {
    // Helper function to calculate total customers
    const calculateTotalCustomers = () => {
      const annualRevenue = parseNumber(data.companyOverview.annualRevenue)
      const avgYearlyCustomerValue = parseNumber(data.marketOverview.avgYearlyCustomerValue)
      if (annualRevenue && avgYearlyCustomerValue) {
        return Math.round(annualRevenue / avgYearlyCustomerValue)
      }
      return 0
    }

    // Helper function to calculate new customers
    const calculateNewCustomers = () => {
      const totalCustomers = calculateTotalCustomers()
      const newPercentage = parseFloat(data.companyOverview.newPercentage) / 100
      if (totalCustomers && newPercentage) {
        return Math.round(totalCustomers * newPercentage)
      }
      return 0
    }

    return (
      <div className="card company-overview-card">
        <div className="card-header">
          <h3>Company Overview</h3>
        </div>
        <div className="card-content">
          <div className="input-group">
            <div className="input-field">
              <label className="input-label">Annual Revenue ($)</label>
              <input 
                placeholder="Annual Revenue ($)"
                value={data.companyOverview.annualRevenue}
                onChange={(e) => updateData('companyOverview', { annualRevenue: e.target.value })}
              />
            </div>
            <div className="input-field">
              <label className="input-label">New % (%)</label>
              <input 
                placeholder="New % (%)"
                value={data.companyOverview.newPercentage}
                onChange={(e) => updateData('companyOverview', { newPercentage: e.target.value })}
              />
            </div>
            <div className="input-field">
              <label className="input-label">Current % (%)</label>
              <input 
                placeholder="Current % (%)"
                value={data.companyOverview.currentPercentage}
                onChange={(e) => updateData('companyOverview', { currentPercentage: e.target.value })}
              />
            </div>
          </div>
          
          {data.companyOverview.annualRevenue && data.marketOverview.avgYearlyCustomerValue && (
            <div className="calculation-display">
              <p><strong>Calculated Total Customers:</strong> <span style={{color: 'black', fontWeight: 'bold'}}>{formatNumber(calculateTotalCustomers())}</span></p>
              {data.companyOverview.newPercentage && (
                <p><strong>Calculated New Customers:</strong> <span style={{color: 'green', fontWeight: 'bold'}}>{formatNumber(calculateNewCustomers())}</span></p>
              )}
              {calculatePotentialRevenue() > 0 && (
                <p><strong>Calculated % of Market Rev Share:</strong> <span style={{color: 'red', fontWeight: 'bold'}}>{calculateMarketRevSharePercentage().toFixed(2)}%</span></p>
              )}
            </div>
          )}
        </div>
        
        {/* Comments Section */}
        {data.comments['Company Overview'] && data.comments['Company Overview'].length > 0 && (
          <div className="comments-section">
            <h4>Comments</h4>
            {data.comments['Company Overview'].map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-author">{comment.author}</div>
                  <button 
                    className="edit-comment-btn"
                    onClick={() => handleEditComment('Company Overview', comment.id)}
                  >
                    Edit
                  </button>
                </div>
                <div className="comment-text">{comment.text}</div>
                <div className="comment-timestamp">{comment.timestamp}</div>
              </div>
            ))}
          </div>
        )}
        
        <div className="card-actions">
          <button onClick={() => handleLike('Company Overview')}>
            👍 Like {data.likes['Company Overview'] ? `(${data.likes['Company Overview']})` : ''}
          </button>
          <button onClick={() => handleComment('Company Overview')}>
            💬 Comment
          </button>
          <button onClick={() => handleShare('Company Overview')}>
            📤 Share
          </button>
        </div>
      </div>
    )
  }

  const renderCard4 = () => {
    const isLeadGen = data.clientInfo.businessType === 'Lead Gen'
    
    // Helper function to calculate reach gap
    const calculateReachGap = () => {
      const websiteVisitors = parseNumber(data.gapsOpportunities.annualWebsiteVisitors)
      const calculatedBuyers = calculatePotentialBuyers()
      if (websiteVisitors && calculatedBuyers) {
        const percentage = Math.min((websiteVisitors / calculatedBuyers) * 100, 100)
        return {
          positive: percentage.toFixed(1),
          negative: (100 - percentage).toFixed(1)
        }
      }
      return { positive: 0, negative: 100 }
    }

    // Helper function to calculate frequency gap (Lead Gen)
    const calculateFrequencyGapLeadGen = () => {
      const leads = parseNumber(data.gapsOpportunities.annualLeads)
      const websiteVisitors = parseNumber(data.gapsOpportunities.annualWebsiteVisitors)
      if (leads && websiteVisitors) {
        const percentage = Math.min((leads / websiteVisitors) * 100, 100)
        return {
          positive: percentage.toFixed(1),
          negative: (100 - percentage).toFixed(1)
        }
      }
      return { positive: 0, negative: 100 }
    }

    // Helper function to calculate closing gap
    const calculateClosingGap = () => {
      const closedAccounts = parseNumber(data.gapsOpportunities.annualNewClosedAccounts)
      const leads = parseNumber(data.gapsOpportunities.annualLeads)
      if (closedAccounts && leads) {
        const percentage = Math.min((closedAccounts / leads) * 100, 100)
        return {
          positive: percentage.toFixed(1),
          negative: (100 - percentage).toFixed(1)
        }
      }
      return { positive: 0, negative: 100 }
    }

    // Helper function to calculate frequency gap (Retail)
    const calculateFrequencyGapRetail = () => {
      const closedAccounts = parseNumber(data.gapsOpportunities.annualNewClosedAccounts)
      const websiteVisitors = parseNumber(data.gapsOpportunities.annualWebsiteVisitors)
      if (closedAccounts && websiteVisitors) {
        const percentage = Math.min((closedAccounts / websiteVisitors) * 100, 100)
        return {
          positive: percentage.toFixed(1),
          negative: (100 - percentage).toFixed(1)
        }
      }
      return { positive: 0, negative: 100 }
    }

    return (
      <div className="card gaps-opportunities-card">
        <div className="card-header">
          <h3>Gaps & Opps Overview</h3>
        </div>
        <div className="card-content">
          <div className="input-group">
            <div className="input-field">
              <label className="input-label">Annual Website Visitors (#)</label>
              <input 
                placeholder="Annual Website Visitors (#)"
                value={data.gapsOpportunities.annualWebsiteVisitors}
                onChange={(e) => updateData('gapsOpportunities', { annualWebsiteVisitors: e.target.value })}
              />
            </div>
            {isLeadGen && (
              <div className="input-field">
                <label className="input-label">Annual Leads (#)</label>
                <input 
                  placeholder="Annual Leads (#)"
                  value={data.gapsOpportunities.annualLeads}
                  onChange={(e) => updateData('gapsOpportunities', { annualLeads: e.target.value })}
                />
              </div>
            )}
            <div className="input-field">
              <label className="input-label">Annual New Closed Accounts (#)</label>
              <input 
                placeholder="Annual New Closed Accounts (#)"
                value={data.gapsOpportunities.annualNewClosedAccounts}
                onChange={(e) => updateData('gapsOpportunities', { annualNewClosedAccounts: e.target.value })}
              />
            </div>
          </div>
          
          {data.gapsOpportunities.annualWebsiteVisitors && calculatePotentialBuyers() > 0 && (
            <div className="calculation-display">
              {/* Reach Gap */}
              <div className="gap-calculation">
                <p style={{fontSize: '0.95rem'}}><strong>Reach Gap:</strong> 
                  <span style={{color: 'green', fontWeight: 'bold'}}> {calculateReachGap().positive}% Reach</span>
                  <span style={{color: 'red', fontWeight: 'bold'}}> -{calculateReachGap().negative}% Gap</span>
                </p>
                <p style={{fontSize: '0.9em', color: '#666', fontStyle: 'italic'}}>
                  {calculateReachGap().negative}% of annual buyers did not look at you as an option?
                </p>
              </div>

              {/* Frequency Gap - Lead Gen */}
              {isLeadGen && data.gapsOpportunities.annualLeads && (
                <div className="gap-calculation">
                  <p style={{whiteSpace: 'nowrap', fontSize: '0.95rem'}}><strong>Frequency Gap:</strong> 
                    <span style={{color: 'green', fontWeight: 'bold'}}> {calculateFrequencyGapLeadGen().positive}% Conversion</span>
                    <span style={{color: 'red', fontWeight: 'bold'}}> -{calculateFrequencyGapLeadGen().negative}% Gap</span>
                  </p>
                  <p style={{fontSize: '0.9em', color: '#666', fontStyle: 'italic'}}>
                    {calculateFrequencyGapLeadGen().negative}% of all annual returns are lost because researchers do not leave their contact information!?
                  </p>
                </div>
              )}

              {/* Closing Gap - Lead Gen */}
              {isLeadGen && data.gapsOpportunities.annualLeads && data.gapsOpportunities.annualNewClosedAccounts && (
                <div className="gap-calculation">
                  <p style={{fontSize: '0.95rem'}}><strong>Closing Gap:</strong> 
                    <span style={{color: 'green', fontWeight: 'bold'}}> {calculateClosingGap().positive}% Closed</span>
                    <span style={{color: 'red', fontWeight: 'bold'}}> -{calculateClosingGap().negative}% Gap</span>
                  </p>
                  <p style={{fontSize: '0.9em', color: '#666', fontStyle: 'italic'}}>
                    {calculateClosingGap().negative}% of your company's opportunities are being rejected or unqualified, What are the reasons?
                  </p>
                </div>
              )}

              {/* Frequency Gap - Retail */}
              {!isLeadGen && data.gapsOpportunities.annualNewClosedAccounts && (
                <div className="gap-calculation">
                  <p style={{whiteSpace: 'nowrap', fontSize: '0.95rem'}}><strong>Frequency Gap:</strong> 
                    <span style={{color: 'green', fontWeight: 'bold'}}> {calculateFrequencyGapRetail().positive}% Conversion</span>
                    <span style={{color: 'red', fontWeight: 'bold'}}> -{calculateFrequencyGapRetail().negative}% Gap</span>
                  </p>
                  <p style={{fontSize: '0.9em', color: '#666', fontStyle: 'italic'}}>
                    {calculateFrequencyGapRetail().negative}% of all annual returns are lost due to improper brand and ad frequency. The company is losing money because prospects simply forget after expressing initial interest.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Comments Section */}
        {data.comments['Gaps & Opportunities'] && data.comments['Gaps & Opportunities'].length > 0 && (
          <div className="comments-section">
            <h4>Comments</h4>
            {data.comments['Gaps & Opportunities'].map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-author">{comment.author}</div>
                  <button 
                    className="edit-comment-btn"
                    onClick={() => handleEditComment('Gaps & Opportunities', comment.id)}
                  >
                    Edit
                  </button>
                </div>
                <div className="comment-text">{comment.text}</div>
                <div className="comment-timestamp">{comment.timestamp}</div>
              </div>
            ))}
          </div>
        )}
        
        <div className="card-actions">
          <button onClick={() => handleLike('Gaps & Opportunities')}>
            👍 Like {data.likes['Gaps & Opportunities'] ? `(${data.likes['Gaps & Opportunities']})` : ''}
          </button>
          <button onClick={() => handleComment('Gaps & Opportunities')}>
            💬 Comment
          </button>
          <button onClick={() => handleShare('Gaps & Opportunities')}>
            📤 Share
          </button>
        </div>
      </div>
    )
  }

  const renderCard5 = () => {
    const isLeadGen = data.clientInfo.businessType === 'Lead Gen'
    
    // Get current percentages from Card 4 calculations
    const getCurrentReachPercentage = () => {
      const websiteVisitors = parseNumber(data.gapsOpportunities.annualWebsiteVisitors)
      const calculatedBuyers = calculatePotentialBuyers()
      if (websiteVisitors && calculatedBuyers) {
        return Math.min((websiteVisitors / calculatedBuyers) * 100, 100)
      }
      return 0
    }

    const getCurrentFrequencyPercentage = () => {
      if (isLeadGen) {
        const leads = parseNumber(data.gapsOpportunities.annualLeads)
        const websiteVisitors = parseNumber(data.gapsOpportunities.annualWebsiteVisitors)
        if (leads && websiteVisitors) {
          return Math.min((leads / websiteVisitors) * 100, 100)
        }
      } else {
        const closedAccounts = parseNumber(data.gapsOpportunities.annualNewClosedAccounts)
        const websiteVisitors = parseNumber(data.gapsOpportunities.annualWebsiteVisitors)
        if (closedAccounts && websiteVisitors) {
          return Math.min((closedAccounts / websiteVisitors) * 100, 100)
        }
      }
      return 0
    }

    const getCurrentClosingPercentage = () => {
      if (isLeadGen) {
        const closedAccounts = parseNumber(data.gapsOpportunities.annualNewClosedAccounts)
        const leads = parseNumber(data.gapsOpportunities.annualLeads)
        if (closedAccounts && leads) {
          return Math.min((closedAccounts / leads) * 100, 100)
        }
      }
      return 0
    }

    // Calculate scenario planning results
    const calculateScenarioResults = () => {
      const currentReach = getCurrentReachPercentage()
      const currentFrequency = getCurrentFrequencyPercentage()
      const currentClosing = getCurrentClosingPercentage()
      
      const newReach = currentReach + data.scenarioPlanning.reachIncrease
      const newFrequency = currentFrequency + data.scenarioPlanning.frequencyIncrease
      const newClosing = currentClosing + data.scenarioPlanning.closingIncrease
      
      const calculatedBuyers = calculatePotentialBuyers()
      const avgCustomerValue = parseNumber(data.marketOverview.avgYearlyCustomerValue)
      
      // Current values
      const currentWebsiteVisitors = parseNumber(data.gapsOpportunities.annualWebsiteVisitors)
      const currentLeads = parseNumber(data.gapsOpportunities.annualLeads)
      const currentClosedAccounts = parseNumber(data.gapsOpportunities.annualNewClosedAccounts)
      const currentRevenue = parseNumber(data.companyOverview.annualRevenue)
      
      // New values based on slider increases
      const newWebsiteVisitors = Math.round(calculatedBuyers * (newReach / 100))
      const newLeads = isLeadGen ? Math.round(newWebsiteVisitors * (newFrequency / 100)) : 0
      const newClosedAccounts = isLeadGen ? 
        Math.round(newLeads * (newClosing / 100)) : 
        Math.round(newWebsiteVisitors * (newFrequency / 100))
      
      // Additional values (differences)
      const additionalWebsiteVisitors = newWebsiteVisitors - currentWebsiteVisitors
      const additionalLeads = isLeadGen ? newLeads - currentLeads : 0
      const additionalClosedAccounts = newClosedAccounts - currentClosedAccounts
      const additionalRevenue = additionalClosedAccounts * avgCustomerValue
      
      // New totals
      const newTotalClosedAccounts = currentClosedAccounts + additionalClosedAccounts
      const newTotalRevenue = currentRevenue + additionalRevenue
      
      return {
        additionalWebsiteVisitors,
        additionalLeads,
        additionalClosedAccounts,
        additionalRevenue,
        newTotalClosedAccounts,
        newTotalRevenue
      }
    }

    const results = calculateScenarioResults()

    return (
      <div className="card scenario-planning-card">
        <div className="card-header">
          <h3>Scenarios Planning "What Ifs"</h3>
        </div>
        <div className="card-content">
          <div className="slider-group">
            <div className="slider-field">
              <label className="slider-label">
                Reach % Increase (Current: {getCurrentReachPercentage().toFixed(1)}%)
              </label>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={data.scenarioPlanning.reachIncrease}
                onChange={(e) => updateData('scenarioPlanning', { reachIncrease: parseInt(e.target.value) })}
                className="slider"
              />
              <span className="slider-value">+{data.scenarioPlanning.reachIncrease}%</span>
            </div>

            <div className="slider-field">
              <label className="slider-label">
                Frequency % Increase (Current: {getCurrentFrequencyPercentage().toFixed(1)}%)
              </label>
              <input
                type="range"
                min="0"
                max="50"
                step="1"
                value={data.scenarioPlanning.frequencyIncrease}
                onChange={(e) => updateData('scenarioPlanning', { frequencyIncrease: parseInt(e.target.value) })}
                className="slider"
              />
              <span className="slider-value">+{data.scenarioPlanning.frequencyIncrease}%</span>
            </div>

            {isLeadGen && (
              <div className="slider-field">
                <label className="slider-label">
                  Closing % Increase (Current: {getCurrentClosingPercentage().toFixed(1)}%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="1"
                  value={data.scenarioPlanning.closingIncrease}
                  onChange={(e) => updateData('scenarioPlanning', { closingIncrease: parseInt(e.target.value) })}
                  className="slider"
                />
                <span className="slider-value">+{data.scenarioPlanning.closingIncrease}%</span>
              </div>
            )}
          </div>

          {(data.scenarioPlanning.reachIncrease > 0 || data.scenarioPlanning.frequencyIncrease > 0 || data.scenarioPlanning.closingIncrease > 0) && (
            <div className="scenario-results">
              <h4>Scenario Results</h4>
              
              <div className="result-item">
                <p><strong>Additional Annual Website Visitors:</strong> <span style={{color: 'green', fontWeight: 'bold'}}>{formatNumber(results.additionalWebsiteVisitors)}</span></p>
              </div>
              
              {isLeadGen && (
                <div className="result-item">
                  <p><strong>Additional Annual Leads:</strong> <span style={{color: 'green', fontWeight: 'bold'}}>{formatNumber(results.additionalLeads)}</span></p>
                </div>
              )}
              
              <div className="result-item">
                <p><strong>Additional Annual New Accounts:</strong> <span style={{color: 'green', fontWeight: 'bold'}}>{formatNumber(results.additionalClosedAccounts)}</span></p>
              </div>
              
              <div className="result-item">
                <p><strong>Additional Annual Revenue:</strong> <span style={{color: 'green', fontWeight: 'bold'}}>${formatNumber(results.additionalRevenue)}</span></p>
              </div>
              
              <div className="result-item-highlighted">
                <p><strong>New Annual New Accounts Closed:</strong> <span style={{color: 'green', fontWeight: 'bold'}}>{formatNumber(results.newTotalClosedAccounts)}</span></p>
              </div>
              
              <div className="result-item-highlighted">
                <p><strong>New Total Annual Revenue:</strong> <span style={{color: 'green', fontWeight: 'bold'}}>${formatNumber(results.newTotalRevenue)}</span></p>
              </div>
            </div>
          )}
        </div>
        
        {/* Comments Section */}
        {data.comments['Scenario Planning'] && data.comments['Scenario Planning'].length > 0 && (
          <div className="comments-section">
            <h4>Comments</h4>
            {data.comments['Scenario Planning'].map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-author">{comment.author}</div>
                  <button 
                    className="edit-comment-btn"
                    onClick={() => handleEditComment('Scenario Planning', comment.id)}
                  >
                    Edit
                  </button>
                </div>
                <div className="comment-text">{comment.text}</div>
                <div className="comment-timestamp">{comment.timestamp}</div>
              </div>
            ))}
          </div>
        )}
        
        <div className="card-actions">
          <button onClick={() => handleLike('Scenario Planning')}>
            👍 Like {data.likes['Scenario Planning'] ? `(${data.likes['Scenario Planning']})` : ''}
          </button>
          <button onClick={() => handleComment('Scenario Planning')}>
            💬 Comment
          </button>
          <button onClick={() => handleShare('Scenario Planning')}>
            📤 Share
          </button>
        </div>
      </div>
    )
  }

  const renderCard6 = () => {
    const isLeadGen = data.clientInfo.businessType === 'Lead Gen'

    const addJourneyStep = () => {
      const newStep = {
        id: Date.now(),
        title: '',
        description: '',
        daysToNext: ''
      }
      setData(prev => ({
        ...prev,
        dataCollection: {
          ...prev.dataCollection,
          journeySteps: [...prev.dataCollection.journeySteps, newStep]
        }
      }))
    }

    const updateJourneyStep = (stepId, field, value) => {
      setData(prev => ({
        ...prev,
        dataCollection: {
          ...prev.dataCollection,
          journeySteps: prev.dataCollection.journeySteps.map(step =>
            step.id === stepId ? { ...step, [field]: value } : step
          )
        }
      }))
    }

    const removeJourneyStep = (stepId) => {
      if (data.dataCollection.journeySteps.length > 1) {
        setData(prev => ({
          ...prev,
          dataCollection: {
            ...prev.dataCollection,
            journeySteps: prev.dataCollection.journeySteps.filter(step => step.id !== stepId)
          }
        }))
      }
    }

    return (
      <div className="card data-collection-card">
        <div className="card-header">
          <h3>Data Collection & Flow</h3>
        </div>
        <div className="card-content">
          <div className="data-collection-layout">
            {/* Data Collection Inventory - Top Section */}
            <div className="data-inventory">
              <h4>Data Collection Inventory</h4>
              
              {isLeadGen ? (
                <div className="inventory-fields">
                  <div className="input-field">
                    <label className="input-label">CRM / DMS:</label>
                    <input
                      type="text"
                      placeholder="Enter CRM/DMS system"
                      value={data.dataCollection.crm}
                      onChange={(e) => updateData('dataCollection', { crm: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">Scheduling / Reservation Software:</label>
                    <input
                      type="text"
                      placeholder="Enter scheduling software"
                      value={data.dataCollection.schedulingSoftware}
                      onChange={(e) => updateData('dataCollection', { schedulingSoftware: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">Accounting / Invoicing Software:</label>
                    <input
                      type="text"
                      placeholder="Enter accounting software"
                      value={data.dataCollection.accountingSoftware}
                      onChange={(e) => updateData('dataCollection', { accountingSoftware: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">VOIP:</label>
                    <input
                      type="text"
                      placeholder="Enter VOIP system"
                      value={data.dataCollection.voip}
                      onChange={(e) => updateData('dataCollection', { voip: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">Other:</label>
                    <input
                      type="text"
                      placeholder="Enter other systems"
                      value={data.dataCollection.other}
                      onChange={(e) => updateData('dataCollection', { other: e.target.value })}
                    />
                  </div>
                </div>
              ) : (
                <div className="inventory-fields">
                  <div className="input-field">
                    <label className="input-label">POS System:</label>
                    <input
                      type="text"
                      placeholder="Enter POS system"
                      value={data.dataCollection.posSystem}
                      onChange={(e) => updateData('dataCollection', { posSystem: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">VOIP:</label>
                    <input
                      type="text"
                      placeholder="Enter VOIP system"
                      value={data.dataCollection.voip}
                      onChange={(e) => updateData('dataCollection', { voip: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">Online Delivery Platforms:</label>
                    <input
                      type="text"
                      placeholder="Enter delivery platforms"
                      value={data.dataCollection.onlineDeliveryPlatforms}
                      onChange={(e) => updateData('dataCollection', { onlineDeliveryPlatforms: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">Loyalty / Rewards Programs:</label>
                    <input
                      type="text"
                      placeholder="Enter loyalty programs"
                      value={data.dataCollection.loyaltyPrograms}
                      onChange={(e) => updateData('dataCollection', { loyaltyPrograms: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">Scheduling / Booking Software:</label>
                    <input
                      type="text"
                      placeholder="Enter booking software"
                      value={data.dataCollection.bookingSoftware}
                      onChange={(e) => updateData('dataCollection', { bookingSoftware: e.target.value })}
                    />
                  </div>
                  
                  <div className="input-field">
                    <label className="input-label">Other:</label>
                    <input
                      type="text"
                      placeholder="Enter other systems"
                      value={data.dataCollection.other}
                      onChange={(e) => updateData('dataCollection', { other: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Customer Journey Workflow - Bottom Section */}
            <div className="customer-journey">
              <div className="journey-header">
                <h4>Customer Journey Decision Tree</h4>
                <button 
                  onClick={() => updateData('dataCollection', { showJourney: !data.dataCollection.showJourney })}
                  className="toggle-journey-btn"
                >
                  {data.dataCollection.showJourney ? 'Hide' : 'Show'}
                </button>
              </div>
              
              {data.dataCollection.showJourney && (
                <div className="journey-workflow">
                  {data.dataCollection.journeySteps.map((step, index) => (
                    <div key={step.id} className="journey-step">
                      <div className="step-header">
                        <span className="step-number">{index + 1}</span>
                        <input
                          type="text"
                          placeholder="Checkpoint title"
                          value={step.title}
                          onChange={(e) => updateJourneyStep(step.id, 'title', e.target.value)}
                          className="step-title-input"
                        />
                        {data.dataCollection.journeySteps.length > 1 && (
                          <button
                            onClick={() => removeJourneyStep(step.id)}
                            className="remove-step-btn"
                          >
                            ×
                          </button>
                        )}
                      </div>
                      
                      <div className="step-content">
                        <div className="input-field">
                          <label className="input-label">Description:</label>
                          <textarea
                            placeholder="Describe this checkpoint"
                            value={step.description}
                            onChange={(e) => updateJourneyStep(step.id, 'description', e.target.value)}
                            rows="2"
                          />
                        </div>
                        
                        {index < data.dataCollection.journeySteps.length - 1 && (
                          <div className="input-field">
                            <label className="input-label">Days till next checkpoint:</label>
                            <input
                              type="number"
                              placeholder="Days"
                              value={step.daysToNext}
                              onChange={(e) => updateJourneyStep(step.id, 'daysToNext', e.target.value)}
                            />
                          </div>
                        )}
                      </div>
                      
                      {index < data.dataCollection.journeySteps.length - 1 && (
                        <div className="step-arrow">↓</div>
                      )}
                    </div>
                  ))}
                  
                  <button onClick={addJourneyStep} className="add-step-btn">
                    + Add Checkpoint
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Comments Section */}
        {data.comments['Data Collection'] && data.comments['Data Collection'].length > 0 && (
          <div className="comments-section">
            <h4>Comments</h4>
            {data.comments['Data Collection'].map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-author">{comment.author}</div>
                  <button 
                    className="edit-comment-btn"
                    onClick={() => handleEditComment('Data Collection', comment.id)}
                  >
                    Edit
                  </button>
                </div>
                <div className="comment-text">{comment.text}</div>
                <div className="comment-timestamp">{comment.timestamp}</div>
              </div>
            ))}
          </div>
        )}
        
        <div className="card-actions">
          <button onClick={() => handleLike('Data Collection')}>
            👍 Like {data.likes['Data Collection'] ? `(${data.likes['Data Collection']})` : ''}
          </button>
          <button onClick={() => handleComment('Data Collection')}>
            💬 Comment
          </button>
          <button onClick={() => handleShare('Data Collection')}>
            📤 Share
          </button>
        </div>
      </div>
    )
  }

  const renderCard7 = () => {
    
    const addMarketingChannel = () => {
      const newChannel = {
        id: Date.now(),
        channel: '',
        monthlyManagementFee: '',
        monthlyAdSpend: ''
      }
      setData(prev => ({
        ...prev,
        marketingSpend: {
          ...prev.marketingSpend,
          channels: [...prev.marketingSpend.channels, newChannel]
        }
      }))
    }

    const updateMarketingChannel = (channelId, field, value) => {
      setData(prev => ({
        ...prev,
        marketingSpend: {
          ...prev.marketingSpend,
          channels: prev.marketingSpend.channels.map(channel =>
            channel.id === channelId ? { ...channel, [field]: value } : channel
          )
        }
      }))
    }

    const removeMarketingChannel = (channelId) => {
      if (data.marketingSpend.channels.length > 1) {
        setData(prev => ({
          ...prev,
          marketingSpend: {
            ...prev.marketingSpend,
            channels: prev.marketingSpend.channels.filter(channel => channel.id !== channelId)
          }
        }))
      }
    }

    const calculateMonthlyTotal = (managementFee, adSpend) => {
      const management = parseFloat(managementFee) || 0
      const ad = parseFloat(adSpend) || 0
      return management + ad
    }

    const calculateTotalMonthlySpend = () => {
      return data.marketingSpend.channels.reduce((total, channel) => {
        return total + calculateMonthlyTotal(channel.monthlyManagementFee, channel.monthlyAdSpend)
      }, 0)
    }

    const calculateTotalAnnualSpend = () => {
      return calculateTotalMonthlySpend() * 12
    }

    const calculatePercentOfRevenue = () => {
      const annualRevenueStr = data.companyOverview.annualRevenue || '0'
      let annualRevenue = 0
      
      // Parse annual revenue with K/M suffixes
      if (typeof annualRevenueStr === 'string') {
        const cleanStr = annualRevenueStr.toLowerCase().replace(/[$,]/g, '')
        if (cleanStr.includes('m')) {
          annualRevenue = parseFloat(cleanStr.replace('m', '')) * 1000000
        } else if (cleanStr.includes('k')) {
          annualRevenue = parseFloat(cleanStr.replace('k', '')) * 1000
        } else {
          annualRevenue = parseFloat(cleanStr) || 0
        }
      } else {
        annualRevenue = parseFloat(annualRevenueStr) || 0
      }
      
      const totalAnnualSpend = calculateTotalAnnualSpend()
      if (annualRevenue === 0) return 0
      return (totalAnnualSpend / annualRevenue) * 100
    }

    const calculateAdditionalSpendFor8Percent = () => {
      const annualRevenueStr = data.companyOverview.annualRevenue || '0'
      let annualRevenue = 0
      
      // Parse annual revenue with K/M suffixes
      if (typeof annualRevenueStr === 'string') {
        const cleanStr = annualRevenueStr.toLowerCase().replace(/[$,]/g, '')
        if (cleanStr.includes('m')) {
          annualRevenue = parseFloat(cleanStr.replace('m', '')) * 1000000
        } else if (cleanStr.includes('k')) {
          annualRevenue = parseFloat(cleanStr.replace('k', '')) * 1000
        } else {
          annualRevenue = parseFloat(cleanStr) || 0
        }
      } else {
        annualRevenue = parseFloat(annualRevenueStr) || 0
      }
      
      const totalAnnualSpend = calculateTotalAnnualSpend()
      const eightPercentTarget = annualRevenue * 0.08
      return Math.max(0, eightPercentTarget - totalAnnualSpend)
    }

    const formatNumber = (num) => {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M'
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K'
      }
      return num.toFixed(0)
    }

    return (
      <div className="card marketing-spend-card">
        <div className="card-header">
          <h3>Current Marketing & Advertising Spend</h3>
        </div>
        <div className="card-content">
          <div className="marketing-channels">
            <div className="channels-header">
              <div className="channel-input-header">Marketing Channel</div>
              <div className="channel-input-header">Monthly Management Fee</div>
              <div className="channel-input-header">Monthly Ad Spend</div>
              <div className="channel-input-header">Monthly Total Spend</div>
              <div className="channel-input-header">Actions</div>
            </div>
            
            {data.marketingSpend.channels.map((channel) => (
              <div key={channel.id} className="channel-row">
                <input
                  type="text"
                  placeholder="Google, TV, Billboard, etc."
                  value={channel.channel}
                  onChange={(e) => updateMarketingChannel(channel.id, 'channel', e.target.value)}
                  className="channel-input"
                />
                <input
                  type="number"
                  placeholder="0"
                  value={channel.monthlyManagementFee}
                  onChange={(e) => updateMarketingChannel(channel.id, 'monthlyManagementFee', e.target.value)}
                  className="channel-input"
                />
                <input
                  type="number"
                  placeholder="0"
                  value={channel.monthlyAdSpend}
                  onChange={(e) => updateMarketingChannel(channel.id, 'monthlyAdSpend', e.target.value)}
                  className="channel-input"
                />
                <div className="channel-calculation">
                  ${formatNumber(calculateMonthlyTotal(channel.monthlyManagementFee, channel.monthlyAdSpend))}
                </div>
                {data.marketingSpend.channels.length > 1 && (
                  <button
                    onClick={() => removeMarketingChannel(channel.id)}
                    className="remove-channel-btn"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
            
            <button onClick={addMarketingChannel} className="add-channel-btn">
              + Add Marketing Channel
            </button>
          </div>

          <div className="marketing-calculations">
            <h4>Marketing Spend Analysis</h4>
            <div className="calculation-grid">
              <div className="calculation-item">
                <strong>Total Monthly Spend:</strong> ${formatNumber(calculateTotalMonthlySpend())}
              </div>
              <div className="calculation-item">
                <strong>Total Annual Spend:</strong> ${formatNumber(calculateTotalAnnualSpend())}
              </div>
              <div className="calculation-item">
                <strong>% of Annual Revenue:</strong> <span style={{color: 'red', fontWeight: 'bold'}}>{calculatePercentOfRevenue().toFixed(1)}%</span>
              </div>
              <div className="calculation-item">
                <strong>Additional Spend to hit 8% of Annual Revenue:</strong> <span style={{color: 'red', fontWeight: 'bold'}}>${formatNumber(calculateAdditionalSpendFor8Percent())}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Comments Section */}
        {data.comments['Marketing Spend'] && data.comments['Marketing Spend'].length > 0 && (
          <div className="comments-section">
            <h4>Comments</h4>
            {data.comments['Marketing Spend'].map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-author">{comment.author}</div>
                  <button 
                    className="edit-comment-btn"
                    onClick={() => handleEditComment('Marketing Spend', comment.id)}
                  >
                    Edit
                  </button>
                </div>
                <div className="comment-text">{comment.text}</div>
                <div className="comment-timestamp">{comment.timestamp}</div>
              </div>
            ))}
          </div>
        )}
        
        <div className="card-actions">
          <button onClick={() => handleLike('Marketing Spend')}>
            👍 Like {data.likes['Marketing Spend'] ? `(${data.likes['Marketing Spend']})` : ''}
          </button>
          <button onClick={() => handleComment('Marketing Spend')}>
            💬 Comment
          </button>
          <button onClick={() => handleShare('Marketing Spend')}>
            📤 Share
          </button>
        </div>
      </div>
    )
  }

  const renderCard8 = () => {
    const parseRevenueInput = (input) => {
      if (!input) return 0
      const cleanStr = input.toString().toLowerCase().replace(/[$,]/g, '')
      
      if (cleanStr.includes('million') || cleanStr.includes('m')) {
        return parseFloat(cleanStr.replace(/million|m/g, '')) * 1000000
      } else if (cleanStr.includes('thousand') || cleanStr.includes('k')) {
        return parseFloat(cleanStr.replace(/thousand|k/g, '')) * 1000
      } else {
        return parseFloat(cleanStr) || 0
      }
    }

    const formatNumber = (num) => {
      if (num >= 1000000) {
        return '$' + (num / 1000000).toFixed(1) + 'M'
      } else if (num >= 1000) {
        return '$' + (num / 1000).toFixed(1) + 'K'
      }
      return '$' + num.toFixed(0)
    }

    const formatCustomers = (num) => {
      return Math.round(num).toLocaleString()
    }

    const getAvgYearlyCustomerValue = () => {
      return parseNumber(data.marketOverview.avgYearlyCustomerValue) || 1000 // Default fallback
    }

    const calculateForecastData = () => {
      const startingRevenue = parseRevenueInput(data.sbaForecast.annualRevenue)
      if (startingRevenue === 0) return []

      const avgCustomerValue = getAvgYearlyCustomerValue()
      const forecastData = []

      for (let year = 1; year <= 5; year++) {
        const prevYear = forecastData[year - 2]
        
        // Start of Year Revenue
        const startOfYearRevenue = year === 1 ? startingRevenue : 
          prevYear.startOfYearRevenue + prevYear.minimumROI

        // Spend Increase from Prior Year
        const currentMarketingBudget = startOfYearRevenue * 0.08
        const prevMarketingBudget = year === 1 ? 0 : forecastData[year - 2].annualMarketingBudget
        const spendIncrease = currentMarketingBudget - prevMarketingBudget

        // Annual Marketing Budget (8%)
        const annualMarketingBudget = startOfYearRevenue * 0.08

        // Monthly Marketing Budget
        const monthlyMarketingBudget = annualMarketingBudget / 12

        // Minimum 3x ROI on Spend
        const minimumROI = annualMarketingBudget * 3

        // End Of Year Minimum Revenue
        const endOfYearRevenue = startOfYearRevenue + minimumROI

        // % of Revenue Increase
        const revenueIncreasePercent = (endOfYearRevenue / startOfYearRevenue) * 100

        // Customers calculations
        const customersAnnual = minimumROI / avgCustomerValue
        const customersMonthly = customersAnnual / 12
        const customersWeekly = customersAnnual / 52
        const customersDaily = customersAnnual / 365

        forecastData.push({
          year,
          startOfYearRevenue,
          spendIncrease,
          annualMarketingBudget,
          monthlyMarketingBudget,
          minimumROI,
          endOfYearRevenue,
          revenueIncreasePercent,
          customersAnnual,
          customersMonthly,
          customersWeekly,
          customersDaily
        })
      }

      return forecastData
    }

    const forecastData = calculateForecastData()
    const showCalculations = parseRevenueInput(data.sbaForecast.annualRevenue) > 0

    return (
      <div className="card sba-forecast-card">
        <div className="card-header">
          <h3>SBA 5 Year Marketing Budget Forecast</h3>
        </div>
        <div className="card-content">
          <div className="sba-input-section">
            <div className="input-field">
              <label className="input-label">Annual Revenue:</label>
              <input
                type="text"
                placeholder="Enter revenue (e.g., 1M, 500K, 2Million)"
                value={data.sbaForecast.annualRevenue}
                onChange={(e) => updateData('sbaForecast', { annualRevenue: e.target.value })}
                className="sba-revenue-input"
              />
            </div>
          </div>

          {showCalculations && (
            <>
              <div className="sba-forecast-table">
                <table className="forecast-table">
                  <thead>
                    <tr>
                      <th>Year</th>
                      <th>Start of Year Revenue</th>
                      <th>Spend Increase from Prior Year</th>
                      <th>Annual Marketing Budget (8%)</th>
                      <th>Monthly Marketing Budget</th>
                      <th>Minimum 3x ROI on Spend</th>
                      <th>End Of Year Minimum Revenue</th>
                      <th>% of Revenue Increase</th>
                      <th>Customers (Annual)</th>
                      <th>Customers (Monthly)</th>
                      <th>Customers (Weekly)</th>
                      <th>Customers (Daily)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {forecastData.map((row, index) => (
                      <tr key={row.year} className={row.year === 4 ? 'highlight-year' : ''}>
                        <td>{row.year}</td>
                        <td>{formatNumber(row.startOfYearRevenue)}</td>
                        <td className="spend-increase">{formatNumber(row.spendIncrease)}</td>
                        <td>{formatNumber(row.annualMarketingBudget)}</td>
                        <td>{formatNumber(row.monthlyMarketingBudget)}</td>
                        <td>{formatNumber(row.minimumROI)}</td>
                        <td>{formatNumber(row.endOfYearRevenue)}</td>
                        <td>{row.revenueIncreasePercent.toFixed(1)}%</td>
                        <td>{formatCustomers(row.customersAnnual)}</td>
                        <td>{formatCustomers(row.customersMonthly)}</td>
                        <td>{formatCustomers(row.customersWeekly)}</td>
                        <td>{formatCustomers(row.customersDaily)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="sba-final-calculations">
                <h4>End of Year 5 - Worst Case Scenario Projection</h4>
                <div className="final-calc-grid">
                  <div className="final-calc-item">
                    <div className="calc-label">Minimum Annual Revenue:</div>
                    <div className="calc-value-large green">{formatNumber(forecastData[4]?.endOfYearRevenue || 0)}</div>
                  </div>
                  <div className="final-calc-item">
                    <div className="calc-label">Minimum Annual Marketing Budget:</div>
                    <div className="calc-value">{formatNumber(forecastData[4]?.annualMarketingBudget || 0)}</div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        
        {/* Comments Section */}
        {data.comments['SBA Forecast'] && data.comments['SBA Forecast'].length > 0 && (
          <div className="comments-section">
            <h4>Comments</h4>
            {data.comments['SBA Forecast'].map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-author">{comment.author}</div>
                  <button 
                    className="edit-comment-btn"
                    onClick={() => handleEditComment('SBA Forecast', comment.id)}
                  >
                    Edit
                  </button>
                </div>
                <div className="comment-text">{comment.text}</div>
                <div className="comment-timestamp">{comment.timestamp}</div>
              </div>
            ))}
          </div>
        )}
        
        <div className="card-actions">
          <button onClick={() => handleLike('SBA Forecast')}>
            👍 Like {data.likes['SBA Forecast'] ? `(${data.likes['SBA Forecast']})` : ''}
          </button>
          <button onClick={() => handleComment('SBA Forecast')}>
            💬 Comment
          </button>
          <button onClick={() => handleShare('SBA Forecast')}>
            📤 Share
          </button>
        </div>
      </div>
    )
  }

  const renderCard9 = () => {
    const updateStrategyQuestion = (questionId, field, value) => {
      setData(prev => ({
        ...prev,
        strategy: {
          ...prev.strategy,
          questions: {
            ...prev.strategy.questions,
            [questionId]: {
              ...prev.strategy.questions[questionId],
              [field]: value
            }
          }
        }
      }))
    }

    const updateMeetingValue = (value) => {
      setData(prev => ({
        ...prev,
        strategy: {
          ...prev.strategy,
          meetingValue: value
        }
      }))
    }

    const getDropdownColor = (answer) => {
      if (answer === 'Yes') return '#27ae60'
      if (answer === 'No') return '#e74c3c'
      if (answer === 'Other') return '#f39c12'
      return '#6c757d'
    }

    const shouldShowQuestion = (questionNumber) => {
      if (questionNumber === 1) return true
      const prevQuestion = `q${questionNumber - 1}`
      return data.strategy.questions[prevQuestion].answer !== ''
    }

    const formatNumber = (num) => {
      if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M'
      } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K'
      }
      return num.toFixed(0)
    }

    const parseValue = (value) => {
      if (!value) return 0
      // Convert to string and clean up - remove $, commas, spaces
      const cleanStr = value.toString().toLowerCase().replace(/[$,%\s]/g, '')
      
      // Handle different formats
      if (cleanStr.includes('b')) {
        return parseFloat(cleanStr.replace('b', '')) * 1000000000
      } else if (cleanStr.includes('m')) {
        return parseFloat(cleanStr.replace('m', '')) * 1000000
      } else if (cleanStr.includes('k')) {
        return parseFloat(cleanStr.replace('k', '')) * 1000
      } else {
        const num = parseFloat(cleanStr)
        return isNaN(num) ? 0 : num
      }
    }

    const calculateCurrentSnapshot = () => {
      const companyName = data.clientInfo.companyName || 'Company'
      const yearsInBusiness = data.clientInfo.yearsInBusiness || 'N/A'
      const annualRevenue = parseNumber(data.companyOverview.annualRevenue)
      const marketRevShare = calculateMarketRevSharePercentage() || 0
      
      // Marketing spend calculations
      const totalMonthlySpend = data.marketingSpend.channels.reduce((total, channel) => {
        const management = parseFloat(channel.monthlyManagementFee) || 0
        const ad = parseFloat(channel.monthlyAdSpend) || 0
        return total + management + ad
      }, 0)
      const totalAnnualSpend = totalMonthlySpend * 12
      const marketingSpendPercent = annualRevenue > 0 ? (totalAnnualSpend / annualRevenue) * 100 : 0

      // Gap analysis data
      const calculatedBuyers = calculatePotentialBuyers()
      const annualWebsiteVisitors = parseNumber(data.gapsOpportunities.annualWebsiteVisitors) || 0
      const annualLeads = parseNumber(data.gapsOpportunities.annualLeads) || 0
      const annualNewAccounts = parseNumber(data.gapsOpportunities.annualNewClosedAccounts) || 0

      // Percentage calculations
      const lookAtPercent = calculatedBuyers > 0 ? Math.min((annualWebsiteVisitors / calculatedBuyers) * 100, 100) : 0
      const talkToPercent = annualWebsiteVisitors > 0 ? (annualLeads / annualWebsiteVisitors) * 100 : 0
      const buyFromPercent = annualWebsiteVisitors > 0 ? (annualNewAccounts / annualWebsiteVisitors) * 100 : 0

      return {
        companyName,
        yearsInBusiness,
        annualRevenue,
        marketRevShare,
        totalAnnualSpend,
        marketingSpendPercent,
        calculatedBuyers,
        annualWebsiteVisitors,
        annualLeads,
        annualNewAccounts,
        lookAtPercent,
        talkToPercent,
        buyFromPercent
      }
    }

    const snapshot = calculateCurrentSnapshot()

    const questions = [
      {
        id: 'q1',
        text: 'To ensure predictable growth, are you committed to following the SBA\'s recommendation and investing 8% of your annual revenue into marketing each year?',
        options: ['Yes', 'No']
      },
      {
        id: 'q2', 
        text: 'And are you aligned with focusing that budget specifically on fixing the sales funnel gaps we\'ve identified, rather than continuing with what\'s currently in place?',
        options: ['Yes', 'No']
      },
      {
        id: 'q3',
        text: 'If those funnel gaps were actively solved, would you expect to gain more market share and drive better results?',
        options: ['Yes', 'No']
      },
      {
        id: 'q4',
        text: 'Assuming we return with a tailored solution that directly addresses each gap and fits within your budget, are you ready to move forward with a partnership in our next meeting?',
        options: ['Yes', 'No']
      },
      {
        id: 'q5',
        text: 'In our next meeting, we\'ll be ready to move forward — so will anyone else need to be present to give the green light, or is that solely your call?',
        options: ['Yes', 'No']
      }
    ]

    return (
      <div className="card strategy-card">
        <div className="card-header">
          <h3>What's Next… "Strategize the Path Forward"</h3>
        </div>
        <div className="card-content">
          <div className="foundational-questions">
            <h4>Foundational Questions to Address:</h4>
            
            {questions.map((question, index) => (
              shouldShowQuestion(index + 1) && (
                <div key={question.id} className="strategy-question">
                  <div className="question-text">
                    {index + 1}. {question.text}
                  </div>
                  <select
                    value={data.strategy.questions[question.id].answer}
                    onChange={(e) => updateStrategyQuestion(question.id, 'answer', e.target.value)}
                    className="strategy-dropdown"
                    style={{ borderColor: getDropdownColor(data.strategy.questions[question.id].answer) }}
                  >
                    <option value="">Select an answer...</option>
                    {question.options.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                   {data.strategy.questions[question.id].answer === 'No' && (
                    <div className="reason-input">
                      <input
                        type="text"
                        placeholder="Why?"
                        value={data.strategy.questions[question.id].reason}
                        onChange={(e) => updateStrategyQuestion(question.id, 'reason', e.target.value)}
                        className="reason-text-input"
                      />
                    </div>
                  )}
                </div>
              )
            ))}

            <div className="meeting-value-question">
              <div className="question-text">
                How valuable was this meeting for you today on a scale from 1-10?
              </div>
              <input
                type="number"
                min="1"
                max="10"
                placeholder="Enter 1-10"
                value={data.strategy.meetingValue}
                onChange={(e) => updateMeetingValue(e.target.value)}
                className="meeting-value-input"
              />
            </div>
          </div>

          <div className="current-snapshot">
            <h4>Current Snapshot</h4>
            <div className="snapshot-table">
              <div className="snapshot-row">
                <div className="snapshot-label">Company Name:</div>
                <div className="snapshot-value">{snapshot.companyName}</div>
              </div>
              <div className="snapshot-row">
                <div className="snapshot-label">Years in Business:</div>
                <div className="snapshot-value">{snapshot.yearsInBusiness}</div>
              </div>
              <div className="snapshot-row">
                <div className="snapshot-label">Current Annual Revenue:</div>
                <div className="snapshot-value">${formatNumber(snapshot.annualRevenue)}</div>
              </div>
              <div className="snapshot-row">
                <div className="snapshot-label">Current % of Market Rev Share:</div>
                <div className="snapshot-value red-text">{snapshot.marketRevShare.toFixed(2)}%</div>
              </div>
              <div className="snapshot-row">
                <div className="snapshot-label">Current Annual Marketing Spend:</div>
                <div className="snapshot-value">
                  <span className={snapshot.marketingSpendPercent >= 8 ? 'green-text' : 'red-text'}>
                    {snapshot.marketingSpendPercent.toFixed(1)}%
                  </span>
                  {' '}
                  ${formatNumber(snapshot.totalAnnualSpend)}
                </div>
              </div>
              <div className="snapshot-row">
                <div className="snapshot-label">Total Annual Buyers in Service Area:</div>
                <div className="snapshot-value">{formatNumber(snapshot.calculatedBuyers)}</div>
              </div>
              <div className="snapshot-row">
                <div className="snapshot-label">% / # that look at {snapshot.companyName}:</div>
                <div className="snapshot-value">
                  <span className="red-text">{snapshot.lookAtPercent.toFixed(1)}%</span>
                  {' '}
                  {formatNumber(snapshot.annualWebsiteVisitors)}
                </div>
              </div>
              <div className="snapshot-row">
                <div className="snapshot-label">% / # that talk to {snapshot.companyName}:</div>
                <div className="snapshot-value">
                  <span className="red-text">{snapshot.talkToPercent.toFixed(1)}%</span>
                  {' '}
                  {formatNumber(snapshot.annualLeads)}
                </div>
              </div>
              <div className="snapshot-row">
                <div className="snapshot-label">% / # that buy from {snapshot.companyName}:</div>
                <div className="snapshot-value">
                  <span className="red-text">{snapshot.buyFromPercent.toFixed(1)}%</span>
                  {' '}
                  {formatNumber(snapshot.annualNewAccounts)}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Comments Section */}
        {data.comments['Strategy'] && data.comments['Strategy'].length > 0 && (
          <div className="comments-section">
            <h4>Comments</h4>
            {data.comments['Strategy'].map(comment => (
              <div key={comment.id} className="comment">
                <div className="comment-header">
                  <div className="comment-author">{comment.author}</div>
                  <button 
                    className="edit-comment-btn"
                    onClick={() => handleEditComment('Strategy', comment.id)}
                  >
                    Edit
                  </button>
                </div>
                <div className="comment-text">{comment.text}</div>
                <div className="comment-timestamp">{comment.timestamp}</div>
              </div>
            ))}
          </div>
        )}
        
        <div className="card-actions">
          <button onClick={() => handleLike('Strategy')}>
            👍 Like {data.likes['Strategy'] ? `(${data.likes['Strategy']})` : ''}
          </button>
          <button onClick={() => handleComment('Strategy')}>
            💬 Comment
          </button>
          <button onClick={() => handleShare('Strategy')}>
            📤 Share
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Gaps Pro Analysis Database</h1>
        <p>Workspace: {workspaceId}</p>
        <nav className="navigation">
          <button 
            className={currentPage === 'Home' ? 'active' : ''}
            onClick={() => setCurrentPage('Home')}
          >
            Home
          </button>
          <button 
            className={currentPage === 'Research & Tools' ? 'active' : ''}
            onClick={() => setCurrentPage('Research & Tools')}
          >
            Research & Tools
          </button>
          <button 
            className={currentPage === 'Marketing 101' ? 'active' : ''}
            onClick={() => setCurrentPage('Marketing 101')}
          >
            Marketing 101
          </button>
          <button 
            className={currentPage === 'Analytics' ? 'active' : ''}
            onClick={() => setCurrentPage('Analytics')}
          >
            Analytics
          </button>
        </nav>
      </header>

      <main className="main-content">
        {currentPage === 'Home' && (
          <div className="cards-container">
            {/* Card 1 - Full width */}
            <div className="card-row card-1">
              {renderCard1()}
            </div>
            
            {/* Cards 2, 3, 4 - Side by side */}
            <div className="card-row cards-2-3-4">
              {renderCard2()}
              {renderCard3()}
              {renderCard4()}
            </div>
            
            {/* Cards 5-9 - Full width stacked */}
            <div className="card-row cards-5-9">
              {renderCard5()}
              {renderCard6()}
              {renderCard7()}
              {renderCard8()}
              {renderCard9()}
            </div>
          </div>
        )}
        
        {currentPage === 'Research & Tools' && (
          <div className="page-content">
            <h2>Research & Tools</h2>
            <p>Research tools and resources will be available here.</p>
          </div>
        )}
        
        {currentPage === 'Marketing 101' && (
          <div className="page-content">
            <h2>Marketing 101</h2>
            <p>Marketing education and best practices will be displayed here.</p>
          </div>
        )}
        
        {currentPage === 'Analytics' && (
          <div className="page-content">
            <h2>Analytics</h2>
            <p>Analytics dashboard and insights will be shown here.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App

