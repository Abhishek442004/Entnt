import { motion as Motion } from 'framer-motion'
import { useState } from 'react'
import { MessageSquare, Send, AtSign } from 'lucide-react'
import { Button } from '../ui/button'
import { Textarea } from '../ui/textarea'
import { Badge } from '../ui/badge'
import { SkeletonListItem } from '../common/LoadingSpinner'
import { useCandidate } from '../../hooks/useCandidates'
import { formatRelativeTime, extractMentions, formatMentions } from '../../lib/utils'
import { MOCK_MENTIONS } from '../../utils/constants'
import { validateNote } from '../../utils/validation'
import { toast } from 'sonner'

function NotesSection({ candidateId, notes = [], loading }) {
  const [newNote, setNewNote] = useState('')
  const [showMentions, setShowMentions] = useState(false)
  const { addNote, isAddingNote } = useCandidate(candidateId)

  const handleNoteSubmit = async () => {
    if (!newNote.trim()) return

    const validation = validateNote({ content: newNote })
    if (!validation.success) {
      toast.error('Please enter a valid note')
      return
    }

    try {
      const mentions = extractMentions(newNote)
      await addNote({
        content: newNote,
        mentions,
        createdAt: new Date()
      })
      setNewNote('')
      toast.success('Note added successfully!')
    } catch {
      toast.error('Failed to add note')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      handleNoteSubmit()
    }

    // Show mentions on @ symbol
    if (e.key === '@') {
      setShowMentions(true)
    }
  }

  const insertMention = (mention) => {
    const newText = newNote + `@${mention.name} `
    setNewNote(newText)
    setShowMentions(false)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.15 }
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <SkeletonListItem key={`notes-skeleton-${i}`} />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Add New Note */}
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15 }}
        className="space-y-4"
      >
        <div className="relative">
          <Textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add a note about this candidate... Use @name to mention someone"
            rows={3}
            className="resize-none"
          />
          
          {/* Mentions Dropdown */}
          {showMentions && (
            <Motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.1 }}
              className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-40 overflow-y-auto"
            >
              {MOCK_MENTIONS.map((mention) => (
                <button
                  key={mention.id}
                  onClick={() => insertMention(mention)}
                  className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center space-x-2 transition-colors duration-150"
                >
                  <AtSign className="h-4 w-4 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">{mention.name}</p>
                    <p className="text-xs text-gray-500">{mention.email}</p>
                  </div>
                </button>
              ))}
            </Motion.div>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">
            <kbd className="px-2 py-1 bg-gray-100 rounded text-xs">Cmd+Enter</kbd> to send
          </div>
          <Button 
            onClick={handleNoteSubmit}
            disabled={!newNote.trim() || isAddingNote}
            size="sm"
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isAddingNote ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Adding...
              </>
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Add Note
              </>
            )}
          </Button>
        </div>
      </Motion.div>

      {/* Notes List */}
      {notes.length > 0 ? (
        <Motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {notes.map((note) => (
            <Motion.div
              key={note.id}
              variants={itemVariants}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-blue-700 font-semibold text-sm">
                      {note.authorName?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {note.authorName || 'Unknown User'}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatRelativeTime(note.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
              
              <div 
                className="text-gray-700 prose prose-sm max-w-none"
                dangerouslySetInnerHTML={{
                  __html: formatMentions(note.content, MOCK_MENTIONS)
                }}
              />
              
              {note.mentions && note.mentions.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {note.mentions.map((mention, index) => (
                    <Badge key={`${note.id}-mention-${index}`} variant="outline" className="text-xs">
                      @{mention}
                    </Badge>
                  ))}
                </div>
              )}
            </Motion.div>
          ))}
        </Motion.div>
      ) : (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.15 }}
          className="text-center py-8"
        >
          <MessageSquare className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No notes yet</p>
          <p className="text-sm text-gray-400 mt-2">
            Add your first note about this candidate above
          </p>
        </Motion.div>
      )}
    </div>
  )
}

export default NotesSection