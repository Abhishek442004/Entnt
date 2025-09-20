import { useState, useMemo } from 'react'
import { PAGINATION_SIZES, DEFAULT_PAGE_SIZE } from '../utils/constants'

export function usePagination(initialPage = 1, initialPageSize = DEFAULT_PAGE_SIZE) {
  const [page, setPage] = useState(initialPage)
  const [pageSize, setPageSize] = useState(initialPageSize)

  const paginationInfo = useMemo(() => ({
    page,
    pageSize,
    offset: (page - 1) * pageSize,
    limit: pageSize
  }), [page, pageSize])

  const goToPage = (newPage) => {
    setPage(Math.max(1, newPage))
  }

  const nextPage = () => {
    setPage(prev => prev + 1)
  }

  const prevPage = () => {
    setPage(prev => Math.max(1, prev - 1))
  }

  const goToFirstPage = () => {
    setPage(1)
  }

  const goToLastPage = (totalPages) => {
    setPage(totalPages)
  }

  const changePageSize = (newPageSize) => {
    setPageSize(newPageSize)
    setPage(1) // Reset to first page when changing page size
  }

  const reset = () => {
    setPage(initialPage)
    setPageSize(initialPageSize)
  }

  return {
    page,
    pageSize,
    ...paginationInfo,
    goToPage,
    nextPage,
    prevPage,
    goToFirstPage,
    goToLastPage,
    changePageSize,
    reset,
    pageSizes: PAGINATION_SIZES
  }
}

export function usePaginatedData(data = [], page = 1, pageSize = DEFAULT_PAGE_SIZE) {
  return useMemo(() => {
    const startIndex = (page - 1) * pageSize
    const endIndex = startIndex + pageSize
    
    return {
      data: data.slice(startIndex, endIndex),
      pagination: {
        page,
        pageSize,
        total: data.length,
        totalPages: Math.ceil(data.length / pageSize),
        startIndex: startIndex + 1,
        endIndex: Math.min(endIndex, data.length),
        hasNext: endIndex < data.length,
        hasPrev: page > 1
      }
    }
  }, [data, page, pageSize])
}