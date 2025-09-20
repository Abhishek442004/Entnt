import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { Checkbox } from '../ui/checkbox'
import { useCandidates } from '../../hooks/useCandidates'
import { CANDIDATE_STAGES, STAGE_LABELS } from '../../utils/constants'

function CandidateSearch() {
  const { filters, setFilters } = useCandidates()

  const handleStageChange = (stage) => {
    setFilters({ stage: stage === 'all' ? '' : stage })
  }

  const clearAllFilters = () => {
    setFilters({ stage: '' })
  }

  const hasActiveFilters = filters.stage

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
    >
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Filters</CardTitle>
            {hasActiveFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                Clear All
              </Button>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Active Filters */}
          {hasActiveFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex flex-wrap gap-2 pb-4 border-b"
            >
              {filters.stage && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Stage: {STAGE_LABELS[filters.stage]}
                  <button
                    onClick={() => handleStageChange('all')}
                    className="ml-1 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Stage Filter */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">
                Current Stage
              </label>
              <Select
                value={filters.stage || 'all'}
                onValueChange={handleStageChange}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {Object.entries(CANDIDATE_STAGES).map(([key, value]) => (
                    <SelectItem key={key} value={value}>
                      {STAGE_LABELS[value]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Additional filters can be added here */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">
                Applied Date
              </label>
              <Select disabled>
                <SelectTrigger>
                  <SelectValue placeholder="Any time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-gray-500">Coming soon</p>
            </div>
          </div>

          {/* Stage Statistics */}
          <div className="pt-4 border-t">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Stage Distribution</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(STAGE_LABELS).map(([stage, label]) => (
                <div key={stage} className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-lg font-semibold text-gray-900">-</div>
                  <div className="text-xs text-gray-600">{label}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Statistics will be updated based on current filters
            </p>
          </div>

          {/* Filter Summary */}
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-500">
              {hasActiveFilters
                ? '1 filter applied'
                : 'No filters applied - showing all candidates'
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default CandidateSearch