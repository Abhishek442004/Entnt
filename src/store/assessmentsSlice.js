import { assessmentsApi } from '../services/api'
import { generateId } from '../lib/utils'
import { QUESTION_TYPES } from '../utils/constants'

export const createAssessmentsSlice = (set, get) => ({
  assessments: {
    current: null,
    loading: false,
    error: null,
    responses: {},
    previewMode: false,
    builderState: {
      selectedSection: null,
      selectedQuestion: null,
      draggedQuestion: null
    }
  },

  // Actions
  fetchAssessment: async (jobId) => {
    set(state => ({
      assessments: { ...state.assessments, loading: true, error: null }
    }))

    try {
      const assessment = await assessmentsApi.getByJobId(jobId)
      
      set(state => ({
        assessments: {
          ...state.assessments,
          current: assessment,
          loading: false
        }
      }))

      return assessment
    } catch (error) {
      set(state => ({
        assessments: {
          ...state.assessments,
          error: error.message,
          loading: false
        }
      }))
      throw error
    }
  },

  saveAssessment: async (jobId, assessmentData) => {
    try {
      const savedAssessment = await assessmentsApi.save(jobId, assessmentData)
      
      set(state => ({
        assessments: {
          ...state.assessments,
          current: savedAssessment
        }
      }))

      return savedAssessment
    } catch (error) {
      set(state => ({
        assessments: { ...state.assessments, error: error.message }
      }))
      throw error
    }
  },

  updateAssessmentField: (field, value) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          [field]: value
        }
      }
    }))
  },

  addSection: () => {
    const newSection = {
      id: generateId(),
      title: 'New Section',
      description: '',
      questions: []
    }

    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          sections: [...(state.assessments.current?.sections || []), newSection]
        },
        builderState: {
          ...state.assessments.builderState,
          selectedSection: newSection.id
        }
      }
    }))
  },

  updateSection: (sectionId, updates) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          sections: state.assessments.current?.sections?.map(section =>
            section.id === sectionId ? { ...section, ...updates } : section
          ) || []
        }
      }
    }))
  },

  deleteSection: (sectionId) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          sections: state.assessments.current?.sections?.filter(
            section => section.id !== sectionId
          ) || []
        },
        builderState: {
          ...state.assessments.builderState,
          selectedSection: state.assessments.builderState.selectedSection === sectionId ? null : state.assessments.builderState.selectedSection
        }
      }
    }))
  },

  addQuestion: (sectionId, questionType = QUESTION_TYPES.SHORT_TEXT) => {
    const newQuestion = {
      id: generateId(),
      type: questionType,
      title: 'New Question',
      description: '',
      required: false,
      order: 0,
      options: questionType === QUESTION_TYPES.SINGLE_CHOICE || questionType === QUESTION_TYPES.MULTI_CHOICE ? [
        { id: generateId(), label: 'Option 1', value: 'option1' },
        { id: generateId(), label: 'Option 2', value: 'option2' }
      ] : undefined,
      validation: {},
      conditionalLogic: {}
    }

    set(state => {
      const sections = state.assessments.current?.sections || []
      const sectionIndex = sections.findIndex(s => s.id === sectionId)
      
      if (sectionIndex === -1) return state

      const updatedSections = [...sections]
      const section = updatedSections[sectionIndex]
      const questionsCount = section.questions?.length || 0
      
      updatedSections[sectionIndex] = {
        ...section,
        questions: [
          ...(section.questions || []),
          { ...newQuestion, order: questionsCount }
        ]
      }

      return {
        assessments: {
          ...state.assessments,
          current: {
            ...state.assessments.current,
            sections: updatedSections
          },
          builderState: {
            ...state.assessments.builderState,
            selectedQuestion: newQuestion.id
          }
        }
      }
    })
  },

  updateQuestion: (sectionId, questionId, updates) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          sections: state.assessments.current?.sections?.map(section =>
            section.id === sectionId
              ? {
                  ...section,
                  questions: section.questions?.map(question =>
                    question.id === questionId ? { ...question, ...updates } : question
                  ) || []
                }
              : section
          ) || []
        }
      }
    }))
  },

  deleteQuestion: (sectionId, questionId) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          sections: state.assessments.current?.sections?.map(section =>
            section.id === sectionId
              ? {
                  ...section,
                  questions: section.questions?.filter(q => q.id !== questionId) || []
                }
              : section
          ) || []
        },
        builderState: {
          ...state.assessments.builderState,
          selectedQuestion: state.assessments.builderState.selectedQuestion === questionId ? null : state.assessments.builderState.selectedQuestion
        }
      }
    }))
  },

  reorderQuestions: (sectionId, activeId, overId) => {
    set(state => {
      const sections = [...(state.assessments.current?.sections || [])]
      const sectionIndex = sections.findIndex(s => s.id === sectionId)
      
      if (sectionIndex === -1) return state

      const section = sections[sectionIndex]
      const questions = [...(section.questions || [])]
      
      const activeIndex = questions.findIndex(q => q.id === activeId)
      const overIndex = questions.findIndex(q => q.id === overId)
      
      if (activeIndex === -1 || overIndex === -1) return state

      // Move question
      const [removed] = questions.splice(activeIndex, 1)
      questions.splice(overIndex, 0, removed)
      
      // Update order values
      const reorderedQuestions = questions.map((q, index) => ({
        ...q,
        order: index
      }))

      sections[sectionIndex] = {
        ...section,
        questions: reorderedQuestions
      }

      return {
        assessments: {
          ...state.assessments,
          current: {
            ...state.assessments.current,
            sections
          }
        }
      }
    })
  },

  addQuestionOption: (sectionId, questionId) => {
    const newOption = {
      id: generateId(),
      label: 'New Option',
      value: `option${Date.now()}`
    }

    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          sections: state.assessments.current?.sections?.map(section =>
            section.id === sectionId
              ? {
                  ...section,
                  questions: section.questions?.map(question =>
                    question.id === questionId
                      ? {
                          ...question,
                          options: [...(question.options || []), newOption]
                        }
                      : question
                  ) || []
                }
              : section
          ) || []
        }
      }
    }))
  },

  updateQuestionOption: (sectionId, questionId, optionId, updates) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          sections: state.assessments.current?.sections?.map(section =>
            section.id === sectionId
              ? {
                  ...section,
                  questions: section.questions?.map(question =>
                    question.id === questionId
                      ? {
                          ...question,
                          options: question.options?.map(option =>
                            option.id === optionId ? { ...option, ...updates } : option
                          ) || []
                        }
                      : question
                  ) || []
                }
              : section
          ) || []
        }
      }
    }))
  },

  deleteQuestionOption: (sectionId, questionId, optionId) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        current: {
          ...state.assessments.current,
          sections: state.assessments.current?.sections?.map(section =>
            section.id === sectionId
              ? {
                  ...section,
                  questions: section.questions?.map(question =>
                    question.id === questionId
                      ? {
                          ...question,
                          options: question.options?.filter(option => option.id !== optionId) || []
                        }
                      : question
                  ) || []
                }
              : section
          ) || []
        }
      }
    }))
  },

  setBuilderState: (updates) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        builderState: {
          ...state.assessments.builderState,
          ...updates
        }
      }
    }))
  },

  togglePreviewMode: () => {
    set(state => ({
      assessments: {
        ...state.assessments,
        previewMode: !state.assessments.previewMode
      }
    }))
  },

  updateFormResponse: (questionId, value) => {
    set(state => ({
      assessments: {
        ...state.assessments,
        responses: {
          ...state.assessments.responses,
          [questionId]: value
        }
      }
    }))
  },

  submitAssessmentResponse: async (jobId, candidateId, responses) => {
    try {
      const responseData = {
        candidateId,
        responses,
        completedAt: new Date()
      }

      const result = await assessmentsApi.submit(jobId, responseData)
      
      // Clear responses after successful submit
      set(state => ({
        assessments: {
          ...state.assessments,
          responses: {}
        }
      }))

      return result
    } catch (error) {
      set(state => ({
        assessments: { ...state.assessments, error: error.message }
      }))
      throw error
    }
  },

  clearResponses: () => {
    set(state => ({
      assessments: {
        ...state.assessments,
        responses: {}
      }
    }))
  },

  getQuestionById: (questionId) => {
    const { current } = get().assessments
    if (!current?.sections) return null

    for (const section of current.sections) {
      const question = section.questions?.find(q => q.id === questionId)
      if (question) return question
    }
    return null
  },

  clearAssessmentsError: () => {
    set(state => ({
      assessments: { ...state.assessments, error: null }
    }))
  }
})