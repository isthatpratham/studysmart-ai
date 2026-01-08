import { motion } from 'framer-motion'
import PageLayout from '../../components/layout/PageLayout'
import Card from '../../components/common/Card'
import Button from '../../components/common/Button'
import './Dashboard.css'

const UploadNotes = () => {
    return (
        <PageLayout showSidebar={true}>
            <motion.div
                className="page-header"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
            >
                <h1>Upload Notes</h1>
                <p>Upload your study materials to generate summaries and mind maps</p>
            </motion.div>

            <div className="dashboard-grid">
                <Card className="upload-card">
                    <div className="upload-area">
                        <div className="upload-icon">📤</div>
                        <h3>Drag & Drop Files</h3>
                        <p>or click to browse</p>
                        <div className="upload-info">
                            <p>Supported formats: PDF, DOCX, TXT</p>
                            <p>Maximum file size: 10MB</p>
                        </div>
                        <Button variant="primary" className="upload-button">
                            Choose Files
                        </Button>
                    </div>
                </Card>

                <Card className="info-card">
                    <h3>How it works</h3>
                    <div className="info-steps">
                        <div className="info-step">
                            <span className="step-number">1</span>
                            <div className="step-content">
                                <h4>Upload your notes</h4>
                                <p>Select files from your device</p>
                            </div>
                        </div>
                        <div className="info-step">
                            <span className="step-number">2</span>
                            <div className="step-content">
                                <h4>AI Processing</h4>
                                <p>Our AI analyzes your content</p>
                            </div>
                        </div>
                        <div className="info-step">
                            <span className="step-number">3</span>
                            <div className="step-content">
                                <h4>Get Results</h4>
                                <p>View summaries and mind maps</p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </PageLayout>
    )
}

export default UploadNotes
