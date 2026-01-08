import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'

// Public Pages
import Home from '../pages/public/Home'
import Login from '../pages/public/Login'
import Signup from '../pages/public/Signup'
import Pricing from '../pages/public/Pricing'
import Blog from '../pages/public/Blog'
import HelpCenter from '../pages/public/HelpCenter'
import Contact from '../pages/public/Contact'
import Terms from '../pages/public/Terms'

// Dashboard Pages
import Dashboard from '../pages/dashboard/Dashboard'
import UploadNotes from '../pages/dashboard/UploadNotes'
import Results from '../pages/dashboard/Results'
import SummaryView from '../pages/dashboard/SummaryView'
import MindMapView from '../pages/dashboard/MindMapView'
import History from '../pages/dashboard/History'
import Profile from '../pages/dashboard/Profile'
import Settings from '../pages/dashboard/Settings'

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/help" element={<HelpCenter />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms" element={<Terms />} />

            {/* Protected Dashboard Routes */}
            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard/upload"
                element={
                    <ProtectedRoute>
                        <UploadNotes />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard/results"
                element={
                    <ProtectedRoute>
                        <Results />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard/summary"
                element={
                    <ProtectedRoute>
                        <SummaryView />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard/mindmap"
                element={
                    <ProtectedRoute>
                        <MindMapView />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard/history"
                element={
                    <ProtectedRoute>
                        <History />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/dashboard/settings"
                element={
                    <ProtectedRoute>
                        <Settings />
                    </ProtectedRoute>
                }
            />
        </Routes>
    )
}

export default AppRoutes
