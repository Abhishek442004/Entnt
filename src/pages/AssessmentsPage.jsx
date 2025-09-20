import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Plus, Eye, Settings, Play } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import AssessmentBuilder from '../components/assessments/AssessmentBuilder'
import AssessmentPreview from '../components/assessments/AssessmentPreview'
import AssessmentForm from '../components/assessments/AssessmentForm'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { useJobs } from '../hooks/useJobs'
import { useAssessment } from '../hooks/useAssessments'

function AssessmentsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [activeTab, setActiveTab] = useState('builder')
  const [selectedJobId, setSelectedJobId] = useState(searchParams.get('jobId') || null)
  
  const { jobs, fetchJobs } = useJobs()
  const { assessment, loading, previewMode, togglePreviewMode } = useAssessment(selectedJobId)

  useEffect(() => {
    fetchJobs()
  }, [fetchJobs])

  useEffect(() => {
    const jobId = searchParams.get('jobId')
    if (jobId && jobId !== selectedJobId) {
      setSelectedJobId(jobId)
    }
  }, [searchParams, selectedJobId])

  const handleJobSelect = (jobId) => {
    setSelectedJobId(jobId)
    setSearchParams({ jobId })
    setActiveTab('builder')
  }

  const selectedJob = jobs?.find(job => job.id === selectedJobId)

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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Assessments</h1>
          <p className="text-gray-600 mt-2">Create and manage job-specific assessments</p>
        </div>
      </motion.div>

      {/* Job Selection */}
      {!selectedJobId && (
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader>
              <CardTitle>Select a Job</CardTitle>
              <CardDescription>
                Choose a job to create or edit its assessment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {jobs?.map(job => (
                  <motion.div
                    key={job.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.1 }}
                  >
                    <Card 
                      className="cursor-pointer hover:shadow-md transition-all duration-150 hover:border-blue-300"
                      onClick={() => handleJobSelect(job.id)}
                    >
                      <CardContent className="p-4">
                        <h3 className="font-medium text-gray-900 mb-2">{job.title}</h3>
                        <p className="text-sm text-gray-600 mb-3">{job.location}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            {job.status === 'active' ? 'Active' : 'Archived'}
                          </span>
                          <Button size="sm" variant="outline">
                            <Settings className="h-4 w-4 mr-2" />
                            Manage
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
              
              {jobs?.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">No jobs available</p>
                  <p className="text-sm text-gray-400 mt-2">
                    Create a job first to build assessments
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Assessment Management */}
      {selectedJobId && (
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Job Info Header */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {selectedJob?.title || 'Loading...'}
                  </h2>
                  <p className="text-gray-600">Assessment Builder</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => setSelectedJobId(null)}
                  >
                    Change Job
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Assessment Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="builder" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Builder
              </TabsTrigger>
              <TabsTrigger value="preview" className="flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Preview
              </TabsTrigger>
              <TabsTrigger value="test" className="flex items-center gap-2">
                <Play className="h-4 w-4" />
                Test Form
              </TabsTrigger>
            </TabsList>

            <TabsContent value="builder" className="space-y-6">
              {loading ? (
                <LoadingSpinner text="Loading assessment..." />
              ) : (
                <AssessmentBuilder jobId={selectedJobId} />
              )}
            </TabsContent>

            <TabsContent value="preview" className="space-y-6">
              {loading ? (
                <LoadingSpinner text="Loading preview..." />
              ) : (
                <AssessmentPreview jobId={selectedJobId} />
              )}
            </TabsContent>

            <TabsContent value="test" className="space-y-6">
              {loading ? (
                <LoadingSpinner text="Loading form..." />
              ) : (
                <AssessmentForm jobId={selectedJobId} isTestMode />
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      )}
    </motion.div>
  )
}

export default AssessmentsPage