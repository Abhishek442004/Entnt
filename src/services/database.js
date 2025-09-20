import Dexie from 'dexie'
import { generateSeedData } from './seedData'

class TalentFlowDB extends Dexie {
  constructor() {
    super('TalentFlowDB')
    
    this.version(1).stores({
      jobs: '++id, title, slug, status, order, createdAt',
      candidates: '++id, name, email, stage, jobId, appliedAt',
      assessments: '++id, jobId, title, createdAt',
      candidateTimeline: '++id, candidateId, action, stage, createdAt',
      assessmentResponses: '++id, assessmentId, candidateId, createdAt',
      notes: '++id, candidateId, content, createdAt'
    })
  }
}

export const db = new TalentFlowDB()

export async function initializeDatabase() {
  try {
    const jobCount = await db.jobs.count()
    
    if (jobCount === 0) {
      console.log('Seeding database with initial data...')
      const seedData = generateSeedData()
      
      await db.transaction('rw', [
        db.jobs,
        db.candidates,
        db.assessments,
        db.candidateTimeline
      ], async () => {
        await db.jobs.bulkAdd(seedData.jobs)
        await db.candidates.bulkAdd(seedData.candidates)
        await db.assessments.bulkAdd(seedData.assessments)
        await db.candidateTimeline.bulkAdd(seedData.timeline)
      })
      
      console.log('Database seeded successfully!')
    }
  } catch (error) {
    console.error('Failed to initialize database:', error)
  }
}

export async function clearDatabase() {
  try {
    await db.transaction('rw', [
      db.jobs,
      db.candidates,
      db.assessments,
      db.candidateTimeline,
      db.assessmentResponses,
      db.notes
    ], async () => {
      await db.jobs.clear()
      await db.candidates.clear()
      await db.assessments.clear()
      await db.candidateTimeline.clear()
      await db.assessmentResponses.clear()
      await db.notes.clear()
    })
    
    console.log('Database cleared successfully!')
  } catch (error) {
    console.error('Failed to clear database:', error)
  }
}

// Jobs operations
export async function getAllJobs() {
  return await db.jobs.orderBy('order').toArray()
}

export async function getJobById(id) {
  return await db.jobs.get(id)
}

export async function createJob(job) {
  return await db.jobs.add(job)
}

export async function updateJob(id, updates) {
  return await db.jobs.update(id, updates)
}

export async function deleteJob(id) {
  return await db.jobs.delete(id)
}

export async function reorderJobs(fromOrder, toOrder, itemId) {
  await db.transaction('rw', db.jobs, async () => {
    const job = await db.jobs.get(itemId)
    if (!job) return
    
    if (fromOrder < toOrder) {
      // Moving down - decrease order of items in between
      await db.jobs
        .where('order')
        .between(fromOrder + 1, toOrder, true, true)
        .modify(job => { job.order -= 1 })
    } else {
      // Moving up - increase order of items in between
      await db.jobs
        .where('order')
        .between(toOrder, fromOrder - 1, true, true)
        .modify(job => { job.order += 1 })
    }
    
    await db.jobs.update(itemId, { order: toOrder })
  })
}

// Candidates operations
export async function getAllCandidates() {
  return await db.candidates.orderBy('appliedAt').reverse().toArray()
}

export async function getCandidateById(id) {
  return await db.candidates.get(id)
}

export async function getCandidatesByJobId(jobId) {
  return await db.candidates.where('jobId').equals(jobId).toArray()
}

export async function createCandidate(candidate) {
  const id = await db.candidates.add(candidate)
  
  // Add timeline entry
  await db.candidateTimeline.add({
    candidateId: id,
    action: 'applied',
    stage: candidate.stage,
    createdAt: new Date(),
    details: 'Applied to position'
  })
  
  return id
}

export async function updateCandidate(id, updates) {
  const candidate = await db.candidates.get(id)
  if (!candidate) return
  
  // If stage changed, add timeline entry
  if (updates.stage && updates.stage !== candidate.stage) {
    await db.candidateTimeline.add({
      candidateId: id,
      action: 'stage_changed',
      stage: updates.stage,
      previousStage: candidate.stage,
      createdAt: new Date(),
      details: `Moved from ${candidate.stage} to ${updates.stage}`
    })
  }
  
  return await db.candidates.update(id, updates)
}

export async function getCandidateTimeline(candidateId) {
  return await db.candidateTimeline
    .where('candidateId')
    .equals(candidateId)
    .orderBy('createdAt')
    .toArray()
}

// Assessments operations
export async function getAssessmentByJobId(jobId) {
  return await db.assessments.where('jobId').equals(jobId).first()
}

export async function saveAssessment(assessment) {
  const existing = await db.assessments.where('jobId').equals(assessment.jobId).first()
  
  if (existing) {
    return await db.assessments.update(existing.id, {
      ...assessment,
      updatedAt: new Date()
    })
  } else {
    return await db.assessments.add({
      ...assessment,
      createdAt: new Date(),
      updatedAt: new Date()
    })
  }
}

export async function submitAssessmentResponse(response) {
  return await db.assessmentResponses.add({
    ...response,
    createdAt: new Date()
  })
}

export async function getAssessmentResponse(assessmentId, candidateId) {
  return await db.assessmentResponses
    .where('[assessmentId+candidateId]')
    .equals([assessmentId, candidateId])
    .first()
}

// Notes operations
export async function getCandidateNotes(candidateId) {
  return await db.notes
    .where('candidateId')
    .equals(candidateId)
    .orderBy('createdAt')
    .reverse()
    .toArray()
}

export async function addCandidateNote(note) {
  return await db.notes.add({
    ...note,
    createdAt: new Date()
  })
}

export async function updateNote(id, updates) {
  return await db.notes.update(id, {
    ...updates,
    updatedAt: new Date()
  })
}

export async function deleteNote(id) {
  return await db.notes.delete(id)
}