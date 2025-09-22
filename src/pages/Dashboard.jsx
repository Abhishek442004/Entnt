// import { motion } from 'framer-motion'
// import { useEffect } from 'react'
// import { 
//   Briefcase, 
//   Users, 
//   Clock, 
//   CheckCircle, 
//   TrendingUp,
//   Plus,
//   ArrowRight
// } from 'lucide-react'
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
// import { Button } from '../components/ui/button'
// import { Badge } from '../components/ui/badge'
// import { useStore } from '../store'
// import { useJobs } from '../hooks/useJobs'
// import { useCandidates } from '../hooks/useCandidates'
// import { Link } from 'react-router-dom'
// import { STAGE_COLORS, STAGE_LABELS } from '../utils/constants'

// function Dashboard() {
//   const { openJobModal } = useStore()
//   const { jobs, fetchJobs } = useJobs()
//   const { candidates, fetchCandidates } = useCandidates()

//   useEffect(() => {
//     fetchJobs()
//     fetchCandidates()
//   }, [fetchJobs, fetchCandidates])

//   // Calculate stats
//   const stats = {
//     activeJobs: jobs?.filter(job => job.status === 'active').length || 0,
//     totalCandidates: candidates?.length || 0,
//     pendingScreening: candidates?.filter(c => c.stage === 'screen').length || 0,
//     hired: candidates?.filter(c => c.stage === 'hired').length || 0
//   }

//   // Recent activities
//   const recentCandidates = candidates?.slice(0, 5) || []
//   const recentJobs = jobs?.slice(0, 3) || []

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.05
//       }
//     }
//   }

//   const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.15 }
//     }
//   }

//   return (
//     <motion.div
//       variants={containerVariants}
//       initial="hidden"
//       animate="visible"
//       className="space-y-8"
//     >
//       {/* Header */}
//       <motion.div variants={itemVariants} className="flex items-center justify-between">
//         <div>
//           <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
//           <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your hiring.</p>
//         </div>
//         <Button onClick={() => openJobModal('create')} className="bg-blue-600 hover:bg-blue-700">
//           <Plus className="h-4 w-4 mr-2" />
//           Create Job
//         </Button>
//       </motion.div>

//       {/* Stats Cards */}
//       <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <Card className="hover:shadow-md transition-shadow duration-150">
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
//             <Briefcase className="h-4 w-4 text-blue-600" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold text-gray-900">{stats.activeJobs}</div>
//             <p className="text-xs text-green-600 flex items-center mt-1">
//               <TrendingUp className="h-3 w-3 mr-1" />
//               +2 from last month
//             </p>
//           </CardContent>
//         </Card>

//         <Card className="hover:shadow-md transition-shadow duration-150">
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
//             <Users className="h-4 w-4 text-green-600" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold text-gray-900">{stats.totalCandidates}</div>
//             <p className="text-xs text-green-600 flex items-center mt-1">
//               <TrendingUp className="h-3 w-3 mr-1" />
//               +15 from last week
//             </p>
//           </CardContent>
//         </Card>

//         <Card className="hover:shadow-md transition-shadow duration-150">
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Pending Screening</CardTitle>
//             <Clock className="h-4 w-4 text-yellow-600" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold text-gray-900">{stats.pendingScreening}</div>
//             <p className="text-xs text-gray-500 mt-1">
//               Requires attention
//             </p>
//           </CardContent>
//         </Card>

//         <Card className="hover:shadow-md transition-shadow duration-150">
//           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//             <CardTitle className="text-sm font-medium">Hired</CardTitle>
//             <CheckCircle className="h-4 w-4 text-emerald-600" />
//           </CardHeader>
//           <CardContent>
//             <div className="text-2xl font-bold text-gray-900">{stats.hired}</div>
//             <p className="text-xs text-green-600 flex items-center mt-1">
//               <TrendingUp className="h-3 w-3 mr-1" />
//               +5 this month
//             </p>
//           </CardContent>
//         </Card>
//       </motion.div>

//       {/* Content Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* Recent Candidates */}
//         <motion.div variants={itemVariants} className="lg:col-span-2">
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <div>
//                 <CardTitle>Recent Candidates</CardTitle>
//                 <CardDescription>Latest candidate applications</CardDescription>
//               </div>
//               <Link to="/candidates">
//                 <Button variant="outline" size="sm">
//                   View All
//                   <ArrowRight className="h-4 w-4 ml-2" />
//                 </Button>
//               </Link>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {recentCandidates.map((candidate, index) => (
//                   <motion.div
//                     key={candidate.id}
//                     initial={{ opacity: 0, x: -20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.05, duration: 0.15 }}
//                     className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150"
//                   >
//                     <div className="flex items-center space-x-4">
//                       <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
//                         <span className="text-blue-700 font-semibold text-sm">
//                           {candidate.name?.charAt(0) || 'C'}
//                         </span>
//                       </div>
//                       <div>
//                         <p className="font-medium text-gray-900">{candidate.name}</p>
//                         <p className="text-sm text-gray-500">{candidate.email}</p>
//                       </div>
//                     </div>
//                     <div className="flex items-center space-x-3">
//                       <Badge className={STAGE_COLORS[candidate.stage]}>
//                         {STAGE_LABELS[candidate.stage]}
//                       </Badge>
//                       <Link to={`/candidates/${candidate.id}`}>
//                         <Button variant="ghost" size="sm">
//                           View
//                         </Button>
//                       </Link>
//                     </div>
//                   </motion.div>
//                 ))}
                
