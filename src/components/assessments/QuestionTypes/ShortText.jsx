import { motion } from 'framer-motion'
import { useState } from 'react'
import { Input } from '../../ui/input'
import { Alert, AlertDescription } from '../../ui/alert'
import { AlertCircle } from 'lucide-react'
import { cn } from '../../../lib/utils'

function ShortText({ question, value = '', onChange, error }) {
  const [charCount, setCharCount] = useState(value?.length || 0)
  
  const handleChange = (e) => {
    const newValue = e.target.value
    setCharCount(newValue.length)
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
      <Input
        type="text"
        value={value || ''}
        onChange={handleChange}
        placeholder="Enter your answer..."
        className={cn(
          'w-full text-base',
          error && 'border-red-300 focus:border-red-500',
          isOverLimit && 'border-red-300'
        )}
        maxLength={maxLength}
      />

      <div className="flex items-center justify-between">
        {/* Character count */}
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

export default ShortText