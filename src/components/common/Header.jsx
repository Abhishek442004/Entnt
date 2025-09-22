// import { motion } from 'framer-motion'
// import { Menu, Bell, Search, User } from 'lucide-react'
// import { Button } from '../ui/button'
// import { Input } from '../ui/input'
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from '../ui/dropdown-menu'
// import { useStore } from '../../store'
// import { cn } from '../../lib/utils'

// function Header() {
//   const { toggleSidebar, sidebarOpen } = useStore(state => ({
//     toggleSidebar: state.toggleSidebar,
//     sidebarOpen: state.ui.sidebarOpen
//   }))

//   return (
//     <motion.header
//       initial={{ y: -64, opacity: 0 }}
//       animate={{ y: 0, opacity: 1 }}
//       transition={{ duration: 0.15 }}
//       className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 h-16"
//     >
//       <div className="flex items-center justify-between h-full px-6">
//         {/* Left section */}
//         <div className="flex items-center space-x-4">
//           <Button
//             variant="ghost"
//             size="sm"
//             onClick={toggleSidebar}
//             className={cn(
//               'p-2 hover:bg-gray-100 transition-colors duration-150',
//               sidebarOpen && 'bg-gray-100'
//             )}
//           >
//             <Menu className="h-5 w-5 text-gray-600" />
//           </Button>
          
//           <motion.div
//             initial={{ opacity: 0, x: -8 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.1, duration: 0.15 }}
//             className="flex items-center space-x-3"
//           >
//             <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
//               <span className="text-white font-bold text-sm">TF</span>
//             </div>
//             <h1 className="text-xl font-semibold text-gray-900 hidden sm:block">
//               TalentFlow
//             </h1>
//           </motion.div>
//         </div>

//         {/* Center section - Search */}
//         <motion.div
//           initial={{ opacity: 0, y: -8 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2, duration: 0.15 }}
//           className="hidden md:flex items-center flex-1 max-w-md mx-8"
//         >
//           <div className="relative w-full">
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//             <Input
//               type="text"
//               placeholder="Search jobs, candidates..."
//               className="pl-10 pr-4 py-2 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
//             />
//           </div>
//         </motion.div>

//         {/* Right section */}
//         <motion.div
//           initial={{ opacity: 0, x: 8 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ delay: 0.3, duration: 0.15 }}
//           className="flex items-center space-x-4"
//         >
//           {/* Notifications */}
//           <Button variant="ghost" size="sm" className="relative p-2">
//             <Bell className="h-5 w-5 text-gray-600" />
//             <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
//               3
//             </span>
//           </Button>

//           {/* User menu */}
//           <DropdownMenu>
//             <DropdownMenuTrigger asChild>
//               <Button variant="ghost" size="sm" className="p-2">
//                 <div className="h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center">
//                   <User className="h-4 w-4 text-gray-600" />
//                 </div>
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-56">
//               <div className="px-3 py-2">
//                 <p className="text-sm font-medium text-gray-900">John Doe</p>
//                 <p className="text-xs text-gray-500">john@company.com</p>
//               </div>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem>
//                 Profile Settings
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 Team Settings
//               </DropdownMenuItem>
//               <DropdownMenuItem>
//                 Notifications
//               </DropdownMenuItem>
//               <DropdownMenuSeparator />
//               <DropdownMenuItem className="text-red-600">
//                 Sign out
//               </DropdownMenuItem>
//             </DropdownMenuContent>
//           </DropdownMenu>
//         </motion.div>
//       </div>
//     </motion.header>
//   )
// }

// export default Header


















































import { motion } from 'framer-motion'
import { Menu, Bell, Search, User } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import { useStore } from '../../store'
import { cn } from '../../lib/utils'

function Header() {
  // ✅ Fix infinite loop by splitting Zustand selectors
  const toggleSidebar = useStore(state => state.toggleSidebar)
  const sidebarOpen = useStore(state => state.ui.sidebarOpen)

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.15 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 h-16"
    >
      <div className="flex items-center justify-between h-full px-6">
        {/* Left section */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className={cn(
              'p-2 hover:bg-gray-100 transition-colors duration-150',
              sidebarOpen && 'bg-gray-100'
            )}
          >
            <Menu className="h-5 w-5 text-gray-600" />
          </Button>
          
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.15 }}
            className="flex items-center space-x-3"
          >
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TF</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900 hidden sm:block">
              TalentFlow
            </h1>
          </motion.div>
        </div>

        {/* Center section - Search */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.15 }}
          className="hidden md:flex items-center flex-1 max-w-md mx-8"
        >
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search jobs, candidates..."
              className="pl-10 pr-4 py-2 w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>
        </motion.div>

        {/* Right section */}
        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.15 }}
          className="flex items-center space-x-4"
        >
          {/* Notifications */}
          <Button variant="ghost" size="sm" className="relative p-2">
            <Bell className="h-5 w-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </Button>

          {/* User menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="p-2">
                <div className="h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-gray-600" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-3 py-2">
                <p className="text-sm font-medium text-gray-900">John Doe</p>
                <p className="text-xs text-gray-500">john@company.com</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                Profile Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                Team Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                Notifications
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-red-600">
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </motion.div>
      </div>
    </motion.header>
  )
}

export default Header
