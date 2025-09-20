import { useVirtualizer } from '@tanstack/react-virtual'
import { useRef, useMemo } from 'react'

export function useVirtualization(items = [], options = {}) {
  const parentRef = useRef(null)
  
  const {
    estimateSize = 60,
    overscan = 5,
    getItemKey,
    ...restOptions
  } = options

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => estimateSize,
    overscan,
    getItemKey: getItemKey ? (index) => getItemKey(items[index], index) : undefined,
    ...restOptions
  })

  const virtualItems = virtualizer.getVirtualItems()

  const totalSize = virtualizer.getTotalSize()

  const visibleItems = useMemo(() => {
    return virtualItems.map(virtualRow => ({
      ...virtualRow,
      item: items[virtualRow.index]
    }))
  }, [virtualItems, items])

  return {
    parentRef,
    virtualizer,
    virtualItems,
    visibleItems,
    totalSize,
    scrollToIndex: virtualizer.scrollToIndex,
    scrollToOffset: virtualizer.scrollToOffset
  }
}

// Hook specifically for candidate list virtualization
export function useCandidateVirtualization(candidates = [], searchTerm = '') {
  const filteredCandidates = useMemo(() => {
    if (!searchTerm) return candidates
    
    return candidates.filter(candidate =>
      candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      candidate.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [candidates, searchTerm])

  const virtualization = useVirtualization(filteredCandidates, {
    estimateSize: 80, // Height of each candidate card
    overscan: 10,
    getItemKey: (candidate) => candidate.id
  })

  return {
    ...virtualization,
    filteredCandidates,
    totalCount: filteredCandidates.length
  }
}

// Hook for dynamic height virtualization
export function useDynamicVirtualization(items = [], options = {}) {
  const parentRef = useRef(null)
  const rowHeights = useRef({})
  
  const {
    estimateSize = 60,
    overscan = 5,
    getItemKey,
    ...restOptions
  } = options

  const setRowHeight = (index, height) => {
    rowHeights.current[index] = height
  }

  const getRowHeight = (index) => {
    return rowHeights.current[index] || estimateSize
  }

  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: getRowHeight,
    overscan,
    getItemKey: getItemKey ? (index) => getItemKey(items[index], index) : undefined,
    ...restOptions
  })

  const virtualItems = virtualizer.getVirtualItems()

  const visibleItems = useMemo(() => {
    return virtualItems.map(virtualRow => ({
      ...virtualRow,
      item: items[virtualRow.index]
    }))
  }, [virtualItems, items])

  return {
    parentRef,
    virtualizer,
    virtualItems,
    visibleItems,
    totalSize: virtualizer.getTotalSize(),
    setRowHeight,
    scrollToIndex: virtualizer.scrollToIndex,
    scrollToOffset: virtualizer.scrollToOffset
  }
}