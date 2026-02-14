"use client"

import { useState, useEffect } from "react"
import { RefreshCw, ArrowLeft, ArrowRight, Lock, AlertCircle, Download } from "lucide-react"
import { Document, Page, pdfjs } from "react-pdf"

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString()

export function Browser() {
    const [pdfError, setPdfError] = useState(false)
    const [loading, setLoading] = useState(true)
    const [numPages, setNumPages] = useState(0)

    useEffect(() => {
        // Check if PDF exists and is valid
        fetch('/resume.pdf', { method: 'HEAD' })
            .then(response => {
                const contentLength = parseInt(response.headers.get('content-length') || '0')
                const contentType = response.headers.get('content-type') || ''

                // If file is too small (< 1KB) or not a PDF, show fallback
                if (contentLength < 1000 || !contentType.includes('pdf')) {
                    setPdfError(true)
                }
                setLoading(false)
            })
            .catch(() => {
                setPdfError(true)
                setLoading(false)
            })
    }, [])

    const handleDownload = () => {
        const link = document.createElement('a')
        link.href = '/resume.pdf'
        link.download = 'Resume.pdf'
        link.click()
    }

    const handlePdfLoadSuccess = ({ numPages }: { numPages: number }) => {
        setNumPages(numPages)
    }

    return (
        <div className="flex flex-col h-full w-full bg-neutral-900">
            {/* Browser Toolbar */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[#2B2B2B] border-b border-white/5">
                <div className="flex items-center gap-2 text-white/40">
                    <ArrowLeft className="w-4 h-4" />
                    <ArrowRight className="w-4 h-4" />
                    <RefreshCw className="w-3.5 h-3.5" />
                </div>

                {/* Address Bar */}
                <div className="flex-1 flex items-center gap-2 px-3 py-1.5 bg-[#1E1E1E] rounded-full text-xs text-white/80 border border-white/5 mx-2">
                    <Lock className="w-3 h-3 text-green-500" />
                    <span className="flex-1 font-mono">portfolio.os/resume.pdf</span>
                </div>

                <button
                    onClick={handleDownload}
                    className="p-1.5 hover:bg-white/10 rounded transition-colors"
                    title="Download PDF"
                >
                    <Download className="w-4 h-4 text-white/60 hover:text-white/90" />
                </button>
            </div>

            {/* Browser Content (PDF Viewer with Fallback) */}
            <div className="flex-1 bg-white relative">
                {loading ? (
                    <div className="flex items-center justify-center h-full">
                        <RefreshCw className="w-8 h-8 text-gray-400 animate-spin" />
                    </div>
                ) : pdfError ? (
                    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-gray-50 to-gray-100 p-8">
                        <AlertCircle className="w-16 h-16 text-orange-500 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">Resume Not Found</h3>
                        <p className="text-gray-600 text-center max-w-md mb-6">
                            The resume PDF file couldn't be loaded. Please add your resume as <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono">public/resume.pdf</code>
                        </p>
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md">
                            <p className="text-sm text-blue-800">
                                <strong>Tip:</strong> Replace the placeholder file at <code className="bg-blue-100 px-1 rounded font-mono">public/resume.pdf</code> with your actual PDF resume.
                            </p>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="absolute inset-0 overflow-auto p-6 bg-[#1f1f1f]">
                            <div className="flex flex-col items-center gap-6">
                                <Document
                                    file="/resume.pdf"
                                    onLoadSuccess={handlePdfLoadSuccess}
                                    onLoadError={() => setPdfError(true)}
                                    loading={
                                        <div className="flex items-center justify-center py-12">
                                            <RefreshCw className="w-8 h-8 text-gray-400 animate-spin" />
                                        </div>
                                    }
                                    error={
                                        <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-gray-50 to-gray-100 p-8">
                                            <AlertCircle className="w-16 h-16 text-orange-500 mb-4" />
                                            <h3 className="text-xl font-semibold text-gray-800 mb-2">Resume Not Found</h3>
                                            <p className="text-gray-600 text-center max-w-md mb-6">
                                                The resume PDF file couldn&apos;t be loaded. Please add your resume as <code className="bg-gray-200 px-2 py-1 rounded text-sm font-mono">public/resume.pdf</code>
                                            </p>
                                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 max-w-md">
                                                <p className="text-sm text-blue-800">
                                                    <strong>Tip:</strong> Replace the placeholder file at <code className="bg-blue-100 px-1 rounded font-mono">public/resume.pdf</code> with your actual PDF resume.
                                                </p>
                                            </div>
                                        </div>
                                    }
                                >
                                    {Array.from({ length: numPages }, (_, i) => (
                                        <div key={`page_${i + 1}`} className="bg-white rounded-lg shadow-2xl overflow-hidden">
                                            <Page
                                                pageNumber={i + 1}
                                                renderTextLayer={false}
                                                renderAnnotationLayer={false}
                                                width={760}
                                            />
                                        </div>
                                    ))}
                                </Document>
                            </div>
                        </div>

                        {/* Download button */}
                        <div className="absolute bottom-4 right-4">
                            <button
                                onClick={handleDownload}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-lg transition-colors"
                            >
                                <Download className="w-4 h-4" />
                                <span className="text-sm font-medium">Download PDF</span>
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
