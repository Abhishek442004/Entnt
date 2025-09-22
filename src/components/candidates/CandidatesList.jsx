// import { motion } from 'framer-motion'
// import { Users } from 'lucide-react'
// import VirtualizedList from './VirtualizedList'
// import CandidateCard from './CandidateCard'
// import JobPagination from '../jobs/JobPagination'
// import { SkeletonListItem } from '../common/LoadingSpinner'
// import { useRef, useState, useEffect, useMemo } from 'react'

// function CandidatesList({ candidates = [], pagination, loading, searchTerm = '' }) {
//   const parentRef = useRef(null)
//   const [scrollTop, setScrollTop] = useState(0)

//   // Height of each card (px) – adjust based on your card layout
//   const rowHeight = 80

//   // Filter candidates
//   const filteredCandidates = useMemo(() => {
//     if (!searchTerm) return candidates
//     return candidates.filter(c =>
//       c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       c.email.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   }, [candidates, searchTerm])

//   const totalCount = filteredCandidates.length
//   const totalSize = totalCount * rowHeight

//   // Determine which candidates are visible in viewport
//   const viewportHeight = parentRef.current?.clientHeight || 600
//   const overscan = 5
//   const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan)
//   const endIndex = Math.min(
//     totalCount - 1,
//     Math.floor((scrollTop + viewportHeight) / rowHeight) + overscan
//   )

//   const visibleItems = filteredCandidates
//     .slice(startIndex, endIndex + 1)
//     .map((item, index) => ({
//       item,
//       size: rowHeight,
//       start: (startIndex + index) * rowHeight,
//     }))

//   // Scroll listener
//   useEffect(() => {
//     const container = parentRef.current
//     if (!container) return
//     const handleScroll = () => setScrollTop(container.scrollTop)
//     container.addEventListener('scroll', handleScroll)
//     return () => container.removeEventListener('scroll', handleScroll)
//   }, [])

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.03 } }
//   }

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.15 } }
//   }

//   // Loading state
//   if (loading && candidates.length === 0) {
//     return (
//       <div className="space-y-4">
//         {Array.from({ length: 8 }).map((_, i) => (
//           <SkeletonListItem key={`candidates-skeleton-${i}`} />
//         ))}
//       </div>
//     )
//   }

//   // Empty state
//   if (filteredCandidates.length === 0) {
//     return (
//       <motion.div
//         initial={{ opacity: 0, scale: 0.95 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.15 }}
//         className="text-center py-16"
//       >
//         <Users className="h-16 w-16 text-gray-300 mx-auto mb-6" />
//         <h3 className="text-xl font-semibold text-gray-900 mb-2">
//           {searchTerm ? 'No candidates found' : 'No candidates yet'}
//         </h3>
//         <p className="text-gray-600 mb-6">
//           {searchTerm 
//             ? `No candidates match your search "${searchTerm}". Try adjusting your search terms.`
//             : 'Add your first candidate to get started with the hiring process.'
//           }
//         </p>
//       </motion.div>
//     )
//   }

//   return (
//     <div className="space-y-6 relative">
//       {/* Search Results Info */}
//       {searchTerm && (
//         <motion.div
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.15 }}
//           className="bg-blue-50 border border-blue-200 rounded-lg p-4"
//         >
//           <p className="text-blue-800">
//             Found <span className="font-semibold">{totalCount}</span> candidates matching "{searchTerm}"
//           </p>
//         </motion.div>
//       )}

//       {/* Virtualized List */}
//       <motion.div
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//         className="bg-white rounded-lg border"
//       >
//         <VirtualizedList
//           ref={parentRef}
//           height={600}
//           totalSize={totalSize}
//           className="virtual-container"
//         >
//           {visibleItems.map((virtualItem) => (
//             <motion.div
//               key={virtualItem.item.id}
//               variants={itemVariants}
//               style={{
//                 position: 'absolute',
//                 top: 0,
//                 left: 0,
//                 width: '100%',
//                 height: `${virtualItem.size}px`,
//                 transform: `translateY(${virtualItem.start}px)`,
//               }}
//               className="virtual-item"
//             >
//               <div className="p-4 border-b border-gray-100 last:border-b-0">
//                 <CandidateCard 
//                   candidate={virtualItem.item} 
//                   searchTerm={searchTerm}
//                 />
//               </div>
//             </motion.div>
//           ))}
//         </VirtualizedList>
//       </motion.div>

//       {/* Pagination */}
//       {!searchTerm && pagination && pagination.totalPages > 1 && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2, duration: 0.15 }}
//         >
//           <JobPagination pagination={pagination} />
//         </motion.div>
//       )}

//       {/* Loading overlay */}
//       {loading && candidates.length > 0 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center"
//         >
//           <div className="bg-white rounded-lg shadow-lg p-4 flex items-center space-x-3">
//             <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
//             <span className="text-sm font-medium text-gray-700">Updating...</span>
//           </div>
//         </motion.div>
//       )}
//     </div>
//   )
// }

