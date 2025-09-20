import { useState } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  horizontalListSortingStrategy
} from '@dnd-kit/sortable'
import { createDragEndHandler, createDragOverHandler } from '../utils/dragDropUtils'

export function useDragAndDrop(items = [], onReorder, onMove, options = {}) {
  const [activeId, setActiveId] = useState(null)
  const [activeItem, setActiveItem] = useState(null)

  const {
    strategy = verticalListSortingStrategy,
    activationConstraint = { distance: 5 }
  } = options

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  const handleDragStart = (event) => {
    const { active } = event
    setActiveId(active.id)
    
    const item = items.find(item => item.id === active.id)
    setActiveItem(item)
  }

  const handleDragOver = createDragOverHandler((id) => {
    // Only update activeId for cross-container moves
    if (onMove) {
      setActiveId(id)
    }
  })

  const handleDragEnd = createDragEndHandler(onReorder, onMove)

  const handleDragCancel = () => {
    setActiveId(null)
    setActiveItem(null)
  }

  const resetDragState = () => {
    setActiveId(null)
    setActiveItem(null)
  }

  return {
    sensors,
    activeId,
    activeItem,
    strategy,
    handlers: {
      onDragStart: handleDragStart,
      onDragOver: handleDragOver,
      onDragEnd: (event) => {
        handleDragEnd(event)
        resetDragState()
      },
      onDragCancel: handleDragCancel
    },
    components: {
      DndContext,
      DragOverlay,
      SortableContext
    }
  }
}

// Specialized hook for job reordering
export function useJobDragAndDrop(jobs = [], onReorder) {
  const dragAndDrop = useDragAndDrop(jobs, onReorder, null, {
    strategy: verticalListSortingStrategy
  })

  return {
    ...dragAndDrop,
    jobIds: jobs.map(job => job.id)
  }
}

// Specialized hook for candidate kanban
export function useCandidateKanban(kanbanData = {}, onMoveCandidate) {
  const [activeId, setActiveId] = useState(null)
  const [activeCandidate, setActiveCandidate] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 }
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  )

  const handleDragStart = (event) => {
    const { active } = event
    setActiveId(active.id)
    
    // Find the candidate in any stage
    let foundCandidate = null
    Object.values(kanbanData).forEach(candidates => {
      const candidate = candidates.find(c => c.id === active.id)
      if (candidate) {
        foundCandidate = candidate
      }
    })
    
    setActiveCandidate(foundCandidate)
  }

  const handleDragOver = (event) => {
    const { active, over } = event
    if (!over) return

    const activeContainer = active.data.current?.sortable?.containerId || active.data.current?.containerId
    const overContainer = over.data.current?.sortable?.containerId || over.data.current?.containerId || over.id

    if (activeContainer !== overContainer) {
      setActiveId(active.id)
    }
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    
    if (!over) {
      resetDragState()
      return
    }

    const activeContainer = active.data.current?.sortable?.containerId || active.data.current?.containerId
    const overContainer = over.data.current?.sortable?.containerId || over.data.current?.containerId || over.id

    // Moving to different stage
    if (activeContainer !== overContainer && onMoveCandidate) {
      onMoveCandidate(active.id, overContainer)
    }

    resetDragState()
  }

  const resetDragState = () => {
    setActiveId(null)
    setActiveCandidate(null)
  }

  return {
    sensors,
    activeId,
    activeCandidate,
    handlers: {
      onDragStart: handleDragStart,
      onDragOver: handleDragOver,
      onDragEnd: handleDragEnd,
      onDragCancel: resetDragState
    },
    components: {
      DndContext,
      DragOverlay,
      SortableContext
    }
  }
}

// Hook for assessment question reordering
export function useQuestionDragAndDrop(questions = [], onReorder) {
  const dragAndDrop = useDragAndDrop(questions, onReorder, null, {
    strategy: verticalListSortingStrategy
  })

  return {
    ...dragAndDrop,
    questionIds: questions.map(question => question.id)
  }
}

// Custom hook for optimistic updates with rollback
export function useOptimisticDragAndDrop(items = [], onReorder, onMove) {
  const [optimisticItems, setOptimisticItems] = useState(items)
  const [originalItems, setOriginalItems] = useState(items)

  const handleOptimisticReorder = async (activeId, overId) => {
    // Store original state for potential rollback
    setOriginalItems([...optimisticItems])
    
    // Optimistic update
    const activeIndex = optimisticItems.findIndex(item => item.id === activeId)
    const overIndex = optimisticItems.findIndex(item => item.id === overId)
    
    if (activeIndex !== -1 && overIndex !== -1) {
      const newItems = arrayMove(optimisticItems, activeIndex, overIndex)
      setOptimisticItems(newItems)
    }

    try {
      // Attempt actual update
      if (onReorder) {
        await onReorder(activeId, overId)
      }
    } catch (error) {
      // Rollback on failure
      setOptimisticItems(originalItems)
      throw error
    }
  }

  const handleOptimisticMove = async (candidateId, newStage) => {
    // Store original state
    setOriginalItems([...optimisticItems])

    try {
      // Attempt the move
      if (onMove) {
        await onMove(candidateId, newStage)
      }
    } catch (error) {
      // Rollback on failure
      setOptimisticItems(originalItems)
      throw error
    }
  }

  const dragAndDrop = useDragAndDrop(
    optimisticItems,
    handleOptimisticReorder,
    handleOptimisticMove
  )

  return {
    ...dragAndDrop,
    items: optimisticItems,
    setItems: setOptimisticItems,
    rollback: () => setOptimisticItems(originalItems)
  }
}