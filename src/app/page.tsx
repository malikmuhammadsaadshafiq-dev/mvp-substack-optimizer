'use client'

import { useState, useEffect, useMemo } from 'react'
import { 
  LayoutDashboard, 
  Settings, 
  Home, 
  Plus, 
  Search, 
  Filter,
  Download,
  Moon,
  Sun,
  CheckCircle2,
  AlertCircle,
  Upload,
  X
} from 'lucide-react'
import { SubscriptionCard } from '@/components/SubscriptionCard'
import { StatCard } from '@/components/StatCard'
import { ImportModal } from '@/components/ImportModal'
import { cn, formatCurrency } from '@/lib/utils'

interface Subscription {
  id: string
  name: string
  vendor: string
  totalSeats: number
  utilizedSeats: number
  annualCost: number
  renewalDate: string
  department: string
  category: string
}

const initialSubscriptions: Subscription[] = [
  {
    id: '1',
    name: 'Salesforce',
    vendor: 'Salesforce',
    totalSeats: 150,
    utilizedSeats: 128,
    annualCost: 45000,
    renewalDate: '2024-06-15',
    department: 'Sales',
    category: 'CRM'
  },
  {
    id: '2',
    name: 'Slack',
    vendor: 'Slack Technologies',
    totalSeats: 200,
    utilizedSeats: 184,
    annualCost: 24000,
    renewalDate: '2024-08-22',
    department: 'Company-wide',
    category: 'Communication'
  },
  {
    id: '3',
    name: 'Zoom',
    vendor: 'Zoom Video Communications',
    totalSeats: 100,
    utilizedSeats: 45,
    annualCost: 18000,
    renewalDate: '2024-05-10',
    department: 'Company-wide',
    category: 'Video Conferencing'
  },
  {
    id: '4',
    name: 'Adobe Creative Cloud',
    vendor: 'Adobe',
    totalSeats: 50,
    utilizedSeats: 15,
    annualCost: 36000,
    renewalDate: '2024-09-01',
    department: 'Design',
    category: 'Creative'
  },
  {
    id: '5',
    name: 'Microsoft 365',
    vendor: 'Microsoft',
    totalSeats: 250,
    utilizedSeats: 220,
    annualCost: 75000,
    renewalDate: '2024-12-31',
    department: 'Company-wide',
    category: 'Productivity'
  },
  {
    id: '6',
    name: 'Figma',
    vendor: 'Figma',
    totalSeats: 40,
    utilizedSeats: 30,
    annualCost: 14400,
    renewalDate: '2024-07-18',
    department: 'Design',
    category: 'Design'
  },
  {
    id: '7',
    name: 'Notion',
    vendor: 'Notion Labs',
    totalSeats: 120,
    utilizedSeats: 72,
    annualCost: 14400,
    renewalDate: '2024-10-05',
    department: 'Product',
    category: 'Documentation'
  },
  {
    id: '8',
    name: 'GitHub Enterprise',
    vendor: 'GitHub',
    totalSeats: 80,
    utilizedSeats: 76,
    annualCost: 52800,
    renewalDate: '2024-11-20',
    department: 'Engineering',
    category: 'Development'
  },
  {
    id: '9',
    name: 'Datadog',
    vendor: 'Datadog',
    totalSeats: 25,
    utilizedSeats: 10,
    annualCost: 45000,
    renewalDate: '2024-04-15',
    department: 'Engineering',
    category: 'Monitoring'
  },
  {
    id: '10',
    name: 'AWS Console',
    vendor: 'Amazon Web Services',
    totalSeats: 60,
    utilizedSeats: 42,
    annualCost: 0,
    renewalDate: '2024-12-01',
    department: 'Engineering',
    category: 'Infrastructure'
  },
  {
    id: '11',
    name: 'HubSpot',
    vendor: 'HubSpot',
    totalSeats: 45,
    utilizedSeats: 38,
    annualCost: 27000,
    renewalDate: '2024-08-30',
    department: 'Marketing',
    category: 'Marketing'
  },
  {
    id: '12',
    name: 'Jira',
    vendor: 'Atlassian',
    totalSeats: 90,
    utilizedSeats: 85,
    annualCost: 21600,
    renewalDate: '2024-06-22',
    department: 'Product',
    category: 'Project Management'
  }
]

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'home' | 'dashboard' | 'settings'>('home')
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(initialSubscriptions)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'name' | 'cost' | 'utilization' | 'renewal'>('name')
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error'} | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingSub, setEditingSub] = useState<Subscription | null>(null)
  const [isImportOpen, setIsImportOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  const [userName, setUserName] = useState('Alex Chen')
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    vendor: '',
    totalSeats: '',
    utilizedSeats: '',
    annualCost: '',
    renewalDate: '',
    department: '',
    category: ''
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  
  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('subscriptions')
    if (saved) {
      try {
        setSubscriptions(JSON.parse(saved))
      } catch {}
    }
    const savedName = localStorage.getItem('userName')
    if (savedName) setUserName(savedName)
    
    // Simulate loading
    setTimeout(() => setLoading(false), 800)
  }, [])
  
  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('subscriptions', JSON.stringify(subscriptions))
  }, [subscriptions])
  
  useEffect(() => {
    localStorage.setItem('userName', userName)
  }, [userName])
  
  // Toast auto-hide
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000)
      return () => clearTimeout(timer)
    }
  }, [toast])
  
  const filteredSubscriptions = useMemo(() => {
    let filtered = subscriptions.filter(sub => 
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.department.toLowerCase().includes(searchQuery.toLowerCase())
    )
    
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name)
        case 'cost': return b.annualCost - a.annualCost
        case 'utilization': return (b.utilizedSeats / b.totalSeats) - (a.utilizedSeats / a.totalSeats)
        case 'renewal': return new Date(a.renewalDate).getTime() - new Date(b.renewalDate).getTime()
        default: return 0
      }
    })
    
    return filtered
  }, [subscriptions, searchQuery, sortBy])
  
  const stats = useMemo(() => {
    const totalSpend = subscriptions.reduce((sum, sub) => sum + sub.annualCost, 0)
    const totalSeats = subscriptions.reduce((sum, sub) => sum + sub.totalSeats, 0)
    const totalUtilized = subscriptions.reduce((sum, sub) => sum + sub.utilizedSeats, 0)
    const wastedSpend = subscriptions.reduce((sum, sub) => {
      const unused = Math.max(0, sub.totalSeats - sub.utilizedSeats)
      return sum + (unused * (sub.annualCost / sub.totalSeats))
    }, 0)
    
    return {
      totalSpend,
      totalSeats,
      totalUtilized,
      utilizationRate: totalSeats > 0 ? Math.round((totalUtilized / totalSeats) * 100) : 0,
      wastedSpend,
      wastedPercentage: totalSpend > 0 ? Math.round((wastedSpend / totalSpend) * 100) : 0,
      underutilizedCount: subscriptions.filter(sub => (sub.utilizedSeats / sub.totalSeats) < 0.6).length
    }
  }, [subscriptions])
  
  const handleDelete = (id: string) => {
    setSubscriptions(prev => prev.filter(sub => sub.id !== id))
    setToast({ message: 'Subscription removed', type: 'success' })
  }
  
  const handleEdit = (sub: Subscription) => {
    setEditingSub(sub)
    setFormData({
      name: sub.name,
      vendor: sub.vendor,
      totalSeats: sub.totalSeats.toString(),
      utilizedSeats: sub.utilizedSeats.toString(),
      annualCost: sub.annualCost.toString(),
      renewalDate: sub.renewalDate,
      department: sub.department,
      category: sub.category
    })
    setFormErrors({})
    setIsModalOpen(true)
  }
  
  const handleAdd = () => {
    setEditingSub(null)
    setFormData({
      name: '',
      vendor: '',
      totalSeats: '',
      utilizedSeats: '',
      annualCost: '',
      renewalDate: '',
      department: '',
      category: ''
    })
    setFormErrors({})
    setIsModalOpen(true)
  }
  
  const validateForm = () => {
    const errors: Record<string, string> = {}
    if (!formData.name.trim()) errors.name = 'Name is required'
    if (!formData.vendor.trim()) errors.vendor = 'Vendor is required'
    if (!formData.totalSeats || parseInt(formData.totalSeats) <= 0) errors.totalSeats = 'Valid seat count required'
    if (!formData.annualCost || parseInt(formData.annualCost) < 0) errors.annualCost = 'Valid cost required'
    if (!formData.renewalDate) errors.renewalDate = 'Renewal date required'
    if (!formData.department.trim()) errors.department = 'Department required'
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    const newSub: Subscription = {
      id: editingSub?.id || Math.random().toString(36).substr(2, 9),
      name: formData.name,
      vendor: formData.vendor,
      totalSeats: parseInt(formData.totalSeats),
      utilizedSeats: parseInt(formData.utilizedSeats) || 0,
      annualCost: parseInt(formData.annualCost),
      renewalDate: formData.renewalDate,
      department: formData.department,
      category: formData.category || 'Software'
    }
    
    if (editingSub) {
      setSubscriptions(prev => prev.map(sub => sub.id === editingSub.id ? newSub : sub))
      setToast({ message: 'Subscription updated successfully', type: 'success' })
    } else {
      setSubscriptions(prev => [...prev, newSub])
      setToast({ message: 'Subscription added successfully', type: 'success' })
    }
    
    setIsModalOpen(false)
  }
  
  const handleImport = (data: { name: string; utilizedSeats: number }[]) => {
    setSubscriptions(prev => prev.map(sub => {
      const match = data.find(d => d.name.toLowerCase() === sub.name.toLowerCase())
      if (match) {
        return { ...sub, utilizedSeats: Math.min(match.utilizedSeats, sub.totalSeats) }
      }
      return sub
    }))
    setToast({ message: `Updated ${data.length} subscriptions from SSO data`, type: 'success' })
  }
  
  const handleExport = () => {
    const dataStr = JSON.stringify(subscriptions, null, 2)
    navigator.clipboard.writeText(dataStr)
    setToast({ message: 'Data copied to clipboard', type: 'success' })
  }
  
  const navItems = [
    { id: 'home', label: 'Subscriptions', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const
  
  if (loading) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="space-y-4 w-64">
          <div className="h-8 bg-bg-raised rounded skeleton" />
          <div className="h-32 bg-bg-raised rounded skeleton" />
          <div className="h-32 bg-bg-raised rounded skeleton" />
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-bg-base">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 h-12 bg-bg-base/80 backdrop-blur-md border-b border-border-default">
        <div className="max-w-[1200px] mx-auto h-full px-4 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <h1 className="font-semibold text-text-primary text-sm tracking-tight">SubStack Optimizer</h1>
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = activeTab === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium interactive focus-ring",
                      isActive 
                        ? "bg-accent/10 text-accent" 
                        : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsImportOpen(true)}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-text-secondary hover:text-text-primary interactive focus-ring rounded-md"
            >
              <Upload className="w-3.5 h-3.5" />
              Import SSO
            </button>
            <button 
              onClick={handleAdd}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-accent text-black text-xs font-medium rounded-full hover:bg-accent-hover interactive focus-ring active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Sub
            </button>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main className="max-w-[1200px] mx-auto p-4 pt-6">
        {activeTab === 'home' && (
          <div className="space-y-6 fade-in">
            {/* Search and Filter */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
                <input
                  type="text"
                  placeholder="Search subscriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-8 pl-9 pr-3 bg-bg-raised border border-border-default rounded-md text-xs text-text-primary placeholder:text-text-tertiary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 interactive"
                />
              </div>
              
              <div className="flex items-center gap-2">
                <Filter className="w-3.5 h-3.5 text-text-tertiary" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="h-8 px-2 bg-bg-raised border border-border-default rounded-md text-xs text-text-primary focus:border-accent focus:outline-none interactive cursor-pointer"
                >
                  <option value="name">Sort by Name</option>
                  <option value="cost">Sort by Cost</option>
                  <option value="utilization">Sort by Utilization</option>
                  <option value="renewal">Sort by Renewal</option>
                </select>
              </div>
            </div>
            
            {/* Subscriptions Grid */}
            {filteredSubscriptions.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-12 h-12 rounded-full bg-bg-raised border border-border-default flex items-center justify-center mb-3">
                  <Search className="w-5 h-5 text-text-tertiary" />
                </div>
                <h3 className="text-sm font-medium text-text-primary mb-1">No subscriptions found</h3>
                <p className="text-xs text-text-secondary mb-4">Try adjusting your search or add a new subscription</p>
                <button 
                  onClick={handleAdd}
                  className="px-4 py-2 bg-accent text-black text-xs font-medium rounded-full hover:bg-accent-hover interactive focus-ring"
                >
                  Add your first subscription
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredSubscriptions.map((sub) => (
                  <SubscriptionCard 
                    key={sub.id} 
                    subscription={sub} 
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'dashboard' && (
          <div className="space-y-6 fade-in">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-text-primary mb-1">Overview</h2>
              <p className="text-xs text-text-secondary">Track utilization and identify wasted spend across your SaaS stack</p>
            </div>
            
            {/* Bento Grid Stats */}
            <div className="bento-grid">
              <StatCard 
                title="Annual SaaS Spend"
                value={formatCurrency(stats.totalSpend)}
                subtitle="Across all tracked subscriptions"
                trend="up"
                trendValue="12%"
                className="feature"
                size="large"
              />
              
              <StatCard 
                title="License Utilization"
                value={`${stats.utilizationRate}%`}
                subtitle={`${stats.totalUtilized} of ${stats.totalSeats} seats active`}
                trend={stats.utilizationRate > 70 ? 'up' : 'down'}
                trendValue={stats.utilizationRate > 70 ? 'Good' : 'Review'}
                className="tall"
              />
              
              <StatCard 
                title="Wasted Spend"
                value={formatCurrency(stats.wastedSpend)}
                subtitle={`${stats.wastedPercentage}% of total budget`}
                trend="down"
                trendValue="Critical"
                className="wide"
              />
              
              <StatCard 
                title="Underutilized Apps"
                value={stats.underutilizedCount.toString()}
                subtitle="Below 60% utilization"
                trend="neutral"
              />
              
              <StatCard 
                title="Potential Savings"
                value={formatCurrency(stats.wastedSpend * 0.8)}
                subtitle="By optimizing underused licenses"
                trend="up"
                trendValue="Target"
              />
            </div>
            
            {/* Recent Activity */}
            <div className="bg-bg-raised border border-border-default rounded-lg p-4">
              <h3 className="text-sm font-medium text-text-primary mb-4">Recent Alerts</h3>
              <div className="space-y-3">
                {subscriptions
                  .filter(sub => (sub.utilizedSeats / sub.totalSeats) < 0.5)
                  .slice(0, 3)
                  .map(sub => (
                    <div key={sub.id} className="flex items-center gap-3 p-2 rounded-md bg-bg-base border border-border-default">
                      <AlertCircle className="w-4 h-4 text-warning flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-text-primary font-medium truncate">{sub.name}</p>
                        <p className="text-xs text-text-tertiary">
                          Only {Math.round((sub.utilizedSeats / sub.totalSeats) * 100)}% utilization
                        </p>
                      </div>
                      <button 
                        onClick={() => handleEdit(sub)}
                        className="text-xs text-accent hover:underline interactive"
                      >
                        Review
                      </button>
                    </div>
                  ))}
                {subscriptions.filter(sub => (sub.utilizedSeats / sub.totalSeats) < 0.5).length === 0 && (
                  <div className="flex items-center gap-3 p-2 text-text-tertiary">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                    <span className="text-xs">No underutilized subscriptions detected</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'settings' && (
          <div className="max-w-xl fade-in">
            <h2 className="text-lg font-semibold text-text-primary mb-6">Settings</h2>
            
            <div className="space-y-6">
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-medium text-text-primary mb-4">Profile</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-text-secondary mb-1.5">Display Name</label>
                    <input
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="w-full h-8 px-3 bg-bg-base border border-border-default rounded-md text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 interactive"
                    />
                  </div>
                </div>
              </div>
              
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-medium text-text-primary mb-4">Appearance</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="w-4 h-4 text-text-secondary" /> : <Sun className="w-4 h-4 text-text-secondary" />}
                    <div>
                      <p className="text-xs font-medium text-text-primary">Dark Mode</p>
                      <p className="text-xs text-text-tertiary">Adjust the interface theme</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      "w-11 h-6 rounded-full interactive focus-ring relative transition-colors",
                      darkMode ? "bg-accent" : "bg-bg-hover"
                    )}
                  >
                    <span className={cn(
                      "absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform",
                      darkMode ? "translate-x-5" : "translate-x-0"
                    )} />
                  </button>
                </div>
              </div>
              
              <div className="bg-bg-raised border border-border-default rounded-lg p-4">
                <h3 className="text-sm font-medium text-text-primary mb-4">Data</h3>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-3 py-2 bg-bg-base border border-border-default rounded-md text-xs font-medium text-text-secondary hover:text-text-primary hover:border-border-strong interactive focus-ring"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export Data to JSON
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm fade-in p-4">
          <div className="bg-bg-overlay border border-border-default rounded-lg w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-border-default sticky top-0 bg-bg-overlay">
              <h2 className="font-medium text-text-primary">
                {editingSub ? 'Edit Subscription' : 'Add Subscription'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 hover:bg-bg-hover rounded interactive focus-ring"
              >
                <X className="w-4 h-4 text-text-secondary" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-text-secondary mb-1.5">
                    Subscription Name <span className="text-error">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="e.g., Salesforce CRM"
                    className={cn(
                      "w-full h-8 px-3 bg-bg-base border rounded-md text-xs text-text-primary focus:outline-none focus:ring-2 interactive",
                      formErrors.name ? "border-error focus:ring-error/15" : "border-border-default focus:border-accent focus:ring-accent/15"
                    )}
                  />
                  {formErrors.name && <p className="text-xs text-error mt-1">{formErrors.name}</p>}
                </div>
                
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-medium text-text-secondary mb-1.5">
                    Vendor <span className="text-error">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.vendor}
                    onChange={(e) => setFormData({...formData, vendor: e.target.value})}
                    placeholder="e.g., Salesforce"
                    className={cn(
                      "w-full h-8 px-3 bg-bg-base border rounded-md text-xs text-text-primary focus:outline-none focus:ring-2 interactive",
                      formErrors.vendor ? "border-error focus:ring-error/15" : "border-border-default focus:border-accent focus:ring-accent/15"
                    )}
                  />
                  {formErrors.vendor && <p className="text-xs text-error mt-1">{formErrors.vendor}</p>}
                </div>
                
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-medium text-text-secondary mb-1.5">
                    Department <span className="text-error">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.department}
                    onChange={(e) => setFormData({...formData, department: e.target.value})}
                    placeholder="e.g., Sales"
                    className={cn(
                      "w-full h-8 px-3 bg-bg-base border rounded-md text-xs text-text-primary focus:outline-none focus:ring-2 interactive",
                      formErrors.department ? "border-error focus:ring-error/15" : "border-border-default focus:border-accent focus:ring-accent/15"
                    )}
                  />
                  {formErrors.department && <p className="text-xs text-error mt-1">{formErrors.department}</p>}
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1.5">
                    Total Seats <span className="text-error">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.totalSeats}
                    onChange={(e) => setFormData({...formData, totalSeats: e.target.value})}
                    placeholder="e.g., 100"
                    className={cn(
                      "w-full h-8 px-3 bg-bg-base border rounded-md text-xs text-text-primary focus:outline-none focus:ring-2 interactive",
                      formErrors.totalSeats ? "border-error focus:ring-error/15" : "border-border-default focus:border-accent focus:ring-accent/15"
                    )}
                  />
                  {formErrors.totalSeats && <p className="text-xs text-error mt-1">{formErrors.totalSeats}</p>}
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1.5">Utilized Seats</label>
                  <input
                    type="number"
                    value={formData.utilizedSeats}
                    onChange={(e) => setFormData({...formData, utilizedSeats: e.target.value})}
                    placeholder="e.g., 85"
                    className="w-full h-8 px-3 bg-bg-base border border-border-default rounded-md text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 interactive"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1.5">
                    Annual Cost ($) <span className="text-error">*</span>
                  </label>
                  <input
                    type="number"
                    value={formData.annualCost}
                    onChange={(e) => setFormData({...formData, annualCost: e.target.value})}
                    placeholder="e.g., 24000"
                    className={cn(
                      "w-full h-8 px-3 bg-bg-base border rounded-md text-xs text-text-primary focus:outline-none focus:ring-2 interactive",
                      formErrors.annualCost ? "border-error focus:ring-error/15" : "border-border-default focus:border-accent focus:ring-accent/15"
                    )}
                  />
                  {formErrors.annualCost && <p className="text-xs text-error mt-1">{formErrors.annualCost}</p>}
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-text-secondary mb-1.5">
                    Renewal Date <span className="text-error">*</span>
                  </label>
                  <input
                    type="date"
                    value={formData.renewalDate}
                    onChange={(e) => setFormData({...formData, renewalDate: e.target.value})}
                    className={cn(
                      "w-full h-8 px-3 bg-bg-base border rounded-md text-xs text-text-primary focus:outline-none focus:ring-2 interactive",
                      formErrors.renewalDate ? "border-error focus:ring-error/15" : "border-border-default focus:border-accent focus:ring-accent/15"
                    )}
                  />
                  {formErrors.renewalDate && <p className="text-xs text-error mt-1">{formErrors.renewalDate}</p>}
                </div>
                
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-text-secondary mb-1.5">Category</label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    placeholder="e.g., Productivity"
                    className="w-full h-8 px-3 bg-bg-base border border-border-default rounded-md text-xs text-text-primary focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/15 interactive"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-end gap-2 pt-4 border-t border-border-default">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-text-secondary hover:text-text-primary interactive focus-ring rounded-md"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-accent text-black text-xs font-medium rounded-full hover:bg-accent-hover interactive focus-ring active:scale-95"
                >
                  {editingSub ? 'Save Changes' : 'Add Subscription'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Import Modal */}
      <ImportModal 
        isOpen={isImportOpen} 
        onClose={() => setIsImportOpen(false)}
        onImport={handleImport}
      />
      
      {/* Toast */}
      {toast && (
        <div className={cn(
          "fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg border interactive fade-in",
          toast.type === 'success' ? "bg-bg-raised border-success/30 text-success" : "bg-bg-raised border-error/30 text-error"
        )}>
          {toast.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span className="text-xs font-medium">{toast.message}</span>
          <button onClick={() => setToast(null)} className="ml-2 hover:opacity-70">
            <X className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  )
}