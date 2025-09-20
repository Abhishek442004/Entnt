import { useState, useCallback, useRef } from 'react'
import { toast } from 'sonner'

export function useOptimisticUpdates(initialData = [], options = {}) {
  const [data, setData] = useState(initialData)
  const [isUpdating, setIsUpdating] = useState(false)
  const previousDataRef = useRef(initialData)

  const {
    onSuccess = () => {},
    onError = (error) => toast.error(error.message),
    rollbackDelay = 0
  } = options

  // Store current data as previous data before optimistic update
  const storeSnapshot = useCallback(() => {
    previousDataRef.current = [...data]
  }, [data])

  // Rollback to previous data state
  const rollback = useCallback(() => {
    setData([...previousDataRef.current])
  }, [])

  // Optimistic update with automatic rollback on error
  const optimisticUpdate = useCallback(async (
    optimisticData,
    asyncOperation,
    customRollback = null
  ) => {
    storeSnapshot()
    setIsUpdating(true)
    
    // Apply optimistic update
    setData(optimisticData)

    try {
      // Perform async operation
      const result = await asyncOperation()
      
      // Update with actual result if provided
      if (result) {
        setData(result)
      }
      
      onSuccess(result)
      return result
    } catch (error) {
      // Rollback optimistic changes
      if (rollbackDelay > 0) {
        setTimeout(() => {
          if (customRollback) {
            customRollback()
          } else {
            rollback()
          }
        }, rollbackDelay)
      } else {
        if (customRollback) {
          customRollback()
        } else {
          rollback()
        }
      }
      
      onError(error)
      throw error
    } finally {
      setIsUpdating(false)
    }
  }, [data, storeSnapshot, rollback, onSuccess, onError, rollbackDelay])

  // Optimistic add operation
  const optimisticAdd = useCallback(async (newItem, asyncAdd) => {
    const optimisticData = [...data, newItem]
    return optimisticUpdate(optimisticData, asyncAdd)
  }, [data, optimisticUpdate])

  // Optimistic update operation
  const optimisticEdit = useCallback(async (itemId, updates, asyncEdit) => {
    const optimisticData = data.map(item => 
      item.id === itemId ? { ...item, ...updates } : item
    )
    return optimisticUpdate(optimisticData, asyncEdit)
  }, [data, optimisticUpdate])

  // Optimistic delete operation
  const optimisticDelete = useCallback(async (itemId, asyncDelete) => {
    const optimisticData = data.filter(item => item.id !== itemId)
    return optimisticUpdate(optimisticData, asyncDelete)
  }, [data, optimisticUpdate])

  // Optimistic reorder operation
  const optimisticReorder = useCallback(async (fromIndex, toIndex, asyncReorder) => {
    const optimisticData = [...data]
    const [removed] = optimisticData.splice(fromIndex, 1)
    optimisticData.splice(toIndex, 0, removed)
    
    return optimisticUpdate(optimisticData, asyncReorder)
  }, [data, optimisticUpdate])

  return {
    data,
    setData,
    isUpdating,
    storeSnapshot,
    rollback,
    optimisticUpdate,
    optimisticAdd,
    optimisticEdit,
    optimisticDelete,
    optimisticReorder
  }
}

// Specialized hook for job reordering with optimistic updates
export function useOptimisticJobReorder(jobs, reorderFunction) {
  const {
    data: optimisticJobs,
    optimisticReorder,
    isUpdating,
    rollback
  } = useOptimisticUpdates(jobs)

  const reorderJobs = useCallback(async (activeId, overId) => {
    const activeIndex = optimisticJobs.findIndex(job => job.id === activeId)
    const overIndex = optimisticJobs.findIndex(job => job.id === overId)
    
    if (activeIndex === -1 || overIndex === -1) return
    
    return optimisticReorder(
      activeIndex,
      overIndex,
      () => reorderFunction(activeId, overId)
    )
  }, [optimisticJobs, optimisticReorder, reorderFunction])

  return {
    jobs: optimisticJobs,
    reorderJobs,
    isReordering: isUpdating,
    rollback
  }
}

