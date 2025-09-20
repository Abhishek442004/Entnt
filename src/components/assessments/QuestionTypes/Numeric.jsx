import { motion } from 'framer-motion'
import { Input } from '../../ui/input'
import { Alert, AlertDescription } from '../../ui/alert'
import { AlertCircle } from 'lucide-react'
import { cn } from '../../../lib/utils'

function Numeric({ question, value = '', onChange, error }) {
  const handleChange = (e) => {
    const newValue = e.target.value
    onChange(newValue)
  }

  const validation = question.validation || {}
  const { min, max } = validation

  // Parse current value for validation display
  const numericValue = value ? parseFloat(value) : null
  const isValidNumber = !isNaN(numericValue)
  const isInRange = isValidNumber && 
    (min === undefined || numericValue >= min) && 
    (max === undefined || numericValue <= max)

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
      className="space-y-3"
    >
      <div className="relative">
        <Input
          type="number"
          value={value || ''}
          onChange={handleChange}
          placeholder="Enter a number..."
          min={min}
          max={max}
          step="any"
          className={cn(
            'w-full text-base',
            error && 'border-red-300 focus:border-red-500',
            value && !isValidNumber && 'border-red-300',
            value && isValidNumber && !isInRange && 'border-amber-300'
          )}
        />
        
        {/* Range indicator */}
        {(min !== undefined || max !== undefined) && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">
            {min !== undefined && max !== undefined 
              ? `${min}-${max}`
              : min !== undefined 
                ? `≥${min}`
                : `≤${max}`
            }
          </div>
        )}
      </div>

      {/* Validation feedback */}
      <div className="flex items-center justify-between">
        {value && isValidNumber && (
          <div className={cn(
            'text-sm',
            isInRange ? 'text-green-600' : 'text-amber-600'
          )}>
            {isInRange ? (
              <span className="flex items-center">
                ✓ Valid number
              </span>
            ) : (
              <span>
                {numericValue < min ? `Too low (min: ${min})` : 
                 numericValue > max ? `Too high (max: ${max})` : 
                 'Out of range'}
              </span>
            )}
          </div>
        )}

        {/* Range hint */}
        {!error && (min !== undefined || max !== undefined) && (
          <div className="text-xs text-gray-400">
            {min !== undefined && max !== undefined 
              ? `Range: ${min} to ${max}`
              : min !== undefined 
                ? `Minimum: ${min}`
                : `Maximum: ${max}`
            }
          </div>
        )}
      </div>

      {/* Common number formats helper */}
      {!value && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.3 }}
          className="text-xs text-gray-400 bg-gray-50 p-3 rounded-lg"
        >
          💡 You can enter whole numbers (e.g., 42) or decimals (e.g., 3.14)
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

export default Numeric