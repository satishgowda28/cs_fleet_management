import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import { queryClient } from './lib/queryClient.ts'
import { LayoutProvider } from './context/LayoutContext.tsx'
import { FleetProvider } from './context/FleetContext.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <LayoutProvider>
          <FleetProvider>
            <App />
          </FleetProvider>
        </LayoutProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  </StrictMode>,
)
