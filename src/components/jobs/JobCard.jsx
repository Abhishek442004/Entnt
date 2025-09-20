import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  MapPin, 
  Calendar, 
  Users, 
  MoreVertical, 
  Edit, 
  Archive, 
  Unarchive,
  Trash2,
  ExternalLink
} from 'lucide-react'
import { Card, CardContent } from '../ui/card'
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
import { useJobs } from '../../hooks/useJobs'
import { formatRelativeTime } from '../../lib/utils'
import { JOB_STATUSES } from '../../utils/constants'
import { cn } from '../../lib/utils'

function JobCard({ job, isDragOverlay = false }) {
  const { openJobModal, openConfirmModal } = useStore()
  const { archiveJob, unarchiveJob } = useJobs()

  const isActive = job.status === JOB_STATUSES.ACTIVE
  
  const handleEdit = () => {
    openJobModal('edit', job.id)
  }

  const handleArchive = () => {
    if (isActive) {
      openConfirmModal(
        'Archive Job',
        'Are you sure you want to archive this job? It will no longer be visible to candidates.',
        () => archiveJob(job.id)
      )
    } else {
      unarchiveJob(job.id)
    }
  }

  const handleDelete = () => {
    openConfirmModal(
      'Delete Job',
      'Are you sure you want to delete this job? This action cannot be undone.',
      () => {
        // deleteJob(job.id)
      }
    )
  }

  return (
    <motion.div
      whileHover={!isDragOverlay ? { scale: 1.01 } : {}}
      transition={{ duration: 0.1 }}
    >
      <Card className={cn(
        'hover:shadow-md transition-all duration-150 cursor-pointer',
        isDragOverlay && 'shadow-2xl rotate-2 scale-105',
        !isActive && 'opacity-75 bg-gray-50'
      )}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              {/* Job Title and Status */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <Link to={`/jobs/${job.id}`}>
                    <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-150 truncate">
                      {job.title}
                    </h3>
                  </Link>
                  
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    {job.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{formatRelativeTime(job.createdAt)}</span>
                    </div>

                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{job.candidateCount || 0} applicants</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <Badge variant={isActive ? 'default' : 'secondary'}>
                    {isActive ? 'Active' : 'Archived'}
                  </Badge>
                  
                  {!isDragOverlay && (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm" className="p-1">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuItem onClick={handleEdit}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit Job
                        </DropdownMenuItem>
                        
                        <Link to={`/jobs/${job.id}`}>
                          <DropdownMenuItem>
                            <ExternalLink className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                        </Link>
                        
                        <DropdownMenuSeparator />
                        
                        <DropdownMenuItem onClick={handleArchive}>
                          {isActive ? (
                            <>
                              <Archive className="h-4 w-4 mr-2" />
                              Archive Job
                            </>
                          ) : (
                            <>
                              <Unarchive className="h-4 w-4 mr-2" />
                              Unarchive Job
                            </>
                          )}
                        </DropdownMenuItem>
                        
                        <DropdownMenuSeparator />
                        
                        <DropdownMenuItem 
                          onClick={handleDelete}
                          className="text-red-600 focus:text-red-600"
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Job
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              </div>

              {/* Job Description */}
              {job.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {job.description}
                </p>
              )}

              {/* Job Tags */}
              {job.tags && job.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags.slice(0, 4).map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                  {job.tags.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{job.tags.length - 4} more
                    </Badge>
                  )}
                </div>
              )}

              {/* Job Salary */}
              {job.salary && (
                <div className="text-sm font-medium text-green-600">
                  {job.salary}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default JobCard