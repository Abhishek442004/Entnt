import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, 
  Edit, 
  Mail, 
  Phone, 
  Calendar, 
  FileText,
  MessageSquare,
  ExternalLink,
  Download
} from 'lucide-react'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Separator } from '../components/ui/separator'
import CandidateTimeline from '../components/candidates/CandidateTimeline'
import NotesSection from '../components/candidates/NotesSection'
import LoadingSpinner, { PageLoading } from '../components/common/LoadingSpinner'
import { useCandidate } from '../hooks/useCandidates'
import { useStore } from '../store'
import { formatDate } from '../lib/utils'
import { STAGE_COLORS, STAGE_LABELS } from '../../utils/constants'

function CandidateDetail() {
  const { id } = useParams()
  const { 
    candidate, 
    timeline, 
    notes, 
    loading, 
    timelineLoading, 
    notesLoading, 
    error 
  } = useCandidate(id)
  const { openCandidateModal } = useStore()

  const handleEdit = () => {
    openCandidateModal('edit', id)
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
    return <PageLoading title="Loading candidate details..." />
  }

  if (error || !candidate) {
    return (
      <div className="text-center py-16">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Candidate not found</h3>
        <p className="text-gray-600 mb-6">The candidate you're looking for doesn't exist or has been removed.</p>
        <Link to="/candidates">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Candidates
          </Button>
        </Link>
      </div>
    )
  }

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
          <Link to="/candidates">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Candidates
            </Button>
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div className="h-20 w-20 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-blue-700 font-semibold text-2xl">
                {candidate.name?.charAt(0)?.toUpperCase() || 'C'}
              </span>
            </div>

            {/* Candidate Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold text-gray-900">{candidate.name}</h1>
                <Badge className={STAGE_COLORS[candidate.stage]}>
                  {STAGE_LABELS[candidate.stage]}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  <span>{candidate.email}</span>
                </div>
                
                {candidate.phone && (
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    <span>{candidate.phone}</span>
                  </div>
                )}
                
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Applied {formatDate(candidate.appliedAt)}</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-wrap gap-3">
                <Button onClick={handleEdit} variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Candidate
                </Button>
                
                <Button variant="outline" size="sm">
                  <Mail className="h-4 w-4 mr-2" />
                  Send Email
                </Button>
                
                {candidate.resume && (
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Download Resume
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
          {/* Cover Letter */}
          {candidate.coverLetter && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Cover Letter
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none text-gray-700">
                  {candidate.coverLetter.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-3 last:mb-0">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Timeline */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Timeline
              </CardTitle>
              <CardDescription>
                Track the candidate's progress through the hiring pipeline
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CandidateTimeline 
                timeline={timeline} 
                loading={timelineLoading} 
              />
            </CardContent>
          </Card>

          {/* Notes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Notes
              </CardTitle>
              <CardDescription>
                Add notes and comments about this candidate
              </CardDescription>
            </CardHeader>
            <CardContent>
              <NotesSection 
                candidateId={id}
                notes={notes} 
                loading={notesLoading}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Sidebar */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Candidate Details */}
          <Card>
            <CardHeader>
              <CardTitle>Candidate Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-500">Candidate ID</label>
                <p className="text-sm text-gray-900 font-mono">{candidate.id}</p>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Current Stage</label>
                <div className="mt-1">
                  <Badge className={STAGE_COLORS[candidate.stage]}>
                    {STAGE_LABELS[candidate.stage]}
                  </Badge>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-gray-500">Applied Date</label>
                <p className="text-sm text-gray-900">{formatDate(candidate.appliedAt)}</p>
              </div>
              
              {candidate.phone && (
                <div>
                  <label className="text-sm font-medium text-gray-500">Phone</label>
                  <p className="text-sm text-gray-900">{candidate.phone}</p>
                </div>
              )}

              {candidate.resume && (
                <div>
                  <label className="text-sm font-medium text-gray-500">Resume</label>
                  <div className="mt-1">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Resume
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Stage Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Stage Actions</CardTitle>
              <CardDescription>Move candidate to different stages</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {Object.entries(STAGE_LABELS).map(([stage, label]) => {
                const isCurrentStage = stage === candidate.stage
                
                return (
                  <Button
                    key={stage}
                    variant={isCurrentStage ? "default" : "outline"}
                    className="w-full justify-start"
                    disabled={isCurrentStage}
                    onClick={() => {
                      // Move candidate to this stage
                      // This will be handled by the candidate hooks
                    }}
                  >
                    {isCurrentStage ? '✓ ' : ''}{label}
                  </Button>
                )
              })}
            </CardContent>
          </Card>

          {/* Related Job */}
          {candidate.jobId && (
            <Card>
              <CardHeader>
                <CardTitle>Applied Position</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-gray-900">Job ID: {candidate.jobId}</p>
                    <p className="text-sm text-gray-500">Click to view job details</p>
                  </div>
                  
                  <Link to={`/jobs/${candidate.jobId}`}>
                    <Button variant="outline" size="sm" className="w-full">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Job Details
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Notes</span>
                <span className="text-sm font-medium">{notes?.length || 0}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Timeline Events</span>
                <span className="text-sm font-medium">{timeline?.length || 0}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Days in Pipeline</span>
                <span className="text-sm font-medium">
                  {Math.ceil((new Date() - new Date(candidate.appliedAt)) / (1000 * 60 * 60 * 24))}
                </span>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default CandidateDetail