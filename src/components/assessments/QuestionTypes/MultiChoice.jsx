import { motion } from 'framer-motion'
import { Checkbox } from '../../ui/checkbox'
import { Label } from '../../ui/label'
import { Alert, AlertDescription } from '../../ui/alert'
import { AlertCircle } from 'lucide-react'
import { cn } from '../../../lib/utils'

function MultiChoice({ question, value = [], onChange, error }) {
  const handleOptionChange = (optionValue, checked) => {
    let newValue = [...(value || [])]
    
    if (checked) {
      if (!newValue.includes(optionValue)) {
        newValue.push(optionValue)
      }
    } else {
      newValue = newValue.filter(v => v !== optionValue)
    }
    
    onChange(newValue)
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
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.15 }
    }
  }

  if (!question.options || question.options.length === 0) {
    return (
      <Alert className="border-amber-200 bg-amber-50">
        <AlertCircle className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-amber-800">
          No options configured for this question.
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="space-y-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {question.options.map((option, index) => {
          const isChecked = (value || []).includes(option.value)
          
          return (
            <motion.div key={option.id} variants={itemVariants}>
              <div className={cn(
                'flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all duration-150',
                isChecked 
                  ? 'border-blue-300 bg-blue-50' 
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
                error && 'border-red-300'
              )}>
                <Checkbox
                  id={`${question.id}-${option.id}`}
                  checked={isChecked}
                  onCheckedChange={(checked) => handleOptionChange(option.value, checked)}
                  className="text-blue-600 border-2"
                />
                <Label 
                  htmlFor={`${question.id}-${option.id}`}
                  className="flex-1 cursor-pointer font-medium text-gray-900"
                >
                  {option.label}
                </Label>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Selection count */}
      {value && value.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="text-sm text-gray-600"
        >
          {value.length} option{value.length !== 1 ? 's' : ''} selected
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
    </div>
  )
}

export default MultiChoice