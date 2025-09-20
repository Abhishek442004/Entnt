import { arrayMove } from '@dnd-kit/sortable'

export function reorderArray(array, activeId, overId) {
  const oldIndex = array.findIndex(item => item.id === activeId)
  const newIndex = array.findIndex(item => item.id === overId)
  
  if (oldIndex === -1 || newIndex === -1) return array
  
  return arrayMove(array, oldIndex, newIndex)
}

export function moveItemBetweenArrays(sourceArray, targetArray, activeId, overId, overContainer) {
  const activeIndex = sourceArray.findIndex(item => item.id === activeId)
  const overIndex = targetArray.findIndex(item => item.id === overId)
  
  if (activeIndex === -1) return { sourceArray, targetArray }
  
  const activeItem = sourceArray[activeIndex]
  const newSourceArray = sourceArray.filter(item => item.id !== activeId)
  
  let newTargetArray
  if (overIndex >= 0) {
    newTargetArray = [
      ...targetArray.slice(0, overIndex),
      { ...activeItem, stage: overContainer },
      ...targetArray.slice(overIndex)
    ]
  } else {
    newTargetArray = [...targetArray, { ...activeItem, stage: overContainer }]
  }
  
  return {
    sourceArray: newSourceArray,
    targetArray: newTargetArray
  }
}

export function calculateNewOrder(array, activeId, overId) {
  const activeIndex = array.findIndex(item => item.id === activeId)
  const overIndex = array.findIndex(item => item.id === overId)
  
  if (activeIndex === -1 || overIndex === -1) return null
  
  const activeItem = array[activeIndex]
  const overItem = array[overIndex]
  
  // Calculate new order based on position
  let newOrder
  if (activeIndex < overIndex) {
    // Moving down
    newOrder = overItem.order + 1
  } else {
    // Moving up
    newOrder = overItem.order
  }
  
  return {
    fromOrder: activeItem.order,
    toOrder: newOrder,
    itemId: activeId
  }
}

export function updateOrdersAfterReorder(array, fromOrder, toOrder) {
  return array.map(item => {
    if (fromOrder < toOrder) {
      // Moving down - decrease order of items in between
      if (item.order > fromOrder && item.order <= toOrder) {
        return { ...item, order: item.order - 1 }
      }
    } else {
      // Moving up - increase order of items in between
      if (item.order >= toOrder && item.order < fromOrder) {
        return { ...item, order: item.order + 1 }
      }
    }
    return item
  })
}

export function getDragOverlay(activeItem, type) {
  const baseStyles = {
    transform: 'rotate(5deg)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
    opacity: 0.9,
    cursor: 'grabbing'
  }
  
  switch (type) {
    case 'job':
      return {
        ...baseStyles,
        backgroundColor: 'white',
        border: '2px solid #3b82f6',
        borderRadius: '8px',
        padding: '16px'
      }
    case 'candidate':
      return {
        ...baseStyles,
        backgroundColor: 'white',
        border: '2px solid #3b82f6',
        borderRadius: '8px',
        padding: '12px'
      }
    case 'question':
      return {
        ...baseStyles,
        backgroundColor: 'white',
        border: '2px solid #3b82f6',
        borderRadius: '8px',
        padding: '16px'
      }
    default:
      return baseStyles
  }
}

export function getDropIndicatorStyles(isOver, canDrop) {
  if (!isOver) return {}
  
  return {
    border: canDrop ? '2px dashed #3b82f6' : '2px dashed #ef4444',
    backgroundColor: canDrop ? 'rgba(59, 130, 246, 0.05)' : 'rgba(239, 68, 68, 0.05)',
    borderRadius: '8px'
  }
}

export function createDragEndHandler(onReorder, onMove) {
  return (event) => {
    const { active, over } = event
    
    if (!over) return
    
    const activeContainer = active.data.current?.sortable?.containerId
    const overContainer = over.data.current?.sortable?.containerId || over.id
    
    // Same container reorder
    if (activeContainer === overContainer && onReorder) {
      if (active.id !== over.id) {
        onReorder(active.id, over.id)
      }
    }
    
    // Different container move
    if (activeContainer !== overContainer && onMove) {
      onMove(active.id, overContainer, over.id)
    }
  }
}

export function createDragOverHandler(setActiveId) {
  return (event) => {
    const { active, over } = event
    
    if (!over) return
    
    const activeContainer = active.data.current?.sortable?.containerId
    const overContainer = over.data.current?.sortable?.containerId || over.id
    
    if (activeContainer !== overContainer) {
      setActiveId(active.id)
    }
  }
}

export function optimisticReorder(items, activeId, overId) {
  const activeIndex = items.findIndex(item => item.id === activeId)
  const overIndex = items.findIndex(item => item.id === overId)
  
  if (activeIndex === -1 || overIndex === -1) return items
  
  return arrayMove(items, activeIndex, overIndex).map((item, index) => ({
    ...item,
    order: index
  }))
}

export function rollbackReorder(items, originalOrder) {
  return items.sort((a, b) => {
    const aOrder = originalOrder.find(item => item.id === a.id)?.order || 0
    const bOrder = originalOrder.find(item => item.id === b.id)?.order || 0
    return aOrder - bOrder
  })
}