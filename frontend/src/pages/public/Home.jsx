import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import PageLayout from '../../components/layout/PageLayout'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import './Home.css'

const Home = () => {
    const [textIndex, setTextIndex] = useState(0)
    const texts = ['built for students', 'built by students']

    useEffect(() => {
        const interval = setInterval(() => {
            setTextIndex((prev) => (prev + 1) % texts.length)
        }, 3500)
        return () => clearInterval(interval)
    }, [])

    const containerVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.03, // Reduced from 0.05 (~40% faster)
            }
        },
        exit: {
            transition: {
                staggerChildren: 0.024, // Reduced from 0.04 (~40% faster)
                staggerDirection: -1
            }
        }
    }

    const letterVariants = {
        hidden: {
            opacity: 0,
            filter: 'blur(8px)'
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            transition: {
                duration: 0.18, // Reduced from 0.3 (~40% faster)
                ease: 'easeOut'
            }
        },
        exit: {
            opacity: 0,
            filter: 'blur(8px)',
            transition: {
                duration: 0.15, // Reduced from 0.25 (~40% faster)
                ease: 'easeIn'
            }
        }
    }

    const pillVariants = {
        hidden: {
            width: 'auto'
        },
        visible: {
            width: 'auto',
            transition: {
                duration: 0.5,
                ease: 'easeOut'
            }
        },
        exit: {
            width: 'auto',
            transition: {
                duration: 0.4,
                ease: 'easeIn'
            }
        }
    }

    return (
        <PageLayout showSidebar={false}>
            <div className="home-container">
                <motion.section
                    className="hero-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={textIndex}
                            className="animated-pill"
                            variants={pillVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            <motion.span
                                className="animated-text"
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                            >
                                {texts[textIndex].split('').map((char, index) => (
                                    <motion.span
                                        key={index}
                                        variants={letterVariants}
                                        style={{ display: 'inline-block' }}
                                    >
                                        {char === ' ' ? '\u00A0' : char}
                                    </motion.span>
                                ))}
                            </motion.span>
                        </motion.div>
                    </AnimatePresence>

                    <h1 className="hero-title">
                        Transform Your Notes into
                        <span className="hero-highlight"> Smart Learning</span>
                    </h1>
                    <p className="hero-subtitle">
                        AI-powered summaries and mind maps to help you study smarter, not harder
                    </p>
                    <div className="hero-actions">
                        <Link to="/signup">
                            <Button variant="primary" size="large">
                                Get Started Free
                            </Button>
                        </Link>
                        <Link to="/login">
                            <Button variant="secondary" size="large">
                                Sign In
                            </Button>
                        </Link>
                    </div>
                </motion.section>

                <motion.section
                    className="features-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
                >
                    <h2 className="section-title">Why StudySmart AI?</h2>
                    <div className="features-grid">
                        <Card className="feature-card">
                            <div className="feature-icon">🤖</div>
                            <h3>AI-Powered Summaries</h3>
                            <p>Get concise, intelligent summaries of your study materials in seconds</p>
                        </Card>

                        <Card className="feature-card">
                            <div className="feature-icon">🧠</div>
                            <h3>Visual Mind Maps</h3>
                            <p>Transform complex topics into easy-to-understand visual mind maps</p>
                        </Card>

                        <Card className="feature-card">
                            <div className="feature-icon">⚡</div>
                            <h3>Lightning Fast</h3>
                            <p>Process your notes instantly and start learning right away</p>
                        </Card>
                    </div>
                </motion.section>
            </div>
        </PageLayout>
    )
}

export default Home
