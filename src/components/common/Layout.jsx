import { Outlet } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './Header'
import Sidebar from './Sidebar'
import { useStore } from '../../store'
import { cn } from '../../lib/utils'

function Layout() {
  const { sidebarOpen } = useStore(state => state.ui)

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex pt-16">
        <AnimatePresence mode="wait">
          {sidebarOpen && (
            <motion.div
              initial={{ x: -280, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -280, opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
              className="fixed left-0 top-16 bottom-0 z-30"
            >
              <Sidebar />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.main
          animate={{
            marginLeft: sidebarOpen ? 280 : 0
          }}
          transition={{ duration: 0.15, ease: 'easeOut' }}
          className={cn(
            'flex-1 min-h-screen',
            'transition-all duration-150 ease-out'
          )}
        >
          <div className="container mx-auto px-6 py-8 max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Outlet />
            </motion.div>
          </div>
        </motion.main>
      </div>
    </div>
  )
}

export default Layout