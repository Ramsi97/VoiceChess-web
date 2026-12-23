import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'

import Onboarding from './pages/onboarding'
import AuthPage from './pages/AuthPage'
import GamePage from './pages/GamePage'
import ProfilePage from './pages/ProfilePage'
import LearnPage from './pages/LearnPage'
import PuzzlesPage from './pages/PuzzlesPage'
import WatchPage from './pages/WatchPage'
import Error from './components/Error'
import ProtectedRoute from './components/ProtectedRoute'
import LobbyPage from './pages/LobbyPage'
import OnlineGamePage from './pages/OnlineGamePage'
import { AuthProvider } from './auth/AuthContext'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Onboarding />,
    errorElement: <Error />,
  },
  {
    path: '/login',
    element: <AuthPage />,
    errorElement: <Error />,
  },
  {
    path: '/play',
    element: <ProtectedRoute><LobbyPage /></ProtectedRoute>,
    errorElement: <Error />,
  },
  {
    // Pass & play on one device — no account needed
    path: '/game/local',
    element: <GamePage />,
    errorElement: <Error />,
  },
  {
    // Old link target; the lobby is now the entry point
    path: '/game/new',
    element: <Navigate to="/play" replace />,
  },
  {
    path: '/game/:gameId',
    element: <ProtectedRoute><OnlineGamePage /></ProtectedRoute>,
    errorElement: <Error />,
  },
  {
    path: '/profile',
    element: <ProtectedRoute><ProfilePage /></ProtectedRoute>,
    errorElement: <Error />,
  },
  {
    path: '/learn',
    element: <LearnPage />,
    errorElement: <Error />,
  },
  {
    path: '/puzzles',
    element: <PuzzlesPage />,
    errorElement: <Error />,
  },
  {
    path: '/watch',
    element: <WatchPage />,
    errorElement: <Error />,
  },
  {
    path: '*',
    element: <Error />,
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