//                 {recentCandidates.length === 0 && (
//                   <div className="text-center py-8">
//                     <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
//                     <p className="text-gray-500">No candidates yet</p>
//                   </div>
//                 )}
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>

//         {/* Recent Jobs */}
//         <motion.div variants={itemVariants}>
//           <Card>
//             <CardHeader className="flex flex-row items-center justify-between">
//               <div>
//                 <CardTitle>Active Jobs</CardTitle>
//                 <CardDescription>Current open positions</CardDescription>
//               </div>
//               <Link to="/jobs">
//                 <Button variant="outline" size="sm">
//                   View All
//                   <ArrowRight className="h-4 w-4 ml-2" />
//                 </Button>
//               </Link>
//             </CardHeader>
//             <CardContent>
//               <div className="space-y-4">
//                 {recentJobs.map((job, index) => (
//                   <motion.div
//                     key={job.id}
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: index * 0.05, duration: 0.15 }}
//                     className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150"
//                   >
//                     <Link to={`/jobs/${job.id}`}>
//                       <h4 className="font-medium text-gray-900 hover:text-blue-600 transition-colors duration-150">
//                         {job.title}
//                       </h4>
//                       <p className="text-sm text-gray-500 mt-1">{job.location}</p>
//                       <div className="flex flex-wrap gap-1 mt-2">
//                         {job.tags?.slice(0, 2).map(tag => (
//                           <Badge key={tag} variant="secondary" className="text-xs">
//                             {tag}
//                           </Badge>
//                         ))}
//                       </div>
//                     </Link>
//                   </motion.div>
//                 ))}
                
//                 {recentJobs.length === 0 && (
//                   <div className="text-center py-8">
//                     <Briefcase className="h-12 w-12 text-gray-300 mx-auto mb-4" />
//                     <p className="text-gray-500 mb-3">No active jobs</p>
//                     <Button onClick={() => openJobModal('create')} size="sm">
//                       <Plus className="h-4 w-4 mr-2" />
//                       Create First Job
//                     </Button>
//                   </div>
//                 )}
//               </div>
//             </CardContent>
//           </Card>
//         </motion.div>
//       </div>
//     </motion.div>
//   )
// }

// export default Dashboard













































import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { 
  Briefcase, 
  Users, 
  Clock, 
  CheckCircle, 
  TrendingUp,
  Plus,
  ArrowRight
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Badge } from '../components/ui/badge'
import { useStore } from '../store'
import { useJobs } from '../hooks/useJobs'
import { useCandidates } from '../hooks/useCandidates'
import { Link } from 'react-router-dom'
import { STAGE_COLORS, STAGE_LABELS } from '../utils/constants'

function Dashboard() {
  const { openJobModal } = useStore()
  const { jobs, fetchJobs } = useJobs()
  const { candidates, fetchCandidates } = useCandidates()

  useEffect(() => {
    fetchJobs()
    fetchCandidates()
  }, [fetchJobs, fetchCandidates])

  // Calculate stats
  const stats = {
    activeJobs: jobs?.filter(job => job.status === 'active').length || 0,
    totalCandidates: candidates?.length || 0,
    pendingScreening: candidates?.filter(c => c.stage === 'screen').length || 0,
    hired: candidates?.filter(c => c.stage === 'hired').length || 0
  }

  // Recent activities
  const recentCandidates = candidates?.slice(0, 5) || []
  const recentJobs = jobs?.slice(0, 3) || []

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.15 }
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here's what's happening with your hiring.</p>
        </div>
        <Button onClick={() => openJobModal('create')} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Create Job
        </Button>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Jobs</CardTitle>
            <Briefcase className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.activeJobs}</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +2 from last month
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Candidates</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.totalCandidates}</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +15 from last week
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Screening</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.pendingScreening}</div>
            <p className="text-xs text-gray-500 mt-1">
              Requires attention
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow duration-150">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hired</CardTitle>
            <CheckCircle className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats.hired}</div>
            <p className="text-xs text-green-600 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5 this month
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Candidates */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Candidates</CardTitle>
                <CardDescription>Latest candidate applications</CardDescription>
              </div>
              <Link to="/candidates">
                <Button variant="outline" size="sm">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentCandidates.map((candidate, index) => (
                  <motion.div
                    key={candidate.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.15 }}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-700 font-semibold text-sm">
                          {candidate.name?.charAt(0) || 'C'}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{candidate.name}</p>
                        <p className="text-sm text-gray-500">{candidate.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge className={STAGE_COLORS[candidate.stage]}>
                        {STAGE_LABELS[candidate.stage]}
                      </Badge>
                      <Link to={`/candidates/${candidate.id}`}>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
                
                {recentCandidates.length === 0 && (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">No candidates yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Jobs */}
        <motion.div variants={itemVariants}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Active Jobs</CardTitle>
                <CardDescription>Current open positions</CardDescription>
              </div>
              <Link to="/jobs">
                <Button variant="outline" size="sm">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentJobs.map((job, index) => (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05, duration: 0.15 }}
                    className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-150"
                  >
                    <Link to={`/jobs/${job.id}`}>
                      <h4 className="font-medium text-gray-900 hover:text-blue-600 transition-colors duration-150">
                        {job.title}
                      </h4>
                      <p className="text-sm text-gray-500 mt-1">{job.location}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {job.tags?.slice(0, 2).map(tag => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </Link>
                  </motion.div>
                ))}
                
                {recentJobs.length === 0 && (
                  <div className="text-center py-8">
                    <Briefcase className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-3">No active jobs</p>
                    <Button onClick={() => openJobModal('create')} size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      Create First Job
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default Dashboard
