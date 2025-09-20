import { motion } from 'framer-motion'
import { useState } from 'react'
import { 
  Plus, 
  Edit, 
  Trash2, 
  GripVertical, 
  Settings,
  ChevronDown,
  ChevronRight
} from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Switch } from '../ui/switch'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../ui/collapsible'
import { Badge } from '../ui/badge'
import { useAssessmentBuilder } from '../../hooks/useAssessments'
import { QUESTION_TYPES, QUESTION_TYPE_LABELS } from '../../utils/constants'

function QuestionBuilder({ sectionId, questions = [], onQuestionsChange }) {
  const [expandedQuestions, setExpandedQuestions] = useState({})
  
  const {
    selectedQuestion,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    reorderQuestions,
    addQuestionOption,
    updateQuestionOption,
    deleteQuestionOption,
    setBuilderState
  } = useAssessmentBuilder()

  const handleAddQuestion = (type = QUESTION_TYPES.SHORT_TEXT) => {
    addQuestion(sectionId, type)
    onQuestionsChange()
  }

  const handleUpdateQuestion = (questionId, updates) => {
    updateQuestion(sectionId, questionId, updates)
    onQuestionsChange()
  }

  const handleDeleteQuestion = (questionId) => {
    deleteQuestion(sectionId, questionId)
    onQuestionsChange()
    setBuilderState({ selectedQuestion: null })
  }

  const handleQuestionSelect = (questionId) => {
    setBuilderState({ selectedQuestion: questionId })
  }

  const toggleQuestionExpanded = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }))
  }

  const handleAddOption = (questionId) => {
    addQuestionOption(sectionId, questionId)
    onQuestionsChange()
  }

  const handleUpdateOption = (questionId, optionId, updates) => {
    updateQuestionOption(sectionId, questionId, optionId, updates)
    onQuestionsChange()
  }

  const handleDeleteOption = (questionId, optionId) => {
    deleteQuestionOption(sectionId, questionId, optionId)
    onQuestionsChange()
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.15 }
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Questions</CardTitle>
        <Select onValueChange={handleAddQuestion}>
          <SelectTrigger asChild>
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </SelectTrigger>
          <SelectContent>
            {Object.entries(QUESTION_TYPE_LABELS).map(([type, label]) => (
              <SelectItem key={type} value={type}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      
      <CardContent>
        {questions.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {questions.map((question, index) => {
              const isExpanded = expandedQuestions[question.id]
              const isSelected = selectedQuestion === question.id
              
              return (
                <motion.div key={question.id} variants={itemVariants}>
                  <Collapsible
                    open={isExpanded}
                    onOpenChange={() => toggleQuestionExpanded(question.id)}
                  >
                    <Card className={`transition-all duration-150 ${
                      isSelected ? 'border-blue-500 shadow-sm' : 'border-gray-200'
                    }`}>
                      <CollapsibleTrigger asChild>
                        <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-150">
                          <div className="flex items-center space-x-3">
                            <GripVertical className="h-4 w-4 text-gray-400" />
                            <div className="flex items-center space-x-2">
                              {isExpanded ? (
                                <ChevronDown className="h-4 w-4 text-gray-400" />
                              ) : (
                                <ChevronRight className="h-4 w-4 text-gray-400" />
                              )}
                              <span className="text-sm font-medium text-gray-700">
                                Q{index + 1}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 text-left">
                                {question.title || 'Untitled Question'}
                              </p>
                              <div className="flex items-center space-x-2 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  {QUESTION_TYPE_LABELS[question.type]}
                                </Badge>
                                {question.required && (
                                  <Badge variant="secondary" className="text-xs">
                                    Required
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleQuestionSelect(question.id)
                              }}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDeleteQuestion(question.id)
                              }}
                              className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CollapsibleTrigger>
                      
                      <CollapsibleContent>
                        <div className="px-4 pb-4 border-t bg-gray-50">
                          <QuestionEditor
                            question={question}
                            onUpdate={(updates) => handleUpdateQuestion(question.id, updates)}
                            onAddOption={() => handleAddOption(question.id)}
                            onUpdateOption={(optionId, updates) => handleUpdateOption(question.id, optionId, updates)}
                            onDeleteOption={(optionId) => handleDeleteOption(question.id, optionId)}
                          />
                        </div>
                      </CollapsibleContent>
                    </Card>
                  </Collapsible>
                </motion.div>
              )
            })}
          </motion.div>
        ) : (
          <div className="text-center py-8">
            <Settings className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No questions yet</p>
            <p className="text-sm text-gray-400 mt-2">
              Add your first question using the button above
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function QuestionEditor({ question, onUpdate, onAddOption, onUpdateOption, onDeleteOption }) {
  const hasOptions = question.type === QUESTION_TYPES.SINGLE_CHOICE || question.type === QUESTION_TYPES.MULTI_CHOICE
  const isNumeric = question.type === QUESTION_TYPES.NUMERIC
  const isText = question.type === QUESTION_TYPES.SHORT_TEXT || question.type === QUESTION_TYPES.LONG_TEXT

  return (
    <div className="space-y-4 pt-4">
      {/* Basic Question Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Question Title</Label>
          <Input
            value={question.title || ''}
            onChange={(e) => onUpdate({ title: e.target.value })}
            placeholder="Enter your question"
          />
        </div>
        
        <div className="space-y-2">
          <Label>Question Type</Label>
          <Select
            value={question.type}
            onValueChange={(value) => onUpdate({ type: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(QUESTION_TYPE_LABELS).map(([type, label]) => (
                <SelectItem key={type} value={type}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Description */}
      <div className="space-y-2">
        <Label>Description (Optional)</Label>
        <Textarea
          value={question.description || ''}
          onChange={(e) => onUpdate({ description: e.target.value })}
          placeholder="Provide additional context for this question"
          rows={2}
        />
      </div>

      {/* Required Toggle */}
      <div className="flex items-center space-x-2">
        <Switch
          id={`required-${question.id}`}
          checked={question.required || false}
          onCheckedChange={(checked) => onUpdate({ required: checked })}
        />
        <Label htmlFor={`required-${question.id}`}>Required question</Label>
      </div>

      {/* Options for choice questions */}
      {hasOptions && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Answer Options</Label>
            <Button
              size="sm"
              variant="outline"
              onClick={onAddOption}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Option
            </Button>
          </div>
          
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <div key={option.id} className="flex items-center space-x-2">
                <span className="text-sm text-gray-500 w-8">
                  {index + 1}.
                </span>
                <Input
                  value={option.label || ''}
                  onChange={(e) => onUpdateOption(option.id, { label: e.target.value, value: e.target.value.toLowerCase().replace(/\s+/g, '_') })}
                  placeholder={`Option ${index + 1}`}
                  className="flex-1"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteOption(option.id)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Validation Settings */}
      <div className="space-y-3">
        <Label>Validation Rules</Label>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {isText && (
            <>
              <div className="space-y-2">
                <Label>Min Length</Label>
                <Input
                  type="number"
                  value={question.validation?.minLength || ''}
                  onChange={(e) => onUpdate({
                    validation: {
                      ...question.validation,
                      minLength: e.target.value ? parseInt(e.target.value) : undefined
                    }
                  })}
                  placeholder="Minimum characters"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Max Length</Label>
                <Input
                  type="number"
                  value={question.validation?.maxLength || ''}
                  onChange={(e) => onUpdate({
                    validation: {
                      ...question.validation,
                      maxLength: e.target.value ? parseInt(e.target.value) : undefined
                    }
                  })}
                  placeholder="Maximum characters"
                />
              </div>
            </>
          )}
          
          {isNumeric && (
            <>
              <div className="space-y-2">
                <Label>Min Value</Label>
                <Input
                  type="number"
                  value={question.validation?.min || ''}
                  onChange={(e) => onUpdate({
                    validation: {
                      ...question.validation,
                      min: e.target.value ? parseFloat(e.target.value) : undefined
                    }
                  })}
                  placeholder="Minimum value"
                />
              </div>
              
              <div className="space-y-2">
                <Label>Max Value</Label>
                <Input
                  type="number"
                  value={question.validation?.max || ''}
                  onChange={(e) => onUpdate({
                    validation: {
                      ...question.validation,
                      max: e.target.value ? parseFloat(e.target.value) : undefined
                    }
                  })}
                  placeholder="Maximum value"
                />
              </div>
            </>
          )}
        </div>
      </div>

      {/* Conditional Logic */}
      <div className="space-y-3">
        <Label>Conditional Logic (Optional)</Label>
        <div className="p-3 bg-gray-100 rounded-lg text-sm text-gray-600">
          <p>Coming soon: Show this question only if certain conditions are met</p>
        </div>
      </div>
    </div>
  )
}

export default QuestionBuilder