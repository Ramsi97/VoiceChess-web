import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Onboarding from './pages/onboarding'
import AuthPage from './pages/AuthPage'
import GamePage from './pages/GamePage'
import ProfilePage from './pages/ProfilePage'
import LearnPage from './pages/LearnPage'
import PuzzlesPage from './pages/PuzzlesPage'
import WatchPage from './pages/WatchPage'
import Error from './components/Error'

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
    path: '/game/:gameId',
    element: <GamePage />,
    errorElement: <Error />,
  },
  {
    path: '/profile',
    element: <ProfilePage />,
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
    <RouterProvider router={router} />
  </StrictMode>,
)