// export default CandidatesList



















// import { motion } from 'framer-motion'
// import { Users } from 'lucide-react'
// import VirtualizedList from './VirtualizedList'
// import CandidateCard from './CandidateCard'
// import JobPagination from '../jobs/JobPagination'
// import { SkeletonListItem } from '../common/LoadingSpinner'
// import { useRef, useState, useEffect, useMemo } from 'react'

// function CandidatesList({ candidates = [], pagination, loading, searchTerm = '' }) {
//   const parentRef = useRef(null)
//   const [scrollTop, setScrollTop] = useState(0)
//   const [rowHeight, setRowHeight] = useState(100) // default guess

//   const firstItemRef = useRef(null)

//   // Measure first CandidateCard height dynamically
//   useEffect(() => {
//     if (firstItemRef.current) {
//       setRowHeight(firstItemRef.current.offsetHeight)
//     }
//   }, [candidates])

//   // Filter candidates
//   const filteredCandidates = useMemo(() => {
//     if (!searchTerm) return candidates
//     return candidates.filter(c =>
//       c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       c.email.toLowerCase().includes(searchTerm.toLowerCase())
//     )
//   }, [candidates, searchTerm])

//   const totalCount = filteredCandidates.length
//   const totalSize = totalCount * rowHeight

//   const viewportHeight = parentRef.current?.clientHeight || 600
//   const overscan = 5
//   const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan)
//   const endIndex = Math.min(
//     totalCount - 1,
//     Math.floor((scrollTop + viewportHeight) / rowHeight) + overscan
//   )

//   const visibleItems = filteredCandidates
//     .slice(startIndex, endIndex + 1)
//     .map((item, index) => ({
//       item,
//       size: rowHeight,
//       start: (startIndex + index) * rowHeight,
//     }))

//   useEffect(() => {
//     const container = parentRef.current
//     if (!container) return
//     const handleScroll = () => setScrollTop(container.scrollTop)
//     container.addEventListener('scroll', handleScroll)
//     return () => container.removeEventListener('scroll', handleScroll)
//   }, [])

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: { opacity: 1, transition: { staggerChildren: 0.03 } }
//   }

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0, transition: { duration: 0.15 } }
//   }

//   if (loading && candidates.length === 0) {
//     return (
//       <div className="space-y-4">
//         {Array.from({ length: 8 }).map((_, i) => (
//           <SkeletonListItem key={`candidates-skeleton-${i}`} />
//         ))}
//       </div>
//     )
//   }

//   if (filteredCandidates.length === 0) {
//     return (
//       <motion.div
//         initial={{ opacity: 0, scale: 0.95 }}
//         animate={{ opacity: 1, scale: 1 }}
//         transition={{ duration: 0.15 }}
//         className="text-center py-16"
//       >
//         <Users className="h-16 w-16 text-gray-300 mx-auto mb-6" />
//         <h3 className="text-xl font-semibold text-gray-900 mb-2">
//           {searchTerm ? 'No candidates found' : 'No candidates yet'}
//         </h3>
//         <p className="text-gray-600 mb-6">
//           {searchTerm 
//             ? `No candidates match your search "${searchTerm}". Try adjusting your search terms.`
//             : 'Add your first candidate to get started with the hiring process.'
//           }
//         </p>
//       </motion.div>
//     )
//   }

//   return (
//     <div className="space-y-6 relative">
//       {searchTerm && (
//         <motion.div
//           initial={{ opacity: 0, y: -10 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.15 }}
//           className="bg-blue-50 border border-blue-200 rounded-lg p-4"
//         >
//           <p className="text-blue-800">
//             Found <span className="font-semibold">{totalCount}</span> candidates matching "{searchTerm}"
//           </p>
//         </motion.div>
//       )}

//       <motion.div
//         variants={containerVariants}
//         initial="hidden"
//         animate="visible"
//         className="bg-white rounded-lg border"
//       >
//         <VirtualizedList
//           ref={parentRef}
//           height={600}
//           totalSize={totalSize}
//           className="virtual-container"
//         >
//           {visibleItems.map((virtualItem, idx) => (
//             <motion.div
//               key={virtualItem.item.id}
//               variants={itemVariants}
//               style={{
//                 position: 'absolute',
//                 top: 0,
//                 left: 0,
//                 width: '100%',
//                 height: `${virtualItem.size}px`,
//                 transform: `translateY(${virtualItem.start}px)`,
//               }}
//               className="virtual-item"
//             >
//               <div
//                 ref={idx === 0 ? firstItemRef : null} // measure the first item
//                 className="p-4 border-b border-gray-100 last:border-b-0"
//               >
//                 <CandidateCard 
//                   candidate={virtualItem.item} 
//                   searchTerm={searchTerm}
//                 />
//               </div>
//             </motion.div>
//           ))}
//         </VirtualizedList>
//       </motion.div>

