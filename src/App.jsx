import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import Router from './router'
import ErrorBoundary from './components/common/ErrorBoundary'
import { initializeDatabase } from './services/database'
import { useEffect } from 'react'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      retry: 2,
    },
  },
})

function App() {
  useEffect(() => {
    initializeDatabase()
  }, [])

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <div className="min-h-screen bg-white text-gray-900">
            <Router />
            <Toaster 
              position="top-right" 
              theme="light"
              toastOptions={{
                duration: 3000,
                style: {
                  background: 'white',
                  color: 'rgb(17 24 39)',
                  border: '1px solid rgb(229 231 235)',
                },
              }}
            />
          </div>
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}

export default App