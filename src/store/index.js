import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { createJobsSlice } from './jobsSlice'
import { createCandidatesSlice } from './candidatesSlice'
import { createAssessmentsSlice } from './assessmentsSlice'
import { createUiSlice } from './uiSlice'

export const useStore = create()(
  devtools(
    (set, get, api) => ({
      ...createJobsSlice(set, get, api),
      ...createCandidatesSlice(set, get, api),
      ...createAssessmentsSlice(set, get, api),
      ...createUiSlice(set, get, api),
    }),
    {
      name: 'talentflow-store',
    }
  )
)