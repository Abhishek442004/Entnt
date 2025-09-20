import { Routes, Route, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import Layout from './components/common/Layout'
import LoadingSpinner from './components/common/LoadingSpinner'

// Lazy load pages for better performance
const Dashboard = lazy(() => import('./pages/Dashboard'))
const JobsBoard = lazy(() => import('./pages/JobsBoard'))
const JobDetail = lazy(() => import('./pages/JobDetail'))
const CandidatesPage = lazy(() => import('./pages/CandidatesPage'))
const CandidateDetail = lazy(() => import('./pages/CandidateDetail'))
const AssessmentsPage = lazy(() => import('./pages/AssessmentsPage'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Router() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="jobs" element={<JobsBoard />} />
          <Route path="jobs/:jobId" element={<JobDetail />} />
          <Route path="candidates" element={<CandidatesPage />} />
          <Route path="candidates/:id" element={<CandidateDetail />} />
          <Route path="assessments" element={<AssessmentsPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default Router