import { motion } from 'framer-motion'
import { useState } from 'react'
import { Textarea } from '../../ui/textarea'
import { Alert, AlertDescription } from '../../ui/alert'
import { AlertCircle } from 'lucide-react'
import { cn } from '../../../lib/utils'

function LongText({ question, value = '', onChange, error }) {
  const [charCount, setCharCount] = useState(value?.length || 0)
  const [wordCount, setWordCount] = useState(
    value ? value.trim().split(/\s+/).filter(word => word.length > 0).length : 0
  )
  
  const handleChange = (e) => {
    const newValue = e.target.value
    setCharCount(newValue.length)
    
    // Calculate word count
    const words = newValue.trim().split(/\s+/).filter(word => word.length > 0)
    setWordCount(newValue.trim() === '' ? 0 : words.length)
    
    onChange(newValue)
  }

  const validation = question.validation || {}
  const { minLength, maxLength } = validation

  // Character count display
  const showCharCount = maxLength || minLength
  const isOverLimit = maxLength && charCount > maxLength
  const isUnderLimit = minLength && charCount < minLength

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
      className="space-y-3"
    >
      <Textarea
        value={value || ''}
        onChange={handleChange}
        placeholder="Enter your detailed response..."
        rows={6}
        className={cn(
          'w-full text-base resize-y min-h-[120px]',
          error && 'border-red-300 focus:border-red-500',
          isOverLimit && 'border-red-300'
        )}
        maxLength={maxLength}
      />

      <div className="flex items-center justify-between">
        {/* Word and character count */}
        <div className="flex items-center space-x-4">
          <div className="text-sm text-gray-500">
            {wordCount} word{wordCount !== 1 ? 's' : ''}
          </div>
          
          {showCharCount && (
            <div className={cn(
              'text-sm',
              isOverLimit ? 'text-red-600' : 
              isUnderLimit ? 'text-amber-600' : 
              'text-gray-500'
            )}>
              {charCount}
              {maxLength && ` / ${maxLength}`} characters
              {minLength && charCount < minLength && (
                <span className="ml-2 text-amber-600">
                  (minimum {minLength})
                </span>
              )}
            </div>
          )}
        </div>

        {/* Validation hints */}
        {!error && validation && (
          <div className="text-xs text-gray-400">
            {minLength && maxLength 
              ? `${minLength}-${maxLength} characters`
              : minLength 
                ? `At least ${minLength} characters`
                : maxLength
                  ? `Up to ${maxLength} characters`
                  : null
            }
          </div>
        )}
      </div>

      {/* Writing tips */}
      {!value && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="text-xs text-gray-400 bg-gray-50 p-3 rounded-lg"
        >
          💡 Tip: Take your time to provide a detailed and thoughtful response. 
          You can use bullet points or paragraphs to organize your answer.
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
        >
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              {error}
            </AlertDescription>
          </Alert>
        </motion.div>
      )}
    </motion.div>
  )
}

export default LongText