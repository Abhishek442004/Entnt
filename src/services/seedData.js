import { faker } from '@faker-js/faker'
import { JOB_STATUSES, CANDIDATE_STAGES, QUESTION_TYPES, JOB_TAGS } from '../utils/constants'
import { generateSlug, generateId } from '../lib/utils'

export function generateSeedData() {
  const jobs = generateJobs(25)
  const candidates = generateCandidates(1000, jobs)
  const assessments = generateAssessments(jobs)
  const timeline = generateCandidateTimeline(candidates)
  const notes = generateCandidateNotes(candidates)
  
  return {
    jobs,
    candidates,
    assessments,
    timeline,
    notes
  }
}

function generateJobs(count) {
  const titles = [
    'Senior Frontend Developer',
    'Backend Engineer',
    'Full Stack Developer',
    'DevOps Engineer',
    'UI/UX Designer',
    'Product Manager',
    'Data Scientist',
    'Machine Learning Engineer',
    'QA Engineer',
    'Mobile Developer',
    'Technical Lead',
    'Software Architect',
    'Sales Manager',
    'Marketing Specialist',
    'Customer Success Manager',
    'Business Analyst',
    'Project Manager',
    'Security Engineer',
    'Cloud Engineer',
    'Site Reliability Engineer',
    'Engineering Manager',
    'Product Designer',
    'Growth Hacker',
    'Content Writer',
    'HR Business Partner'
  ]
  
  return Array.from({ length: count }, (_, index) => {
    const title = titles[index] || `${faker.person.jobTitle()} ${faker.hacker.noun()}`
    const slug = generateSlug(title)
    
    return {
      id: generateId(),
      title,
      slug,
      description: faker.lorem.paragraphs(2),
      requirements: faker.lorem.paragraphs(1),
      location: faker.location.city(),
      salary: `$${faker.number.int({ min: 60, max: 200 })}k - $${faker.number.int({ min: 200, max: 300 })}k`,
      status: faker.helpers.arrayElement([JOB_STATUSES.ACTIVE, JOB_STATUSES.ARCHIVED]),
      tags: faker.helpers.arrayElements(JOB_TAGS, { min: 2, max: 5 }),
      order: index,
      createdAt: faker.date.past(),
      updatedAt: faker.date.recent()
    }
  })
}

function generateCandidates(count, jobs) {
  return Array.from({ length: count }, () => {
    const firstName = faker.person.firstName()
    const lastName = faker.person.lastName()
    const name = `${firstName} ${lastName}`
    const email = faker.internet.email({ firstName, lastName })
    const job = faker.helpers.arrayElement(jobs)
    
    return {
      id: generateId(),
      name,
      email,
      phone: faker.phone.number(),
      resume: faker.internet.url(),
      coverLetter: faker.lorem.paragraph(),
      stage: faker.helpers.arrayElement(Object.values(CANDIDATE_STAGES)),
      jobId: job.id,
      appliedAt: faker.date.past(),
      notes: faker.lorem.sentence()
    }
  })
}

function generateAssessments(jobs) {
  // Create assessments for random jobs (about 60% of jobs)
  const jobsWithAssessments = faker.helpers.arrayElements(jobs, Math.floor(jobs.length * 0.6))
  
  return jobsWithAssessments.map(job => ({
    id: generateId(),
    jobId: job.id,
    title: `${job.title} Assessment`,
    description: `Assessment for the ${job.title} position`,
    sections: generateAssessmentSections(),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent()
  }))
}

