import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { cn } from '../../lib/utils'

function LoadingSpinner({ 
  size = 'md', 
  text = 'Loading...', 
  fullScreen = true,
  className = '' 
}) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  }

  const containerClasses = fullScreen
    ? 'fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50'
    : 'flex items-center justify-center p-8'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.15 }}
      className={cn(containerClasses, className)}
    >
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="flex justify-center mb-4"
        >
          <Loader2 className={cn('text-blue-600', sizeClasses[size])} />
        </motion.div>
        
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.15 }}
            className="text-sm text-gray-600 font-medium"
          >
            {text}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}

// Inline spinner for buttons or small spaces
export function InlineSpinner({ size = 'sm', className = '' }) {
  const sizeClasses = {
    xs: 'h-3 w-3',
    sm: 'h-4 w-4',
    md: 'h-5 w-5'
  }

  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear'
      }}
    >
      <Loader2 className={cn('text-current', sizeClasses[size], className)} />
    </motion.div>
  )
}

// Skeleton loader for cards
export function SkeletonCard({ className = '' }) {
  return (
    <div className={cn('bg-white rounded-lg border p-6', className)}>
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2 mb-3"></div>
        <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-5/6"></div>
      </div>
    </div>
  )
}

// Skeleton loader for list items
export function SkeletonListItem({ className = '' }) {
  return (
    <div className={cn('flex items-center space-x-4 p-4 bg-white', className)}>
      <div className="animate-pulse flex items-center space-x-4 w-full">
        <div className="rounded-full bg-gray-200 h-10 w-10"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    </div>
  )
}

// Skeleton loader for table rows
export function SkeletonTable({ rows = 5, columns = 4, className = '' }) {
  return (
    <div className={cn('bg-white rounded-lg border overflow-hidden', className)}>
      {/* Table header */}
      <div className="bg-gray-50 p-4">
        <div className="flex space-x-4">
          {Array.from({ length: columns }).map((_, i) => (
            <div key={`header-${i}`} className="flex-1">
              <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Table rows */}
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={`row-${rowIndex}`} className="p-4 border-t">
          <div className="flex space-x-4 animate-pulse">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div key={`row-${rowIndex}-col-${colIndex}`} className="flex-1">
                <div className="h-4 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// Page loading component
export function PageLoading({ title = 'Loading page...' }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="flex justify-center mb-6"
        >
          <Loader2 className="h-12 w-12 text-blue-600" />
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.2 }}
          className="text-xl font-semibold text-gray-900 mb-2"
        >
          {title}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.2 }}
          className="text-gray-600"
        >
          Please wait while we load your content
        </motion.p>
      </div>
    </div>
  )
}

export default LoadingSpinner