// Specialized hook for candidate stage updates with optimistic updates
export function useOptimisticCandidateMove(candidates, moveFunction) {
  const {
    data: optimisticCandidates,
    optimisticEdit,
    isUpdating
  } = useOptimisticUpdates(candidates)

  const moveCandidate = useCallback(async (candidateId, newStage) => {
    return optimisticEdit(
      candidateId,
      { stage: newStage },
      () => moveFunction(candidateId, newStage)
    )
  }, [optimisticEdit, moveFunction])

  return {
    candidates: optimisticCandidates,
    moveCandidate,
    isMoving: isUpdating
  }
}

// Hook for optimistic list operations with undo functionality
export function useOptimisticList(initialData = [], options = {}) {
  const [undoStack, setUndoStack] = useState([])
  const [redoStack, setRedoStack] = useState([])
  
  const optimisticUpdates = useOptimisticUpdates(initialData, {
    ...options,
    onSuccess: (result) => {
      // Clear redo stack on successful operation
      setRedoStack([])
      options.onSuccess?.(result)
    }
  })

  const { data, setData } = optimisticUpdates

  // Push current state to undo stack before making changes
  const pushToUndoStack = useCallback(() => {
    setUndoStack(prev => [...prev.slice(-9), [...data]]) // Keep last 10 states
  }, [data])

  // Undo last operation
  const undo = useCallback(() => {
    if (undoStack.length === 0) return
    
    const previousState = undoStack[undoStack.length - 1]
    const newUndoStack = undoStack.slice(0, -1)
    
    setRedoStack(prev => [...prev, [...data]])
    setUndoStack(newUndoStack)
    setData(previousState)
  }, [undoStack, data, setData])

  // Redo last undone operation
  const redo = useCallback(() => {
    if (redoStack.length === 0) return
    
    const nextState = redoStack[redoStack.length - 1]
    const newRedoStack = redoStack.slice(0, -1)
    
    setUndoStack(prev => [...prev, [...data]])
    setRedoStack(newRedoStack)
    setData(nextState)
  }, [redoStack, data, setData])

  // Enhanced operations that support undo/redo
  const optimisticAddWithUndo = useCallback(async (newItem, asyncAdd) => {
    pushToUndoStack()
    return optimisticUpdates.optimisticAdd(newItem, asyncAdd)
  }, [pushToUndoStack, optimisticUpdates.optimisticAdd])

  const optimisticEditWithUndo = useCallback(async (itemId, updates, asyncEdit) => {
    pushToUndoStack()
    return optimisticUpdates.optimisticEdit(itemId, updates, asyncEdit)
  }, [pushToUndoStack, optimisticUpdates.optimisticEdit])

  const optimisticDeleteWithUndo = useCallback(async (itemId, asyncDelete) => {
    pushToUndoStack()
    return optimisticUpdates.optimisticDelete(itemId, asyncDelete)
  }, [pushToUndoStack, optimisticUpdates.optimisticDelete])

  const optimisticReorderWithUndo = useCallback(async (fromIndex, toIndex, asyncReorder) => {
    pushToUndoStack()
    return optimisticUpdates.optimisticReorder(fromIndex, toIndex, asyncReorder)
  }, [pushToUndoStack, optimisticUpdates.optimisticReorder])

  return {
    ...optimisticUpdates,
    
    // Undo/Redo functionality
    undo,
    redo,
    canUndo: undoStack.length > 0,
    canRedo: redoStack.length > 0,
    
    // Enhanced operations with undo support
    optimisticAdd: optimisticAddWithUndo,
    optimisticEdit: optimisticEditWithUndo,
    optimisticDelete: optimisticDeleteWithUndo,
    optimisticReorder: optimisticReorderWithUndo
  }
}