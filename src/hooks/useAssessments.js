import { useStore } from '../store'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { assessmentsApi } from '../services/api'
import { toast } from 'sonner'
import { SUCCESS_MESSAGES, ERROR_MESSAGES } from '../utils/constants'

export function useAssessment(jobId) {
  const {
    assessments,
    fetchAssessment,
    saveAssessment,
    updateAssessmentField,
    addSection,
    updateSection,
    deleteSection,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    reorderQuestions,
    addQuestionOption,
    updateQuestionOption,
    deleteQuestionOption,
    setBuilderState,
    togglePreviewMode,
    updateFormResponse,
    submitAssessmentResponse,
    clearResponses,
    getQuestionById,
    clearAssessmentsError
  } = useStore()

  const queryClient = useQueryClient()

  // Query for assessment data
  const {
    data: assessment,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['assessment', jobId],
    queryFn: () => fetchAssessment(jobId),
    enabled: !!jobId,
    staleTime: 2 * 60 * 1000
  })

  // Save assessment mutation
  const saveAssessmentMutation = useMutation({
    mutationFn: (assessmentData) => saveAssessment(jobId, assessmentData),
    onSuccess: () => {
      toast.success(SUCCESS_MESSAGES.ASSESSMENT_SAVED)
      queryClient.invalidateQueries(['assessment', jobId])
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  // Submit assessment response mutation
  const submitResponseMutation = useMutation({
    mutationFn: ({ candidateId, responses }) => 
      submitAssessmentResponse(jobId, candidateId, responses),
    onSuccess: () => {
      toast.success(SUCCESS_MESSAGES.ASSESSMENT_SUBMITTED)
      clearResponses()
    },
    onError: (error) => {
      toast.error(error.message || ERROR_MESSAGES.GENERIC_ERROR)
    }
  })

  // Auto-save functionality
  const autoSave = useMutation({
    mutationFn: (assessmentData) => saveAssessment(jobId, assessmentData),
    onError: (error) => {
      console.warn('Auto-save failed:', error.message)
    }
  })

  return {
    // Data
    assessment: assessments.current || assessment,
    responses: assessments.responses,
    previewMode: assessments.previewMode,
    builderState: assessments.builderState,
    loading: isLoading,
    error: error?.message || assessments.error,

    // Actions
    refetch,
    updateField: updateAssessmentField,
    saveAssessment: saveAssessmentMutation.mutateAsync,
    autoSave: autoSave.mutateAsync,
    clearError: clearAssessmentsError,

    // Section actions
    addSection,
    updateSection,
    deleteSection,

    // Question actions
    addQuestion,
    updateQuestion,
    deleteQuestion,
    reorderQuestions,
    getQuestionById,

    // Option actions
    addQuestionOption,
    updateQuestionOption,
    deleteQuestionOption,

    // Builder state
    setBuilderState,
    togglePreviewMode,

    // Form response actions
    updateFormResponse,
    submitResponse: submitResponseMutation.mutateAsync,
    clearResponses,

    // Mutation states
    isSaving: saveAssessmentMutation.isPending,
    isAutoSaving: autoSave.isPending,
    isSubmitting: submitResponseMutation.isPending
  }
}

export function useAssessmentBuilder(jobId) {
  const assessment = useAssessment(jobId)
  const { assessments } = useStore()

  const selectedSection = assessments.current?.sections?.find(
    section => section.id === assessments.builderState.selectedSection
  )

  const selectedQuestion = selectedSection?.questions?.find(
    question => question.id === assessments.builderState.selectedQuestion
  )

  return {
    ...assessment,
    selectedSection,
    selectedQuestion
  }
}

export function useAssessmentForm(jobId) {
  const {
    assessments,
    updateFormResponse,
    submitAssessmentResponse,
    clearResponses
  } = useStore()

  const {
    data: assessment,
    isLoading
  } = useQuery({
    queryKey: ['assessment', jobId],
    queryFn: () => assessmentsApi.getByJobId(jobId),
    enabled: !!jobId
  })

  const getQuestionValue = (questionId) => {
    return assessments.responses[questionId] || ''
  }

  const setQuestionValue = (questionId, value) => {
    updateFormResponse(questionId, value)
  }

  const calculateProgress = () => {
    if (!assessment?.sections) return 0

    let totalQuestions = 0
    let answeredQuestions = 0

    assessment.sections.forEach(section => {
      section.questions?.forEach(question => {
        totalQuestions++
        const response = assessments.responses[question.id]
        if (response && response !== '' && (Array.isArray(response) ? response.length > 0 : true)) {
          answeredQuestions++
        }
      })
    })

    return totalQuestions > 0 ? Math.round((answeredQuestions / totalQuestions) * 100) : 0
  }

  const validateForm = () => {
    const errors = {}
    
    if (!assessment?.sections) return errors

    assessment.sections.forEach(section => {
      section.questions?.forEach(question => {
        if (question.required) {
          const response = assessments.responses[question.id]
          if (!response || response === '' || (Array.isArray(response) && response.length === 0)) {
            errors[question.id] = 'This field is required'
          }
        }
      })
    })

    return errors
  }

  const isFormValid = () => {
    const errors = validateForm()
    return Object.keys(errors).length === 0
  }

  const submitForm = async (candidateId) => {
    if (!isFormValid()) {
      throw new Error('Please fill in all required fields')
    }

    return submitAssessmentResponse(jobId, candidateId, assessments.responses)
  }

  return {
    assessment,
    loading: isLoading,
    responses: assessments.responses,
    getQuestionValue,
    setQuestionValue,
    calculateProgress,
    validateForm,
    isFormValid,
    submitForm,
    clearResponses
  }
}

// Hook for conditional logic in assessments
export function useConditionalLogic(assessment, responses) {
  const shouldShowQuestion = (question) => {
    if (!question.conditionalLogic?.dependsOn) return true

    const dependentQuestionId = findQuestionIdByTitle(assessment, question.conditionalLogic.dependsOn)
    if (!dependentQuestionId) return true

    const dependentValue = responses[dependentQuestionId]
    if (!dependentValue) return false

    const { condition, value } = question.conditionalLogic

    switch (condition) {
      case 'equals':
        return dependentValue === value
      case 'not_equals':
        return dependentValue !== value
      case 'contains':
        return Array.isArray(dependentValue) ? dependentValue.includes(value) : dependentValue.includes(value)
      case 'not_contains':
        return Array.isArray(dependentValue) ? !dependentValue.includes(value) : !dependentValue.includes(value)
      default:
        return true
    }
  }

  const findQuestionIdByTitle = (assessment, title) => {
    if (!assessment?.sections) return null

    for (const section of assessment.sections) {
      const question = section.questions?.find(q => q.title === title)
      if (question) return question.id
    }
    return null
  }

  return { shouldShowQuestion }
}






















