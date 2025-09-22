import { motion as Motion } from 'framer-motion'
import { 
  Clock, 
  UserPlus, 
  ArrowRight, 
  MessageSquare, 
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'
import { Badge } from '../ui/badge'
import { SkeletonListItem } from '../common/LoadingSpinner'
import { formatRelativeTime } from '../../lib/utils'
import { STAGE_COLORS, STAGE_LABELS } from '../../utils/constants'
import { cn } from '../../lib/utils'

const timelineIcons = {
  applied: UserPlus,
  stage_changed: ArrowRight,
  note_added: MessageSquare,
  hired: CheckCircle,
  rejected: XCircle,
  default: Clock
}

const timelineColors = {
  applied: 'text-blue-600 bg-blue-100',
  stage_changed: 'text-purple-600 bg-purple-100', 
  note_added: 'text-green-600 bg-green-100',
  hired: 'text-emerald-600 bg-emerald-100',
  rejected: 'text-red-600 bg-red-100',
  default: 'text-gray-600 bg-gray-100'
}

function CandidateTimeline({ timeline = [], loading }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.15 }
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <SkeletonListItem key={`timeline-skeleton-${i}`} />
        ))}
      </div>
    )
  }

  if (timeline.length === 0) {
    return (
      <div className="text-center py-8">
        <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
        <p className="text-gray-500">No timeline events yet</p>
        <p className="text-sm text-gray-400 mt-2">
          Timeline events will appear here as the candidate progresses
        </p>
      </div>
    )
  }

  return (
    <Motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
        
        {timeline.map((event, index) => {
          const Icon = timelineIcons[event.action] || timelineIcons.default
          const iconColors = timelineColors[event.action] || timelineColors.default
          const isLast = index === timeline.length - 1
          
          return (
            <Motion.div
              key={event.id}
              variants={itemVariants}
              className={cn('relative flex items-start space-x-4 pb-6', isLast && 'pb-0')}
            >
              {/* Timeline Icon */}
              <div className={cn(
                'flex items-center justify-center w-12 h-12 rounded-full border-4 border-white shadow-sm z-10',
                iconColors
              )}>
                <Icon className="h-5 w-5" />
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      {getEventTitle(event)}
                    </p>
                    
                    {event.details && (
                      <p className="text-sm text-gray-600 mt-1">
                        {event.details}
                      </p>
                    )}
                    
                    {event.note && (
                      <div className="mt-2 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">{event.note}</p>
                      </div>
                    )}
                    
                    {/* Stage badges for stage changes */}
                    {event.action === 'stage_changed' && event.previousStage && event.stage && (
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge className={STAGE_COLORS[event.previousStage]}>
                          {STAGE_LABELS[event.previousStage]}
                        </Badge>
                        <ArrowRight className="h-3 w-3 text-gray-400" />
                        <Badge className={STAGE_COLORS[event.stage]}>
                          {STAGE_LABELS[event.stage]}
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  {/* Timestamp */}
                  <time className="text-sm text-gray-500 flex-shrink-0 ml-4">
                    {formatRelativeTime(event.createdAt)}
                  </time>
                </div>
              </div>
            </Motion.div>
          )
        })}
      </div>
    </Motion.div>
  )
}

function getEventTitle(event) {
  switch (event.action) {
    case 'applied':
      return 'Applied to position'
    case 'stage_changed':
      return `Moved to ${STAGE_LABELS[event.stage] || event.stage}`
    case 'note_added':
      return 'Note added'
    case 'hired':
      return 'Hired!'
    case 'rejected':
      return 'Application rejected'
    default:
      return event.action?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || 'Unknown event'
  }
}

export default CandidateTimeline