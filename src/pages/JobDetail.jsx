import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  Edit, 
  Users, 
  MapPin, 
  Calendar, 
  DollarSign,
  Archive,
  ArchiveRestore,
  ExternalLink
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Separator } from '../components/ui/separator'
import LoadingSpinner, { PageLoading } from '../components/common/LoadingSpinner'
import { useJob, useJobs } from '../hooks/useJobs'
import { useCandidates } from '../hooks/useCandidates'
import { useStore } from '../store'
import { formatDate } from '../lib/utils'
import { JOB_STATUSES, STAGE_COLORS, STAGE_LABELS } from '../utils/constants'

function JobDetail() {
  const { jobId } = useParams()
  const { job, loading, error } = useJob(jobId)
  const { archiveJob, unarchiveJob } = useJobs()
  const { candidates, fetchCandidates } = useCandidates()
  const { openJobModal, openConfirmModal } = useStore()

  useEffect(() => {
    if (jobId) {
      fetchCandidates()
    }
  }, [jobId, fetchCandidates])

  // Get candidates for this job
  const jobCandidates = candidates?.filter(candidate => candidate.jobId === jobId) || []
  
  // Group candidates by stage
  const candidatesByStage = jobCandidates.reduce((acc, candidate) => {
    acc[candidate.stage] = (acc[candidate.stage] || 0) + 1
    return acc
  }, {})

  const handleEdit = () => {
    openJobModal('edit', jobId)
  }

  const handleArchive = () => {
    const isActive = job?.status === JOB_STATUSES.ACTIVE
    
    if (isActive) {
      openConfirmModal(
        'Archive Job',
        'Are you sure you want to archive this job? It will no longer be visible to candidates.',
        () => archiveJob(jobId)
      )
    } else {
      unarchiveJob(jobId)
    }
  }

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.15 }
    }
  }

  if (loading) {
    return <PageLoading title="Loading job details..." />
  }

  if (error || !job) {
    return (
      <div className="text-center py-16">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Job not found</h3>
        <p className="text-gray-600 mb-6">The job you're looking for doesn't exist or has been removed.</p>
        <Link to="/jobs">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>
        </Link>
      </div>
    )
  }

  const isActive = job.status === JOB_STATUSES.ACTIVE

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <div className="flex items-center space-x-4 mb-6">
          <Link to="/jobs">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Jobs
            </Button>
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
                  <Badge variant={isActive ? 'default' : 'secondary'}>
                    {isActive ? 'Active' : 'Archived'}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-gray-600">
                  {job.location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                  )}
                  
                  {job.salary && (
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      <span>{job.salary}</span>
                    </div>
                  )}
                  
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Created {formatDate(job.createdAt)}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{jobCandidates.length} applicants</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags */}
            {job.tags && job.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {job.tags.map(tag => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to={`/assessments?jobId=${jobId}`}>
              <Button variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                Assessment
              </Button>
            </Link>
            
            <Button onClick={handleEdit} variant="outline">
              <Edit className="h-4 w-4 mr-2" />
              Edit Job
            </Button>
            
            <Button onClick={handleArchive} variant="outline">
              {isActive ? (
                <>
                  <Archive className="h-4 w-4 mr-2" />
                  Archive
                </>
              ) : (
                <>
                  <ArchiveRestore className="h-4 w-4 mr-2" />
                  Unarchive
                </>
              )}
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Job Details */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          {/* Description */}
          {job.description && (
            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none text-gray-700">
                  {job.description.split('\n').map((paragraph, index) => (
                    <p key={`description-${index}`} className="mb-3 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Requirements */}
          {job.requirements && (
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none text-gray-700">
                  {job.requirements.split('\n').map((requirement, index) => (
                    <p key={`requirements-${index}`} className="mb-3 last:mb-0">
                      {requirement}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Applicants */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Applicants</CardTitle>
                <CardDescription>Latest candidates who applied for this position</CardDescription>
              </div>
              <Link to={`/candidates?jobId=${jobId}`}>
                <Button variant="outline" size="sm">
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {jobCandidates.length > 0 ? (
                <div className="space-y-4">
                  {jobCandidates.slice(0, 5).map((candidate, index) => (
                    <motion.div
                      key={candidate.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.15 }}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-700 font-semibold text-sm">
                            {candidate.name?.charAt(0) || 'C'}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{candidate.name}</p>
                          <p className="text-sm text-gray-500">{candidate.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={STAGE_COLORS[candidate.stage]}>
                          {STAGE_LABELS[candidate.stage]}
                        </Badge>
                        <Link to={`/candidates/${candidate.id}`}>
                          <Button variant="ghost" size="sm">
                            View
                          </Button>
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No applicants yet</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Candidates will appear here when they apply for this position
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Sidebar */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Application Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Application Stats</CardTitle>
              <CardDescription>Candidate pipeline for this job</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Total Applications</span>
                <span className="text-2xl font-bold text-blue-600">{jobCandidates.length}</span>
              </div>

              <Separator />

              <div className="space-y-3">
                {Object.entries(STAGE_LABELS).map(([stage, label]) => {
                  const count = candidatesByStage[stage] || 0
                  const percentage = jobCandidates.length > 0 ? (count / jobCandidates.length) * 100 : 0

                  return (
                    <div key={stage} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{label}</span>
                        <span className="text-sm font-medium">{count}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${percentage}%` }}
                          transition={{ delay: 0.5, duration: 0.5 }}
                          className="bg-blue-600 h-2 rounded-full"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Job Details */}
          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Job ID</label>
                <p className="text-sm text-gray-900 font-mono">{job.id}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">URL Slug</label>
                <p className="text-sm text-gray-900 font-mono">{job.slug}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Status</label>
                <div className="mt-1">
                  <Badge variant={isActive ? 'default' : 'secondary'}>
                    {isActive ? 'Active' : 'Archived'}
                  </Badge>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Created</label>
                <p className="text-sm text-gray-900">{formatDate(job.createdAt)}</p>
              </div>
              
              {job.updatedAt && job.updatedAt !== job.createdAt && (
                <div>
                  <label className="text-sm font-medium text-gray-500">Last Updated</label>
                  <p className="text-sm text-gray-900">{formatDate(job.updatedAt)}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link to={`/candidates?jobId=${jobId}`}>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  View All Candidates
                </Button>
              </Link>
              
              <Link to={`/assessments?jobId=${jobId}`}>
                <Button variant="outline" className="w-full justify-start">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Manage Assessment
                </Button>
              </Link>
              
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={() => {
                  // Copy job URL to clipboard
                  navigator.clipboard.writeText(`${window.location.origin}/jobs/${job.id}`)
                }}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Copy Job URL
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default JobDetail