//       {!searchTerm && pagination && pagination.totalPages > 1 && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2, duration: 0.15 }}
//         >
//           <JobPagination pagination={pagination} />
//         </motion.div>
//       )}

//       {loading && candidates.length > 0 && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center"
//         >
//           <div className="bg-white rounded-lg shadow-lg p-4 flex items-center space-x-3">
//             <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
//             <span className="text-sm font-medium text-gray-700">Updating...</span>
//           </div>
//         </motion.div>
//       )}
//     </div>
//   )
// }

// export default CandidatesList

import { motion } from 'framer-motion'
import { Users } from 'lucide-react'
import VirtualizedList from './VirtualizedList'
import CandidateCard from './CandidateCard'
import JobPagination from '../jobs/JobPagination'
import { SkeletonListItem } from '../common/LoadingSpinner'
// 1. IMPORT useLayoutEffect and remove useEffect if it's no longer used elsewhere
import { useRef, useState, useLayoutEffect, useMemo } from 'react'

function CandidatesList({ candidates = [], pagination, loading, searchTerm = '' }) {
  const parentRef = useRef(null)
  const [scrollTop, setScrollTop] = useState(0)
  const [rowHeight, setRowHeight] = useState(80) // sane default

  const firstItemRef = useRef(null)

  // 2. REPLACED the original useEffect with this corrected useLayoutEffect block
  useLayoutEffect(() => {
    if (!firstItemRef.current) return
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return
      const measured = entry.target.offsetHeight || 0
      // Guard against invalid measurements that would break virtualization
      if (measured >= 60 && measured <= 240) {
        setRowHeight(measured)
      }
    })
    observer.observe(firstItemRef.current)
    return () => observer.disconnect()
  }, [candidates, searchTerm])


  // Filter candidates
  const filteredCandidates = useMemo(() => {
    if (!searchTerm) return candidates
    return candidates.filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [candidates, searchTerm])

  // NOTE: The rest of the component logic remains the same.
  // The fix above corrects the rowHeight, allowing the existing virtualization math to work as intended.

  const effectiveRowHeight = rowHeight > 0 ? rowHeight : 80
  const totalCount = filteredCandidates.length
  const totalSize = totalCount * effectiveRowHeight

  const viewportHeight = parentRef.current?.clientHeight || 600
  const overscan = 5
  const startIndex = Math.max(0, Math.floor(scrollTop / effectiveRowHeight) - overscan)
  const endIndex = Math.min(
    totalCount - 1,
    Math.floor((scrollTop + viewportHeight) / effectiveRowHeight) + overscan
  )

  const visibleItems = filteredCandidates
    .slice(startIndex, endIndex + 1)
    .map((item, index) => ({
      item,
      size: effectiveRowHeight,
      start: (startIndex + index) * effectiveRowHeight,
    }))

  useLayoutEffect(() => {
    const container = parentRef.current
    if (!container) return
    const handleScroll = () => setScrollTop(container.scrollTop)
    container.addEventListener('scroll', handleScroll)
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.03 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.15 } }
  }

  if (loading && candidates.length === 0) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <SkeletonListItem key={`candidates-skeleton-${i}`} />
        ))}
      </div>
    )
  }

  if (filteredCandidates.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        className="text-center py-16"
      >
        <Users className="h-16 w-16 text-gray-300 mx-auto mb-6" />
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {searchTerm ? 'No candidates found' : 'No candidates yet'}
        </h3>
        <p className="text-gray-600 mb-6">
          {searchTerm
            ? `No candidates match your search "${searchTerm}". Try adjusting your search terms.`
            : 'Add your first candidate to get started with the hiring process.'
          }
        </p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6 relative">
      {searchTerm && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4"
        >
          <p className="text-blue-800">
            Found <span className="font-semibold">{totalCount}</span> candidates matching "{searchTerm}"
          </p>
        </motion.div>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bg-white rounded-lg border"
      >
        <VirtualizedList
          ref={parentRef}
          height={600}
          totalSize={totalSize}
          className="virtual-container"
        >
          {visibleItems.map((virtualItem, idx) => (
            <div
              key={virtualItem.item.id}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: `${virtualItem.size}px`,
                transform: `translateY(${virtualItem.start}px)`,
              }}
              className="virtual-item"
            >
              <div
                ref={idx === 0 ? firstItemRef : null}
                className="p-4 border-b border-gray-100 last:border-b-0"
              >
                <CandidateCard
                  candidate={virtualItem.item}
                  searchTerm={searchTerm}
                />
              </div>
            </div>
          ))}
        </VirtualizedList>
      </motion.div>

      {!searchTerm && pagination && pagination.totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.15 }}
        >
          <JobPagination pagination={pagination} />
        </motion.div>
      )}

      {loading && candidates.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-white/50 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="bg-white rounded-lg shadow-lg p-4 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
            <span className="text-sm font-medium text-gray-700">Updating...</span>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default CandidatesList

