import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Mail, 
  Phone, 
  Calendar, 
  MoreVertical, 
  Eye, 
  Edit, 
  Trash2,
  ExternalLink
} from 'lucide-react'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { useStore } from '../../store'
import { useCandidates } from '../../hooks/useCandidates'
import { formatRelativeTime, highlightSearchTerm } from '../../lib/utils'
import { STAGE_COLORS, STAGE_LABELS } from '../../utils/constants'
import { cn } from '../../lib/utils'

function CandidateCard({ candidate, searchTerm = '', isDragOverlay = false }) {
  const { openCandidateModal, openConfirmModal } = useStore()
  const { updateCandidate } = useCandidates()

  const handleEdit = () => {
    openCandidateModal('edit', candidate.id)
  }

  const handleDelete = () => {
    openConfirmModal(
      'Delete Candidate',
      'Are you sure you want to delete this candidate? This action cannot be undone.',
      () => {
        // deleteCandidate(candidate.id)
      }
    )
  }

  const handleStageChange = (newStage) => {
    updateCandidate({ id: candidate.id, updates: { stage: newStage } })
  }

  return (
    <motion.div
      whileHover={!isDragOverlay ? { scale: 1.005 } : {}}
      transition={{ duration: 0.1 }}
      className={cn(
        'bg-white hover:bg-gray-50 transition-all duration-150',
        isDragOverlay && 'shadow-2xl rotate-1 scale-105 bg-white border-2 border-blue-300'
      )}
    >
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-4 flex-1 min-w-0">
          {/* Avatar */}
          <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-blue-700 font-semibold text-lg">
              {candidate.name?.charAt(0)?.toUpperCase() || 'C'}
            </span>
          </div>

          {/* Candidate Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <Link to={`/candidates/${candidate.id}`}>
                  <h3 className="text-lg font-medium text-gray-900 hover:text-blue-600 transition-colors duration-150 truncate">
                    <span 
                      dangerouslySetInnerHTML={{ 
                        __html: highlightSearchTerm(candidate.name, searchTerm) 
                      }} 
                    />
                  </h3>
                </Link>
                
                <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Mail className="h-4 w-4" />
                    <span 
                      dangerouslySetInnerHTML={{ 
                        __html: highlightSearchTerm(candidate.email, searchTerm) 
                      }} 
                    />
                  </div>
                  
                  {candidate.phone && (
                    <div className="flex items-center space-x-1">
                      <Phone className="h-4 w-4" />
                      <span>{candidate.phone}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Applied {formatRelativeTime(candidate.appliedAt)}</span>
                  </div>
                </div>

                {/* Notes preview */}
                {candidate.notes && (
                  <p className="text-sm text-gray-600 mt-2 line-clamp-1">
                    {candidate.notes}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stage and Actions */}
        <div className="flex items-center space-x-3 flex-shrink-0">
          {/* Stage Badge */}
          <Badge className={STAGE_COLORS[candidate.stage]}>
            {STAGE_LABELS[candidate.stage]}
          </Badge>

          {/* Actions */}
          {!isDragOverlay && (
            <div className="flex items-center space-x-2">
              <Link to={`/candidates/${candidate.id}`}>
                <Button variant="ghost" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </Link>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <Link to={`/candidates/${candidate.id}`}>
                    <DropdownMenuItem>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Profile
                    </DropdownMenuItem>
                  </Link>
                  
                  <DropdownMenuItem onClick={handleEdit}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Candidate
                  </DropdownMenuItem>
                  
                  <DropdownMenuSeparator />
                  
                  {/* Stage Actions */}
                  <DropdownMenuItem onClick={() => handleStageChange('screen')}>
                    Move to Screening
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem onClick={() => handleStageChange('tech')}>
                    Move to Technical
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem onClick={() => handleStageChange('offer')}>
                    Move to Offer
                  </DropdownMenuItem>
                  
                  <DropdownMenuSeparator />
                  
                  <DropdownMenuItem 
                    onClick={handleDelete}
                    className="text-red-600 focus:text-red-600"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Candidate
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default CandidateCard