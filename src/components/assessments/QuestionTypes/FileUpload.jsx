import { motion } from 'framer-motion'
import { useState, useRef } from 'react'
import { Upload, File, X, AlertCircle } from 'lucide-react'
import { Button } from '../../ui/button'
import { Alert, AlertDescription } from '../../ui/alert'
import { Badge } from '../../ui/badge'
import { cn } from '../../../lib/utils'

function FileUpload({ question, value = null, onChange, error }) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadError, setUploadError] = useState(null)
  const fileInputRef = useRef(null)

  const acceptedTypes = ['.pdf', '.doc', '.docx', '.txt']
  const maxFileSize = 10 * 1024 * 1024 // 10MB

  const handleFileSelect = (files) => {
    const file = files[0]
    if (!file) return

    // Validate file type
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase()
    if (!acceptedTypes.includes(fileExtension)) {
      setUploadError(`File type not supported. Please upload: ${acceptedTypes.join(', ')}`)
      return
    }

    // Validate file size
    if (file.size > maxFileSize) {
      setUploadError(`File too large. Maximum size is ${Math.round(maxFileSize / 1024 / 1024)}MB`)
      return
    }

    // Clear any previous errors
    setUploadError(null)

    // Create file info object (in real implementation, you'd upload to server)
    const fileInfo = {
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified,
      // In real implementation, this would be the uploaded file URL
      url: URL.createObjectURL(file)
    }

    onChange(fileInfo)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileSelect(e.dataTransfer.files)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleRemoveFile = () => {
    onChange(null)
    setUploadError(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15 }}
      className="space-y-4"
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes.join(',')}
        onChange={(e) => handleFileSelect(e.target.files)}
        className="hidden"
      />

      {!value ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
          className={cn(
            'border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-150',
            isDragging 
              ? 'border-blue-400 bg-blue-50' 
              : error || uploadError
                ? 'border-red-300 bg-red-50'
                : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
          )}
        >
          <motion.div
            animate={isDragging ? { scale: 1.05 } : { scale: 1 }}
            transition={{ duration: 0.15 }}
          >
            <Upload className={cn(
              'h-12 w-12 mx-auto mb-4',
              isDragging ? 'text-blue-600' : 'text-gray-400'
            )} />
            
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {isDragging ? 'Drop your file here' : 'Upload a file'}
            </h3>
            
            <p className="text-gray-600 mb-4">
              {isDragging 
                ? 'Release to upload' 
                : 'Drag and drop your file here, or click to browse'
              }
            </p>

            <div className="space-y-2">
              <div className="flex flex-wrap justify-center gap-2">
                {acceptedTypes.map(type => (
                  <Badge key={type} variant="secondary" className="text-xs">
                    {type.toUpperCase()}
                  </Badge>
                ))}
              </div>
              <p className="text-xs text-gray-500">
                Maximum file size: {Math.round(maxFileSize / 1024 / 1024)}MB
              </p>
            </div>
          </motion.div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.15 }}
          className="border border-gray-300 rounded-lg p-4 bg-gray-50"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <File className="h-8 w-8 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">{value.name}</p>
                <p className="text-sm text-gray-600">{formatFileSize(value.size)}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-green-700 bg-green-50 border-green-200">
                ✓ Uploaded
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleRemoveFile}
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Replace file option */}
          <div className="mt-3 pt-3 border-t border-gray-200">
            <Button
              variant="outline"
              size="sm"
              onClick={handleClick}
              className="text-xs"
            >
              Replace file
            </Button>
          </div>
        </motion.div>
      )}

      {/* Upload error */}
      {uploadError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
        >
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              {uploadError}
            </AlertDescription>
          </Alert>
        </motion.div>
      )}

      {/* Validation error */}
      {error && !uploadError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
        >
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              {error}
            </AlertDescription>
          </Alert>
        </motion.div>
      )}

      {/* Implementation note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.3 }}
        className="text-xs text-gray-400 bg-blue-50 p-3 rounded-lg border border-blue-200"
      >
        📝 Note: This is a demo implementation. In production, files would be uploaded to a secure server.
      </motion.div>
    </motion.div>
  )
}

export default FileUpload