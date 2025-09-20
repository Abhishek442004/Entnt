import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { 
  Save, 
  Send, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react'
import { Button } from '../ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Progress } from '../ui/progress'
import { Badge } from '../ui/badge'
import { Alert, AlertDescription } from '../ui/alert'
import SingleChoice from './QuestionTypes/SingleChoice'
import MultiChoice from './QuestionTypes/MultiChoice'
import ShortText from './QuestionTypes/ShortText'
import LongText from './QuestionTypes/LongText'
import Numeric from './QuestionTypes/Numeric'
import FileUpload from './QuestionTypes/FileUpload'
import { useAssessmentForm, useConditionalLogic } from '../../hooks/useAssessments'
import { validateFormResponse } from '../../utils/validation'
import { QUESTION_TYPES } from '../../utils/constants'
import { InlineSpinner } from '../common/LoadingSpinner'
import { toast } from 'sonner'

const questionComponents = {
  [QUESTION_TYPES.SINGLE_CHOICE]: SingleChoice,
  [QUESTION_TYPES.MULTI_CHOICE]: MultiChoice,
  [QUESTION_TYPES.SHORT_TEXT]: ShortText,
  [QUESTION_TYPES.LONG_TEXT]: LongText,
  [QUESTION_TYPES.NUMERIC]: Numeric,
  [QUESTION_TYPES.FILE_UPLOAD]: FileUpload
}

function AssessmentForm({ jobId, isTestMode = false, candidateId = 'test-candidate' }) {
  const [currentSection, setCurrentSection] = useState(0)
  const [errors, setErrors] = useState({})
  const [showValidation, setShowValidation] = useState(false)
  
  const {
    assessment,
    loading,
    responses,
    getQuestionValue,
    setQuestionValue,
    calculateProgress,
    validateForm,
    isFormValid,
    submitForm,
    clearResponses
  } = useAssessmentForm(jobId)

  const { shouldShowQuestion } = useConditionalLogic(assessment, responses)

  useEffect(() => {
    if (isTestMode) {
      clearResponses()
    }
  }, [isTestMode, clearResponses])

  const handleQuestionChange = (questionId, value) => {
    setQuestionValue(questionId, value)
    
    // Clear errors for this question
    if (errors[questionId]) {
      setErrors(prev => {
        const newErrors = { ...prev }
        delete newErrors[questionId]
        return newErrors
      })
    }
  }

  const validateCurrentSection = () => {
    const currentSectionData = assessment?.sections?.[currentSection]
    if (!currentSectionData) return true

    const sectionErrors = {}
    let hasErrors = false

    currentSectionData.questions?.forEach(question => {
      if (!shouldShowQuestion(question)) return
      
      const value = getQuestionValue(question.id)
      const validationErrors = validateFormResponse(question, value)
      
      if (validationErrors.length > 0) {
        sectionErrors[question.id] = validationErrors[0]
        hasErrors = true
      }
    })

    setErrors(sectionErrors)
    setShowValidation(true)
    
    return !hasErrors
  }

  const handleNext = () => {
    if (validateCurrentSection()) {
      setCurrentSection(prev => Math.min(prev + 1, (assessment?.sections?.length || 1) - 1))
      setShowValidation(false)
    }
  }

  const handlePrevious = () => {
    setCurrentSection(prev => Math.max(prev - 1, 0))
    setShowValidation(false)
  }

  const handleSubmit = async () => {
    const formErrors = validateForm()
    setErrors(formErrors)
    setShowValidation(true)

    if (Object.keys(formErrors).length === 0) {
      try {
        await submitForm(candidateId)
        toast.success('Assessment submitted successfully!')
        
        if (isTestMode) {
          toast.info('Test mode: Response not actually saved')
        }
      } catch (error) {
        toast.error('Failed to submit assessment')
      }
    } else {
      toast.error('Please fix the validation errors before submitting')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <InlineSpinner size="md" />
        <span className="ml-3 text-gray-600">Loading assessment...</span>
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
        <AlertCircle className="h-16 w-16 text-gray-300 mx-auto mb-6" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No Assessment Available</h3>
        <p className="text-gray-600">
          This assessment is not yet configured or has no questions.
        </p>
      </motion.div>
    )
  }

  const currentSectionData = assessment.sections[currentSection]
  const progress = calculateProgress()
  const isLastSection = currentSection === assessment.sections.length - 1
  const canGoNext = currentSection < assessment.sections.length - 1
  const canGoPrevious = currentSection > 0

  // Filter questions based on conditional logic
  const visibleQuestions = currentSectionData?.questions?.filter(shouldShowQuestion) || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      {/* Test Mode Banner */}
      {isTestMode && (
        <Alert className="border-amber-200 bg-amber-50">
          <AlertCircle className="h-4 w-4 text-amber-600" />
          <AlertDescription className="text-amber-800">
            Test Mode: You are testing this assessment. Responses will not be saved.
          </AlertDescription>
        </Alert>
      )}

      {/* Assessment Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">{assessment.title}</CardTitle>
              {assessment.description && (
                <p className="text-gray-600 mt-2">{assessment.description}</p>
              )}
            </div>
            <Badge variant="outline" className="bg-blue-50 text-blue-700">
              Section {currentSection + 1} of {assessment.sections.length}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent>
          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Progress</span>
              <span className="text-sm font-medium text-gray-900">{progress}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Section Info */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <CheckCircle className="h-4 w-4" />
              <span>{visibleQuestions.length} questions</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>~{visibleQuestions.length * 2} minutes</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Current Section */}
      <Card>
        <CardHeader>
          <CardTitle>{currentSectionData.title}</CardTitle>
          {currentSectionData.description && (
            <p className="text-gray-600">{currentSectionData.description}</p>
          )}
        </CardHeader>
        
        <CardContent className="space-y-8">
          {visibleQuestions.length > 0 ? (
            visibleQuestions.map((question, index) => {
              const QuestionComponent = questionComponents[question.type]
              const questionError = errors[question.id]
              
              if (!QuestionComponent) {
                return (
                  <div key={question.id} className="text-center py-4">
                    <p className="text-gray-500">Unsupported question type: {question.type}</p>
                  </div>
                )
              }

              return (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.15 }}
                  className="space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <h3 className="text-lg font-medium text-gray-900">
                      {index + 1}. {question.title}
                      {question.required && (
                        <span className="text-red-500 ml-1">*</span>
                      )}
                    </h3>
                  </div>
                  
                  {question.description && (
                    <p className="text-gray-600">{question.description}</p>
                  )}

                  <QuestionComponent
                    question={question}
                    value={getQuestionValue(question.id)}
                    onChange={(value) => handleQuestionChange(question.id, value)}
                    error={showValidation ? questionError : null}
                  />

                  {index < visibleQuestions.length - 1 && (
                    <div className="border-b border-gray-200 pt-4" />
                  )}
                </motion.div>
              )
            })
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">No questions in this section</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={!canGoPrevious}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Section {currentSection + 1} of {assessment.sections.length}
              </p>
            </div>

            {canGoNext ? (
              <Button onClick={handleNext} className="bg-blue-600 hover:bg-blue-700">
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button 
                onClick={handleSubmit} 
                className="bg-green-600 hover:bg-green-700"
                disabled={!isFormValid()}
              >
                <Send className="h-4 w-4 mr-2" />
                Submit Assessment
              </Button>
            )}
          </div>

          {/* Validation Summary */}
          {showValidation && Object.keys(errors).length > 0 && (
            <Alert className="mt-4 border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                Please fix the validation errors above before continuing.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Auto-save indicator */}
      <div className="text-center">
        <p className="text-xs text-gray-500">
          <Save className="h-3 w-3 inline mr-1" />
          Your progress is automatically saved
        </p>
      </div>
    </motion.div>
  )
}

export default AssessmentForm