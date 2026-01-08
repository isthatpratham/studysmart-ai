import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'
import './Auth.css'

const Login = () => {
    return (
        <PageLayout showSidebar={false}>
            <div className="auth-container">
                <motion.div
                    className="auth-wrapper"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                    <Card className="auth-card">
                        <div className="auth-header">
                            <h1>Welcome Back</h1>
                            <p>Sign in to continue your learning journey</p>
                        </div>

                        <div className="auth-form">
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <Input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="password">Password</label>
                                <Input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                />
                            </div>

                            <div className="form-actions">
                                <Button variant="primary" size="large" className="auth-button">
                                    Sign In
                                </Button>
                            </div>

                            <div className="auth-footer">
                                <p>
                                    Don't have an account? <Link to="/signup" className="auth-link">Sign up</Link>
                                </p>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </PageLayout>
    )
}

export default Login
