import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Home, 
  Briefcase, 
  Users, 
  ClipboardList, 
  BarChart3,
  Settings,
  Plus
} from 'lucide-react'
import { Button } from '../ui/button'
import { useStore } from '../../store'
import { cn } from '../../lib/utils'

const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Jobs', href: '/jobs', icon: Briefcase },
  { name: 'Candidates', href: '/candidates', icon: Users },
  { name: 'Assessments', href: '/assessments', icon: ClipboardList },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
]

const quickActions = [
  { name: 'Create Job', action: 'createJob', icon: Plus },
  { name: 'Add Candidate', action: 'addCandidate', icon: Plus },
]

function Sidebar() {
  const location = useLocation()
  const { openJobModal, openCandidateModal } = useStore()

  const handleQuickAction = (action) => {
    switch (action) {
      case 'createJob':
        openJobModal('create')
        break
      case 'addCandidate':
        openCandidateModal('create')
        break
      default:
        break
    }
  }

  return (
    <div className="w-70 bg-white border-r border-gray-200 h-full flex flex-col">
      {/* Navigation */}
      <nav className="flex-1 px-4 py-6">
        <div className="space-y-2">
          {navigationItems.map((item, index) => {
            const Icon = item.icon
            const isActive = location.pathname.startsWith(item.href)
            
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05, duration: 0.15 }}
              >
                <NavLink
                  to={item.href}
                  className={({ isActive: active }) =>
                    cn(
                      'flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                      'hover:bg-gray-100 hover:text-gray-900',
                      active || isActive
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-gray-600'
                    )
                  }
                >
                  <Icon className={cn(
                    'mr-3 h-5 w-5',
                    isActive ? 'text-blue-700' : 'text-gray-400'
                  )} />
                  {item.name}
                </NavLink>
              </motion.div>
            )
          })}
        </div>
      </nav>

      {/* Quick Actions */}
      <div className="px-4 py-6 border-t border-gray-200">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Quick Actions
        </h3>
        <div className="space-y-2">
          {quickActions.map((action, index) => {
            const Icon = action.icon
            
            return (
              <motion.div
                key={action.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05, duration: 0.15 }}
              >
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickAction(action.action)}
                  className="w-full justify-start text-left hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all duration-150"
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {action.name}
                </Button>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.15 }}
        className="px-4 py-4 border-t border-gray-200 bg-gray-50"
      >
        <div className="text-center">
          <p className="text-xs text-gray-500">
            TalentFlow v1.0.0
          </p>
          <p className="text-xs text-gray-400 mt-1">
            © 2024 TalentFlow
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default Sidebar