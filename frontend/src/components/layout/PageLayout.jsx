import { motion, AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import './PageLayout.css'

const PageLayout = ({ children, showSidebar = false }) => {
    const location = useLocation()

    return (
        <div className="page-layout">
            <Navbar />

            <div className="layout-content">
                {showSidebar && <Sidebar />}

                <AnimatePresence mode="wait">
                    <motion.main
                        key={location.pathname}
                        className="main-content"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                    >
                        {children}
                    </motion.main>
                </AnimatePresence>
            </div>
        </div>
    )
}

export default PageLayout
