import { motion } from 'framer-motion'
import { Eye, FileText, Clock, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Badge } from '../ui/badge'
import { Button } from '../ui/button'
import { Separator } from '../ui/separator'
import { Progress } from '../ui/progress'
import { useAssessment } from '../../hooks/useAssessments'
import { QUESTION_TYPE_LABELS } from '../../utils/constants'
import { InlineSpinner } from '../common/LoadingSpinner'

function AssessmentPreview({ jobId }) {
  const { assessment, loading } = useAssessment(jobId)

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
    return (
      <div className="flex items-center justify-center py-12">
        <InlineSpinner size="md" />
        <span className="ml-3 text-gray-600">Loading preview...</span>
      </div>
    )
  }

  if (!assessment || !assessment.sections || assessment.sections.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        className="text-center py-16"
      >
        <FileText className="h-16 w-16 text-gray-300 mx-auto mb-6" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Assessment Content</h3>
        <p className="text-gray-600 mb-6">
          Create sections and questions in the builder to see a preview here.
        </p>
      </motion.div>
    )
  }

  const totalQuestions = assessment.sections.reduce((total, section) => 
    total + (section.questions?.length || 0), 0
  )
  
  const requiredQuestions = assessment.sections.reduce((total, section) => 
    total + (section.questions?.filter(q => q.required)?.length || 0), 0
  )

  const estimatedTime = Math.ceil(totalQuestions * 2) // 2 minutes per question estimate

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Assessment Overview */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5 text-blue-600" />
                  Assessment Preview
                </CardTitle>
                <p className="text-gray-600 mt-2">
                  This is how candidates will see your assessment
                </p>
              </div>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                Live Preview
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {assessment.title || 'Untitled Assessment'}
              </h2>
              {assessment.description && (
                <p className="text-gray-700 mb-4">{assessment.description}</p>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-600">
                    {totalQuestions} Questions
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-600">
                    ~{estimatedTime} minutes
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-blue-600" />
                  <span className="text-sm text-gray-600">
                    {requiredQuestions} Required
                  </span>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border">
                <h3 className="font-medium text-gray-900 mb-2">Instructions</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Please answer all required questions marked with *</li>
                  <li>• Take your time to provide thoughtful responses</li>
                  <li>• You can save your progress and return later</li>
                  <li>• Review your answers before final submission</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Assessment Sections */}
      <div className="space-y-6">
        {assessment.sections.map((section, sectionIndex) => (
          <motion.div key={section.id} variants={itemVariants}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>
                    Section {sectionIndex + 1}: {section.title || `Section ${sectionIndex + 1}`}
                  </span>
                  <Badge variant="outline">
                    {section.questions?.length || 0} questions
                  </Badge>
                </CardTitle>
                {section.description && (
                  <p className="text-gray-600">{section.description}</p>
                )}
              </CardHeader>
              
              <CardContent>
                {section.questions && section.questions.length > 0 ? (
                  <div className="space-y-6">
                    {section.questions.map((question, questionIndex) => (
                      <motion.div
                        key={question.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: questionIndex * 0.05, duration: 0.15 }}
                        className="border-l-4 border-blue-200 pl-6 py-4"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-medium text-gray-900">
                            {questionIndex + 1}. {question.title}
                            {question.required && (
                              <span className="text-red-500 ml-1">*</span>
                            )}
                          </h4>
                          <Badge variant="secondary" className="text-xs">
                            {QUESTION_TYPE_LABELS[question.type]}
                          </Badge>
                        </div>
                        
                        {question.description && (
                          <p className="text-sm text-gray-600 mb-3">
                            {question.description}
                          </p>
                        )}

                        {/* Question Preview based on type */}
                        <div className="bg-gray-50 rounded-lg p-4">
                          <QuestionPreview question={question} />
                        </div>

                        {/* Validation info */}
                        {question.validation && (
                          <div className="mt-2 text-xs text-gray-500">
                            <ValidationInfo validation={question.validation} type={question.type} />
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>No questions in this section</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Progress Indicator */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Assessment Progress</h3>
              <span className="text-sm text-gray-600">0 of {totalQuestions} completed</span>
            </div>
            <Progress value={0} className="mb-4" />
            <div className="flex justify-between">
              <Button variant="outline" disabled>
                Previous
              </Button>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Start Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}

function QuestionPreview({ question }) {
  switch (question.type) {
    case 'single_choice':
      return (
        <div className="space-y-2">
          {question.options?.map((option, index) => (
            <label key={option.id} className="flex items-center space-x-2 cursor-pointer">
              <input type="radio" name={question.id} value={option.value} disabled className="text-blue-600" />
              <span className="text-gray-700">{option.label}</span>
            </label>
          )) || <p className="text-gray-500 italic">No options configured</p>}
        </div>
      )
    
    case 'multi_choice':
      return (
        <div className="space-y-2">
          {question.options?.map((option, index) => (
            <label key={option.id} className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" value={option.value} disabled className="text-blue-600" />
              <span className="text-gray-700">{option.label}</span>
            </label>
          )) || <p className="text-gray-500 italic">No options configured</p>}
        </div>
      )
    
    case 'short_text':
      return (
        <input
          type="text"
          placeholder="Your answer here..."
          disabled
          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white"
        />
      )
    
    case 'long_text':
      return (
        <textarea
          placeholder="Your detailed response here..."
          rows={4}
          disabled
          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white resize-none"
        />
      )
    
    case 'numeric':
      return (
        <input
          type="number"
          placeholder="Enter a number..."
          disabled
          className="w-full px-3 py-2 border border-gray-300 rounded-md bg-white"
        />
      )
    
    case 'file_upload':
      return (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
          <p className="text-gray-500">Click to upload or drag and drop</p>
          <p className="text-xs text-gray-400 mt-1">Supported formats: PDF, DOC, DOCX (Max 10MB)</p>
        </div>
      )
    
    default:
      return (
        <p className="text-gray-500 italic">Unknown question type</p>
      )
  }
}

function ValidationInfo({ validation, type }) {
  const info = []
  
  if (validation.minLength) info.push(`Min: ${validation.minLength} characters`)
  if (validation.maxLength) info.push(`Max: ${validation.maxLength} characters`)
  if (validation.min !== undefined) info.push(`Min value: ${validation.min}`)
  if (validation.max !== undefined) info.push(`Max value: ${validation.max}`)
  
  return info.length > 0 ? <p>Validation: {info.join(', ')}</p> : null
}

export default AssessmentPreview