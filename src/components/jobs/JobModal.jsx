import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog'
import JobForm from './JobForm'
import { useStore } from '../../store'
import { useJob } from '../../hooks/useJobs'

function JobModal() {
  const { 
    modals: { jobModal },
    closeJobModal
  } = useStore(state => ({
    modals: state.ui.modals,
    closeJobModal: state.closeJobModal
  }))

  const { job, loading } = useJob(jobModal.jobId)

  const isEdit = jobModal.mode === 'edit'
  const title = isEdit ? 'Edit Job' : 'Create New Job'

  return (
    <Dialog open={jobModal.open} onOpenChange={closeJobModal}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-gray-900">
              {title}
            </DialogTitle>
            <button
              onClick={closeJobModal}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-150"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </DialogHeader>

        <AnimatePresence mode="wait">
          {jobModal.open && (
            <motion.div
              key={jobModal.mode + jobModal.jobId}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.15 }}
              className="px-6 py-4 overflow-y-auto max-h-[calc(90vh-80px)]"
            >
              <JobForm 
                job={isEdit ? job : null}
                loading={loading}
                onSuccess={closeJobModal}
                onCancel={closeJobModal}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  )
}

export default JobModal