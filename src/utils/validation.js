import { z } from 'zod'
import { JOB_STATUSES, CANDIDATE_STAGES, QUESTION_TYPES } from './constants'

export const jobSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  slug: z.string().min(1, 'Slug is required').regex(/^[a-z0-9-]+$/, 'Slug must contain only lowercase letters, numbers, and hyphens'),
  description: z.string().optional(),
  requirements: z.string().optional(),
  location: z.string().optional(),
  salary: z.string().optional(),
  status: z.enum([JOB_STATUSES.ACTIVE, JOB_STATUSES.ARCHIVED]),
  tags: z.array(z.string()).default([]),
  order: z.number().default(0)
})

export const candidateSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100, 'Name must be less than 100 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  resume: z.string().optional(),
  coverLetter: z.string().optional(),
  stage: z.enum([
    CANDIDATE_STAGES.APPLIED,
    CANDIDATE_STAGES.SCREEN,
    CANDIDATE_STAGES.TECH,
    CANDIDATE_STAGES.OFFER,
    CANDIDATE_STAGES.HIRED,
    CANDIDATE_STAGES.REJECTED
  ]),
  jobId: z.string().min(1, 'Job ID is required'),
  appliedAt: z.date().default(() => new Date()),
  notes: z.string().optional()
})

export const questionSchema = z.object({
  id: z.string().min(1, 'Question ID is required'),
  type: z.enum([
    QUESTION_TYPES.SINGLE_CHOICE,
    QUESTION_TYPES.MULTI_CHOICE,
    QUESTION_TYPES.SHORT_TEXT,
    QUESTION_TYPES.LONG_TEXT,
    QUESTION_TYPES.NUMERIC,
    QUESTION_TYPES.FILE_UPLOAD
  ]),
  title: z.string().min(1, 'Question title is required'),
  description: z.string().optional(),
  required: z.boolean().default(false),
  order: z.number().default(0),
  options: z.array(z.object({
    id: z.string(),
    label: z.string(),
    value: z.string()
  })).optional(),
  validation: z.object({
    minLength: z.number().optional(),
    maxLength: z.number().optional(),
    min: z.number().optional(),
    max: z.number().optional(),
    pattern: z.string().optional()
  }).optional(),
  conditionalLogic: z.object({
    dependsOn: z.string().optional(),
    condition: z.enum(['equals', 'not_equals', 'contains', 'not_contains']).optional(),
    value: z.string().optional()
  }).optional()
})

export const assessmentSchema = z.object({
  id: z.string().min(1, 'Assessment ID is required'),
  jobId: z.string().min(1, 'Job ID is required'),
  title: z.string().min(1, 'Assessment title is required'),
  description: z.string().optional(),
  sections: z.array(z.object({
    id: z.string(),
    title: z.string(),
    description: z.string().optional(),
    questions: z.array(questionSchema)
  })).default([])
})

export const noteSchema = z.object({
  content: z.string().min(1, 'Note content is required'),
  mentions: z.array(z.string()).default([])
})

export function validateJob(data) {
  try {
    return { success: true, data: jobSchema.parse(data) }
  } catch (error) {
    return { success: false, errors: error.errors }
  }
}

export function validateCandidate(data) {
  try {
    return { success: true, data: candidateSchema.parse(data) }
  } catch (error) {
    return { success: false, errors: error.errors }
  }
}

export function validateQuestion(data) {
  try {
    return { success: true, data: questionSchema.parse(data) }
  } catch (error) {
    return { success: false, errors: error.errors }
  }
}

export function validateAssessment(data) {
  try {
    return { success: true, data: assessmentSchema.parse(data) }
  } catch (error) {
    return { success: false, errors: error.errors }
  }
}

export function validateNote(data) {
  try {
    return { success: true, data: noteSchema.parse(data) }
  } catch (error) {
    return { success: false, errors: error.errors }
  }
}

export function validateFormResponse(question, value) {
  const errors = []

  if (question.required && (!value || (Array.isArray(value) && value.length === 0))) {
    errors.push('This field is required')
  }

  if (value && question.validation) {
    const { minLength, maxLength, min, max, pattern } = question.validation

    if (question.type === QUESTION_TYPES.SHORT_TEXT || question.type === QUESTION_TYPES.LONG_TEXT) {
      if (minLength && value.length < minLength) {
        errors.push(`Minimum length is ${minLength} characters`)
      }
      if (maxLength && value.length > maxLength) {
        errors.push(`Maximum length is ${maxLength} characters`)
      }
      if (pattern && !new RegExp(pattern).test(value)) {
        errors.push('Invalid format')
      }
    }

    if (question.type === QUESTION_TYPES.NUMERIC) {
      const numValue = parseFloat(value)
      if (isNaN(numValue)) {
        errors.push('Must be a valid number')
      } else {
        if (min !== undefined && numValue < min) {
          errors.push(`Minimum value is ${min}`)
        }
        if (max !== undefined && numValue > max) {
          errors.push(`Maximum value is ${max}`)
        }
      }
    }
  }

  return errors
}