import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Plus, Search, Filter, List, LayoutGrid } from 'lucide-react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import CandidatesList from '../components/candidates/CandidatesList'
import KanbanBoard from '../components/candidates/KanbanBoard'
import CandidateSearch from '../components/candidates/CandidateSearch'
import LoadingSpinner from '../components/common/LoadingSpinner'
import { useCandidates } from '../hooks/useCandidates'
import { useStore } from '../store'
import { debounce } from '../utils/helpers'

function CandidatesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [activeView, setActiveView] = useState('list')
  
  const { 
    candidates, 
    kanbanData,
    filters, 
    pagination, 
    loading,
    kanbanLoading,
    error,
    setFilters,
    refetch,
    refetchKanban
  } = useCandidates()
  
  const { openCandidateModal, setCandidatesView } = useStore()

  // Debounced search
  const debouncedSearch = debounce((term) => {
    setFilters({ search: term })
  }, 300)

  useEffect(() => {
    debouncedSearch(searchTerm)
  }, [searchTerm, debouncedSearch])

  useEffect(() => {
    if (activeView === 'list') {
      refetch()
    } else {
      refetchKanban()
    }
    setCandidatesView(activeView)
  }, [activeView, refetch, refetchKanban, setCandidatesView])

  const handleViewChange = (view) => {
    setActiveView(view)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.15 }
    }
  }

  const isLoading = activeView === 'list' ? loading : kanbanLoading
  const hasData = activeView === 'list' ? candidates?.length > 0 : Object.keys(kanbanData).length > 0

  if (isLoading && !hasData) {
    return <LoadingSpinner text="Loading candidates..." />
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Candidates</h1>
          <p className="text-gray-600 mt-2">Manage candidate applications and pipeline</p>
        </div>
        <Button 
          onClick={() => openCandidateModal('create')}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Candidate
        </Button>
      </motion.div>

      {/* Search and View Controls */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search candidates by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          {/* View Toggle */}
          <Tabs value={activeView} onValueChange={handleViewChange}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="list" className="flex items-center gap-2">
                <List className="h-4 w-4" />
                List
              </TabsTrigger>
              <TabsTrigger value="kanban" className="flex items-center gap-2">
                <LayoutGrid className="h-4 w-4" />
                Kanban
              </TabsTrigger>
            </TabsList>
          </Tabs>
          
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={showFilters ? 'bg-blue-50 border-blue-300 text-blue-700' : ''}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </motion.div>

      {/* Filters Panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.15 }}
          variants={itemVariants}
        >
          <CandidateSearch />
        </motion.div>
      )}

      {/* Error State */}
      {error && (
        <motion.div variants={itemVariants}>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">{error}</p>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={activeView === 'list' ? refetch : refetchKanban}
              className="mt-2"
            >
              Try Again
            </Button>
          </div>
        </motion.div>
      )}

      {/* Content */}
      <motion.div variants={itemVariants}>
        <Tabs value={activeView} className="space-y-6">
          <TabsContent value="list" className="space-y-6">
            <CandidatesList 
              candidates={candidates} 
              pagination={pagination} 
              loading={loading}
              searchTerm={searchTerm}
            />
          </TabsContent>
          
          <TabsContent value="kanban" className="space-y-6">
            <KanbanBoard 
              kanbanData={kanbanData}
              loading={kanbanLoading}
              searchTerm={searchTerm}
            />
          </TabsContent>
        </Tabs>
      </motion.div>
    </motion.div>
  )
}

export default CandidatesPage