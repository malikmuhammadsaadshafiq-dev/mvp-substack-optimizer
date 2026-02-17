'use client'

import { useState, useRef } from 'react'
import { Upload, FileText, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ImportModalProps {
  isOpen: boolean
  onClose: () => void
  onImport: (data: { name: string; utilizedSeats: number }[]) => void
}

export function ImportModal({ isOpen, onClose, onImport }: ImportModalProps) {
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [parsing, setParsing] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  
  if (!isOpen) return null
  
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }
  
  const handleFile = (file: File) => {
    if (file.size > 5 * 1024 * 1024) {
      alert('File too large. Max 5MB.')
      return
    }
    if (!file.name.endsWith('.csv')) {
      alert('Please upload a CSV file')
      return
    }
    setFile(file)
  }
  
  const handleSubmit = () => {
    if (!file) return
    
    setParsing(true)
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      const lines = text.split('\n').filter(line => line.trim())
      const data: { name: string; utilizedSeats: number }[] = []
      
      // Skip header
      for (let i = 1; i < lines.length; i++) {
        const cols = lines[i].split(',')
        if (cols.length >= 2) {
          data.push({
            name: cols[0].trim(),
            utilizedSeats: parseInt(cols[1].trim()) || 0
          })
        }
      }
      
      setParsing(false)
      onImport(data)
      setFile(null)
      onClose()
    }
    reader.readAsText(file)
  }
  
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm fade-in">
      <div className="bg-bg-overlay border border-border-default rounded-lg w-full max-w-md mx-4 shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b border-border-default">
          <h2 className="font-medium text-text-primary">Import SSO Data</h2>
          <button onClick={onClose} className="p-1 hover:bg-bg-hover rounded interactive focus-ring">
            <X className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
        
        <div className="p-4">
          <div 
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
              dragActive ? "border-accent bg-accent/10" : "border-border-default hover:border-border-strong",
              file && "border-success bg-success/10"
            )}
          >
            <input 
              ref={inputRef}
              type="file" 
              accept=".csv"
              onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
              className="hidden"
            />
            
            {file ? (
              <div className="flex flex-col items-center gap-2">
                <FileText className="w-8 h-8 text-success" />
                <p className="text-sm text-text-primary font-medium">{file.name}</p>
                <p className="text-xs text-text-tertiary">{(file.size / 1024).toFixed(1)} KB</p>
                <button 
                  onClick={() => setFile(null)}
                  className="text-xs text-error hover:underline mt-2"
                >
                  Remove
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 text-text-tertiary mx-auto mb-3" />
                <p className="text-sm text-text-primary mb-1">Drop CSV file here</p>
                <p className="text-xs text-text-tertiary mb-3">or</p>
                <label 
                  htmlFor="file-input"
                  className="inline-flex items-center px-3 py-1.5 bg-bg-base border border-border-default rounded-md text-xs font-medium text-text-secondary hover:text-text-primary hover:border-border-strong interactive cursor-pointer"
                >
                  Browse files
                </label>
                <input 
                  id="file-input"
                  type="file" 
                  accept=".csv"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                  className="hidden"
                />
                <p className="text-xs text-text-tertiary mt-3">Format: app_name,login_count</p>
              </>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-end gap-2 p-4 border-t border-border-default">
          <button 
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-text-secondary hover:text-text-primary interactive focus-ring rounded-md"
          >
            Cancel
          </button>
          <button 
            onClick={handleSubmit}
            disabled={!file || parsing}
            className="px-4 py-2 bg-accent text-black text-xs font-medium rounded-full hover:bg-accent-hover disabled:opacity-50 disabled:cursor-not-allowed interactive focus-ring flex items-center gap-2"
          >
            {parsing ? (
              <>
                <div className="w-3 h-3 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                Parsing...
              </>
            ) : (
              'Import Data'
            )}
          </button>
        </div>
      </div>
    </div>
  )
}