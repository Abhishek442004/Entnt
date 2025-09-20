import { forwardRef } from 'react'
import { cn } from '../../lib/utils'

const VirtualizedList = forwardRef(({ 
  children, 
  height, 
  totalSize, 
  className = '',
  ...props 
}, ref) => {
  return (
    <div
      ref={ref}
      className={cn('overflow-auto', className)}
      style={{ height }}
      {...props}
    >
      <div
        style={{
          height: `${totalSize}px`,
          width: '100%',
          position: 'relative',
        }}
      >
        {children}
      </div>
    </div>
  )
})

VirtualizedList.displayName = 'VirtualizedList'

export default VirtualizedList