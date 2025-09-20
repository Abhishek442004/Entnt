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
import { useJobs } from '../../hooks/useJobs'
import { JOB_STATUSES, JOB_TAGS } from '../../utils/constants'

function JobFilters() {
  const { filters, setFilters } = useJobs()

  const handleStatusChange = (status) => {
    setFilters({ status: status === 'all' ? '' : status })
  }

  const handleTagToggle = (tag) => {
    const currentTags = filters.tags || []
    const newTags = currentTags.includes(tag)
      ? currentTags.filter(t => t !== tag)
      : [...currentTags, tag]
    
    setFilters({ tags: newTags })
  }

  const clearTag = (tag) => {
    const newTags = (filters.tags || []).filter(t => t !== tag)
    setFilters({ tags: newTags })
  }

  const clearAllFilters = () => {
    setFilters({ status: '', tags: [] })
  }

  const hasActiveFilters = filters.status || (filters.tags && filters.tags.length > 0)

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
              {filters.status && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  Status: {filters.status}
                  <button
                    onClick={() => handleStatusChange('all')}
                    className="ml-1 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              
              {filters.tags?.map(tag => (
                <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                  {tag}
                  <button
                    onClick={() => clearTag(tag)}
                    className="ml-1 hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Status Filter */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700">
                Status
              </label>
              <Select
                value={filters.status || 'all'}
                onValueChange={handleStatusChange}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Jobs</SelectItem>
                  <SelectItem value={JOB_STATUSES.ACTIVE}>Active Only</SelectItem>
                  <SelectItem value={JOB_STATUSES.ARCHIVED}>Archived Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tags Filter */}
            <div className="md:col-span-2 space-y-3">
              <label className="text-sm font-medium text-gray-700">
                Tags
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {JOB_TAGS.map(tag => (
                  <motion.div
                    key={tag}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center space-x-2"
                  >
                    <Checkbox
                      id={tag}
                      checked={(filters.tags || []).includes(tag)}
                      onCheckedChange={() => handleTagToggle(tag)}
                    />
                    <label
                      htmlFor={tag}
                      className="text-sm text-gray-600 cursor-pointer hover:text-gray-900 transition-colors duration-150"
                    >
                      {tag}
                    </label>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Filter Summary */}
          <div className="pt-4 border-t">
            <p className="text-sm text-gray-500">
              {hasActiveFilters
                ? `${(filters.tags || []).length + (filters.status ? 1 : 0)} filter(s) applied`
                : 'No filters applied - showing all jobs'
              }
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default JobFilters