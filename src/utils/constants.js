export const JOB_STATUSES = {
  ACTIVE: 'active',
  ARCHIVED: 'archived'
}

export const CANDIDATE_STAGES = {
  APPLIED: 'applied',
  SCREEN: 'screen',
  TECH: 'tech',
  OFFER: 'offer',
  HIRED: 'hired',
  REJECTED: 'rejected'
}

export const STAGE_COLORS = {
  [CANDIDATE_STAGES.APPLIED]: 'bg-blue-100 text-blue-800 border-blue-200',
  [CANDIDATE_STAGES.SCREEN]: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  [CANDIDATE_STAGES.TECH]: 'bg-purple-100 text-purple-800 border-purple-200',
  [CANDIDATE_STAGES.OFFER]: 'bg-green-100 text-green-800 border-green-200',
  [CANDIDATE_STAGES.HIRED]: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  [CANDIDATE_STAGES.REJECTED]: 'bg-red-100 text-red-800 border-red-200'
}

export const STAGE_LABELS = {
  [CANDIDATE_STAGES.APPLIED]: 'Applied',
  [CANDIDATE_STAGES.SCREEN]: 'Screening',
  [CANDIDATE_STAGES.TECH]: 'Technical',
  [CANDIDATE_STAGES.OFFER]: 'Offer',
  [CANDIDATE_STAGES.HIRED]: 'Hired',
  [CANDIDATE_STAGES.REJECTED]: 'Rejected'
}

export const QUESTION_TYPES = {
  SINGLE_CHOICE: 'single_choice',
  MULTI_CHOICE: 'multi_choice',
  SHORT_TEXT: 'short_text',
  LONG_TEXT: 'long_text',
  NUMERIC: 'numeric',
  FILE_UPLOAD: 'file_upload'
}

export const QUESTION_TYPE_LABELS = {
  [QUESTION_TYPES.SINGLE_CHOICE]: 'Single Choice',
  [QUESTION_TYPES.MULTI_CHOICE]: 'Multiple Choice',
  [QUESTION_TYPES.SHORT_TEXT]: 'Short Text',
  [QUESTION_TYPES.LONG_TEXT]: 'Long Text',
  [QUESTION_TYPES.NUMERIC]: 'Numeric',
  [QUESTION_TYPES.FILE_UPLOAD]: 'File Upload'
}

export const PAGINATION_SIZES = [10, 20, 50, 100]

export const DEFAULT_PAGE_SIZE = 20

export const JOB_TAGS = [
  'Frontend',
  'Backend',
  'Full Stack',
  'DevOps',
  'Mobile',
  'UI/UX',
  'Data Science',
  'Machine Learning',
  'Product Manager',
  'QA',
  'Marketing',
  'Sales'
]

export const MOCK_MENTIONS = [
  { id: '1', name: 'John Smith', email: 'john@company.com' },
  { id: '2', name: 'Sarah Johnson', email: 'sarah@company.com' },
  { id: '3', name: 'Mike Chen', email: 'mike@company.com' },
  { id: '4', name: 'Emily Davis', email: 'emily@company.com' },
  { id: '5', name: 'David Wilson', email: 'david@company.com' }
]

export const API_ENDPOINTS = {
  JOBS: '/jobs',
  CANDIDATES: '/candidates',
  ASSESSMENTS: '/assessments'
}

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error occurred. Please try again.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
  NOT_FOUND: 'Resource not found.',
  UNAUTHORIZED: 'You are not authorized to perform this action.'
}

export const SUCCESS_MESSAGES = {
  JOB_CREATED: 'Job created successfully!',
  JOB_UPDATED: 'Job updated successfully!',
  JOB_ARCHIVED: 'Job archived successfully!',
  JOB_UNARCHIVED: 'Job unarchived successfully!',
  CANDIDATE_UPDATED: 'Candidate updated successfully!',
  ASSESSMENT_SAVED: 'Assessment saved successfully!',
  ASSESSMENT_SUBMITTED: 'Assessment submitted successfully!'
}

export const ANIMATION_DURATIONS = {
  FAST: 150,
  NORMAL: 200,
  SLOW: 300
}

export const DRAG_DROP_TYPES = {
  JOB: 'job',
  CANDIDATE: 'candidate',
  QUESTION: 'question'
}