function generateAssessmentSections() {
  const sections = [
    {
      id: generateId(),
      title: 'Technical Skills',
      description: 'Questions about your technical expertise',
      questions: [
        {
          id: generateId(),
          type: QUESTION_TYPES.SINGLE_CHOICE,
          title: 'What is your experience level with React?',
          required: true,
          order: 0,
          options: [
            { id: generateId(), label: 'Beginner', value: 'beginner' },
            { id: generateId(), label: 'Intermediate', value: 'intermediate' },
            { id: generateId(), label: 'Advanced', value: 'advanced' },
            { id: generateId(), label: 'Expert', value: 'expert' }
          ]
        },
        {
          id: generateId(),
          type: QUESTION_TYPES.MULTI_CHOICE,
          title: 'Which of these technologies have you worked with?',
          required: false,
          order: 1,
          options: [
            { id: generateId(), label: 'JavaScript', value: 'javascript' },
            { id: generateId(), label: 'TypeScript', value: 'typescript' },
            { id: generateId(), label: 'Node.js', value: 'nodejs' },
            { id: generateId(), label: 'Python', value: 'python' },
            { id: generateId(), label: 'Java', value: 'java' }
          ]
        },
        {
          id: generateId(),
          type: QUESTION_TYPES.NUMERIC,
          title: 'How many years of professional development experience do you have?',
          required: true,
          order: 2,
          validation: { min: 0, max: 50 }
        }
      ]
    },
    {
      id: generateId(),
      title: 'Problem Solving',
      description: 'Assess your problem-solving abilities',
      questions: [
        {
          id: generateId(),
          type: QUESTION_TYPES.LONG_TEXT,
          title: 'Describe a challenging technical problem you solved recently.',
          required: true,
          order: 0,
          validation: { minLength: 100, maxLength: 1000 }
        },
        {
          id: generateId(),
          type: QUESTION_TYPES.SHORT_TEXT,
          title: 'What is your preferred debugging approach?',
          required: false,
          order: 1,
          validation: { maxLength: 200 }
        }
      ]
    },
    {
      id: generateId(),
      title: 'Additional Information',
      description: 'Tell us more about yourself',
      questions: [
        {
          id: generateId(),
          type: QUESTION_TYPES.SINGLE_CHOICE,
          title: 'Are you available to start immediately?',
          required: true,
          order: 0,
          options: [
            { id: generateId(), label: 'Yes', value: 'yes' },
            { id: generateId(), label: 'No', value: 'no' }
          ]
        },
        {
          id: generateId(),
          type: QUESTION_TYPES.SHORT_TEXT,
          title: 'If not immediately available, when can you start?',
          required: false,
          order: 1,
          conditionalLogic: {
            dependsOn: 'Are you available to start immediately?',
            condition: 'equals',
            value: 'no'
          },
          validation: { maxLength: 100 }
        },
        {
          id: generateId(),
          type: QUESTION_TYPES.FILE_UPLOAD,
          title: 'Upload your portfolio (optional)',
          required: false,
          order: 2
        }
      ]
    }
  ]
  
  return sections
}

function generateCandidateTimeline(candidates) {
  const timeline = []
  
  candidates.forEach(candidate => {
    // Initial application
    timeline.push({
      id: generateId(),
      candidateId: candidate.id,
      action: 'applied',
      stage: CANDIDATE_STAGES.APPLIED,
      createdAt: candidate.appliedAt,
      details: 'Applied to position'
    })
    
    // Add random stage transitions
    const stageProgression = [
      CANDIDATE_STAGES.APPLIED,
      CANDIDATE_STAGES.SCREEN,
      CANDIDATE_STAGES.TECH,
      CANDIDATE_STAGES.OFFER,
      CANDIDATE_STAGES.HIRED
    ]
    
    const currentStageIndex = stageProgression.indexOf(candidate.stage)
    
    for (let i = 1; i <= currentStageIndex; i++) {
      timeline.push({
        id: generateId(),
        candidateId: candidate.id,
        action: 'stage_changed',
        stage: stageProgression[i],
        previousStage: stageProgression[i - 1],
        createdAt: faker.date.between({
          from: candidate.appliedAt,
          to: new Date()
        }),
        details: `Moved from ${stageProgression[i - 1]} to ${stageProgression[i]}`
      })
    }
    
    // Add some random notes
    if (Math.random() < 0.3) {
      timeline.push({
        id: generateId(),
        candidateId: candidate.id,
        action: 'note_added',
        stage: candidate.stage,
        createdAt: faker.date.recent(),
        details: faker.lorem.sentence(),
        note: faker.lorem.paragraph()
      })
    }
  })
  
  return timeline.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
}

// Generate candidate notes
function generateCandidateNotes(candidates) {
  const notes = []
  
  candidates.forEach(candidate => {
    // Generate 0-3 notes per candidate
    const noteCount = faker.number.int({ min: 0, max: 3 })
    
    for (let i = 0; i < noteCount; i++) {
      notes.push({
        id: generateId(),
        candidateId: candidate.id,
        content: faker.lorem.paragraph(),
        authorName: faker.person.fullName(),
        createdAt: faker.date.between({
          from: candidate.appliedAt,
          to: new Date()
        })
      })
    }
  })
  
  return notes.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
}

// Generate specific test data for development
export function generateTestData() {
  return {
    jobs: [
      {
        id: 'test-job-1',
        title: 'Senior React Developer',
        slug: 'senior-react-developer',
        description: 'We are looking for an experienced React developer...',
        requirements: 'Minimum 5 years of React experience',
        location: 'San Francisco, CA',
        salary: '$120k - $180k',
        status: JOB_STATUSES.ACTIVE,
        tags: ['Frontend', 'React', 'JavaScript'],
        order: 0,
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-15')
      }
    ],
    candidates: [
      {
        id: 'test-candidate-1',
        name: 'John Doe',
        email: 'john.doe@example.com',
        phone: '+1-555-123-4567',
        stage: CANDIDATE_STAGES.TECH,
        jobId: 'test-job-1',
        appliedAt: new Date('2024-01-10'),
        notes: 'Strong React skills, good communication'
      }
    ]
  }
}