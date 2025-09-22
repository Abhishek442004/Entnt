import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Search } from 'lucide-react'
import { Button } from '../components/ui/button'

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        className="text-center max-w-lg mx-auto px-6"
      >
        {/* 404 Number */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.15 }}
          className="mb-8"
        >
          <h1 className="text-9xl font-bold text-gray-200 leading-none">404</h1>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.15 }}
          className="space-y-6"
        >
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Page Not Found
            </h2>
            <p className="text-gray-600 text-lg mb-2">
              The page you're looking for doesn't exist or has been moved.
            </p>
            <p className="text-gray-500">
              Check the URL or navigate back to continue using TalentFlow.
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/dashboard">
              <Button className="bg-blue-600 hover:bg-blue-700 flex items-center gap-2">
                <Home className="h-4 w-4" />
                Go to Dashboard
              </Button>
            </Link>
            
            <Button 
              variant="outline" 
              onClick={() => window.history.back()}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
          </div>

          {/* Popular Pages */}
          <div className="pt-8 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Popular Pages
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link 
                to="/jobs" 
                className="p-4 bg-white rounded-lg border hover:border-blue-300 hover:bg-blue-50 transition-all duration-150 group"
              >
                <div className="text-left">
                  <h4 className="font-medium text-gray-900 group-hover:text-blue-700">
                    Jobs Board
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Manage job postings
                  </p>
                </div>
              </Link>
              
              <Link 
                to="/candidates" 
                className="p-4 bg-white rounded-lg border hover:border-blue-300 hover:bg-blue-50 transition-all duration-150 group"
              >
                <div className="text-left">
                  <h4 className="font-medium text-gray-900 group-hover:text-blue-700">
                    Candidates
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    View candidate pipeline
                  </p>
                </div>
              </Link>
              
              <Link 
                to="/assessments" 
                className="p-4 bg-white rounded-lg border hover:border-blue-300 hover:bg-blue-50 transition-all duration-150 group"
              >
                <div className="text-left">
                  <h4 className="font-medium text-gray-900 group-hover:text-blue-700">
                    Assessments
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Create assessments
                  </p>
                </div>
              </Link>
              
              <Link 
                to="/dashboard" 
                className="p-4 bg-white rounded-lg border hover:border-blue-300 hover:bg-blue-50 transition-all duration-150 group"
              >
                <div className="text-left">
                  <h4 className="font-medium text-gray-900 group-hover:text-blue-700">
                    Dashboard
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    Overview & stats
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default NotFound