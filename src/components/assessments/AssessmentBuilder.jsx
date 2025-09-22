import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { 
  Save, Plus, Settings, Eye, Trash2, Grip,
  FileText, Edit
} from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Separator } from '../ui/separator'
import QuestionBuilder from './QuestionBuilder'
import { useAssessmentBuilder } from '../../hooks/useAssessments'
import { useAutoSave } from '../../hooks/useLocalStorage'
import { InlineSpinner } from '../common/LoadingSpinner'
import { toast } from 'sonner'

function AssessmentBuilder({ jobId }) {
  const [localChanges, setLocalChanges] = useState(false)
  
  const {
    assessment,
    selectedSection,
    selectedQuestion,
    loading,
    isSaving,
    isAutoSaving,
    updateField,
    addSection,
    updateSection,
    deleteSection,
    setBuilderState,
    saveAssessment,
    autoSave
  } = useAssessmentBuilder(jobId)

  // LOCAL controlled state for title/description
  const [localTitle, setLocalTitle] = useState(assessment?.title || '')
  const [localDescription, setLocalDescription] = useState(assessment?.description || '')

  // Sync local state when assessment loads
  useEffect(() => {
    setLocalTitle(assessment?.title || '')
    setLocalDescription(assessment?.description || '')
  }, [assessment?.title, assessment?.description])

  // Auto-save functionality
  useAutoSave(
    assessment,
    (data) => {
      if (localChanges) {
        autoSave(data)
        setLocalChanges(false)
      }
    },
    3000
  )

  const handleFieldChange = (field, value) => {
    if(field === 'title') setLocalTitle(value)
    if(field === 'description') setLocalDescription(value)
    updateField(field, value)
    setLocalChanges(true)
  }

  const handleSave = async () => {
    try {
      await saveAssessment(jobId, assessment)
      setLocalChanges(false)
      toast.success('Assessment saved successfully!')
    } catch (error) {
      toast.error('Failed to save assessment')
    }
  }

  const handleAddSection = () => {
    addSection()
    setBuilderState({ selectedQuestion: null })
    setLocalChanges(true)
  }

  const handleSectionUpdate = (sectionId, updates) => {
    updateSection(sectionId, updates)
    setLocalChanges(true)
  }

  const handleDeleteSection = (sectionId) => {
    deleteSection(sectionId)
    setLocalChanges(true)
    setBuilderState({ selectedSection: null, selectedQuestion: null })
  }

  const handleSectionSelect = (sectionId) => {
    setBuilderState({ selectedSection: sectionId, selectedQuestion: null })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <InlineSpinner size="md" />
        <span className="ml-3 text-gray-600">Loading assessment builder...</span>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Main Builder */}
      <div className="lg:col-span-2 space-y-6">
        {/* Assessment Info */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Assessment Details
            </CardTitle>
            <div className="flex items-center space-x-2">
              {isAutoSaving && (
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <InlineSpinner size="xs" />
                  Auto-saving...
                </span>
              )}
              {localChanges && (
                <span className="text-xs text-amber-600">Unsaved changes</span>
              )}
              <Button
                onClick={handleSave}
                disabled={isSaving || !localChanges}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700"
              >
                {isSaving ? (
                  <>
                    <InlineSpinner size="xs" className="mr-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Assessment Title</Label>
                <Input
                  id="title"
                  value={localTitle}
                  onChange={(e) => handleFieldChange('title', e.target.value)}
                  placeholder="e.g. Frontend Developer Assessment"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={localDescription}
                onChange={(e) => handleFieldChange('description', e.target.value)}
                placeholder="Describe what this assessment evaluates..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        {/* Sections */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Sections</CardTitle>
            <Button onClick={handleAddSection} size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add Section
            </Button>
          </CardHeader>
          <CardContent>
            {assessment?.sections && assessment.sections.length > 0 ? (
              <div className="space-y-4">
                {assessment.sections.map((section, index) => (
                  <motion.div
                    key={section.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.15 }}
                    className={`border rounded-lg p-4 cursor-pointer transition-all duration-150 ${
                      selectedSection?.id === section.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => handleSectionSelect(section.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Grip className="h-4 w-4 text-gray-400" />
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {section.title || `Section ${index + 1}`}
                          </h4>
                          <p className="text-sm text-gray-500">
                            {section.questions?.length || 0} questions
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleSectionSelect(section.id)
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeleteSection(section.id)
                          }}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {section.description && (
                      <p className="text-sm text-gray-600 mt-2 ml-7">
                        {section.description}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No sections yet</p>
                <p className="text-sm text-gray-400 mt-2">
                  Add your first section to get started
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Section Editor */}
        {selectedSection ? (
          <Card>
            <CardHeader>
              <CardTitle>Edit Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="section-title">Section Title</Label>
                <Input
                  id="section-title"
                  value={selectedSection.title || ''}
                  onChange={(e) => handleSectionUpdate(selectedSection.id, { title: e.target.value })}
                  placeholder="Section title"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="section-description">Description</Label>
                <Textarea
                  id="section-description"
                  value={selectedSection.description || ''}
                  onChange={(e) => handleSectionUpdate(selectedSection.id, { description: e.target.value })}
                  placeholder="Optional description"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <Settings className="h-8 w-8 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500">Select a section to edit</p>
            </CardContent>
          </Card>
        )}

        {/* Question Builder */}
        {selectedSection && (
          <QuestionBuilder
            sectionId={selectedSection.id}
            questions={selectedSection.questions || []}
            onQuestionsChange={() => setLocalChanges(true)}
          />
        )}

        {/* Assessment Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Assessment Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Sections</span>
              <span className="font-medium">{assessment?.sections?.length || 0}</span>
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Total Questions</span>
              <span className="font-medium">
                {assessment?.sections?.reduce((total, section) => 
                  total + (section.questions?.length || 0), 0
                ) || 0}
              </span>
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Required Questions</span>
              <span className="font-medium">
                {assessment?.sections?.reduce((total, section) => 
                  total + (section.questions?.filter(q => q.required)?.length || 0), 0
                ) || 0}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default AssessmentBuilder






























