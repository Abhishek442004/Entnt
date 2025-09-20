import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X, Plus, Loader2 } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Badge } from '../ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { useJobs } from '../../hooks/useJobs'
import { jobSchema, validateJob } from '../../utils/validation'
import { generateSlug } from '../../lib/utils'
import { JOB_STATUSES, JOB_TAGS } from '../../utils/constants'
import { InlineSpinner } from '../common/LoadingSpinner'

function JobForm({ job = null, loading = false, onSuccess, onCancel }) {
  const [selectedTags, setSelectedTags] = useState(job?.tags || [])
  const [customTag, setCustomTag] = useState('')
  const [slugError, setSlugError] = useState('')
  
  const { createJob, updateJob, isCreating, isUpdating, jobs } = useJobs()
  
  const isEdit = !!job
  const isSubmitting = isCreating || isUpdating
  
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: job?.title || '',
      slug: job?.slug || '',
      description: job?.description || '',
      requirements: job?.requirements || '',
      location: job?.location || '',
      salary: job?.salary || '',
      status: job?.status || JOB_STATUSES.ACTIVE,
      tags: job?.tags || [],
      order: job?.order || 0
    }
  })

  const watchedTitle = watch('title')
  const watchedSlug = watch('slug')

  // Auto-generate slug from title
  useEffect(() => {
    if (!isEdit && watchedTitle && (!watchedSlug || watchedSlug === generateSlug(job?.title || ''))) {
      const newSlug = generateSlug(watchedTitle)
      setValue('slug', newSlug)
    }
  }, [watchedTitle, watchedSlug, setValue, isEdit, job?.title])

  // Validate slug uniqueness
  useEffect(() => {
    if (watchedSlug) {
      const existingJob = jobs?.find(j => 
        j.slug === watchedSlug && j.id !== job?.id
      )
      if (existingJob) {
        setSlugError('This slug is already in use')
      } else {
        setSlugError('')
      }
    }
  }, [watchedSlug, jobs, job?.id])

  const handleTagAdd = (tag) => {
    if (!selectedTags.includes(tag)) {
      const newTags = [...selectedTags, tag]
      setSelectedTags(newTags)
      setValue('tags', newTags)
    }
  }

  const handleCustomTagAdd = () => {
    if (customTag && !selectedTags.includes(customTag)) {
      const newTags = [...selectedTags, customTag]
      setSelectedTags(newTags)
      setValue('tags', newTags)
      setCustomTag('')
    }
  }

  const handleTagRemove = (tag) => {
    const newTags = selectedTags.filter(t => t !== tag)
    setSelectedTags(newTags)
    setValue('tags', newTags)
  }

  const onSubmit = async (data) => {
    if (slugError) return

    try {
      const jobData = {
        ...data,
        tags: selectedTags
      }

      if (isEdit) {
        await updateJob({ id: job.id, updates: jobData })
      } else {
        await createJob(jobData)
      }

      reset()
      setSelectedTags([])
      onSuccess?.()
    } catch (error) {
      console.error('Failed to save job:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <InlineSpinner size="md" />
        <span className="ml-3 text-gray-600">Loading job details...</span>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15 }}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Basic Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Job Title *</Label>
              <Input
                id="title"
                {...register('title')}
                placeholder="e.g. Senior Frontend Developer"
                className={errors.title ? 'border-red-300' : ''}
              />
              {errors.title && (
                <p className="text-sm text-red-600">{errors.title.message}</p>
              )}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="slug">URL Slug *</Label>
              <Input
                id="slug"
                {...register('slug')}
                placeholder="senior-frontend-developer"
                className={errors.slug || slugError ? 'border-red-300' : ''}
              />
              {(errors.slug || slugError) && (
                <p className="text-sm text-red-600">
                  {errors.slug?.message || slugError}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                {...register('location')}
                placeholder="e.g. San Francisco, CA"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="salary">Salary Range</Label>
              <Input
                id="salary"
                {...register('salary')}
                placeholder="e.g. $120k - $180k"
              />
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            value={watch('status')}
            onValueChange={(value) => setValue('status', value)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={JOB_STATUSES.ACTIVE}>Active</SelectItem>
              <SelectItem value={JOB_STATUSES.ARCHIVED}>Archived</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Job Description</Label>
          <Textarea
            id="description"
            {...register('description')}
            rows={4}
            placeholder="Describe the role, responsibilities, and what you're looking for..."
          />
        </div>

        {/* Requirements */}
        <div className="space-y-2">
          <Label htmlFor="requirements">Requirements</Label>
          <Textarea
            id="requirements"
            {...register('requirements')}
            rows={3}
            placeholder="List the skills, experience, and qualifications needed..."
          />
        </div>

        {/* Tags */}
        <div className="space-y-4">
          <Label>Tags</Label>
          
          {/* Selected Tags */}
          {selectedTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedTags.map(tag => (
                <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleTagRemove(tag)}
                    className="hover:text-red-600"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          )}

          {/* Predefined Tags */}
          <div className="space-y-3">
            <p className="text-sm text-gray-600">Select from common tags:</p>
            <div className="flex flex-wrap gap-2">
              {JOB_TAGS.map(tag => (
                <Button
                  key={tag}
                  type="button"
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleTagAdd(tag)}
                  disabled={selectedTags.includes(tag)}
                  className="text-xs"
                >
                  {selectedTags.includes(tag) ? tag : `+ ${tag}`}
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Tag */}
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Or add a custom tag:</p>
            <div className="flex gap-2">
              <Input
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                placeholder="Enter custom tag"
                className="flex-1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleCustomTagAdd()
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                onClick={handleCustomTagAdd}
                disabled={!customTag}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-3 pt-6 border-t">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting || !!slugError}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {isEdit ? 'Update Job' : 'Create Job'}
          </Button>
        </div>
      </form>
    </motion.div>
  )
}

export default JobForm