import { useState, useEffect, useCallback } from 'react'

export function useLocalStorage(key, initialValue) {
  // Get value from localStorage or use initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = useCallback((value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      
      setStoredValue(valueToStore)
      
      // Save to localStorage
      if (valueToStore === undefined) {
        window.localStorage.removeItem(key)
      } else {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])

  // Remove value from localStorage
  const removeValue = useCallback(() => {
    try {
      window.localStorage.removeItem(key)
      setStoredValue(undefined)
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error)
    }
  }, [key])

  return [storedValue, setValue, removeValue]
}

// Hook for persisting form data
export function useFormPersistence(formId, initialValues = {}) {
  const [formData, setFormData] = useLocalStorage(`form-${formId}`, initialValues)

  const updateField = useCallback((fieldName, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }))
  }, [setFormData])

  const updateFields = useCallback((updates) => {
    setFormData(prev => ({
      ...prev,
      ...updates
    }))
  }, [setFormData])

  const resetForm = useCallback(() => {
    setFormData(initialValues)
  }, [setFormData, initialValues])

  const clearForm = useCallback(() => {
    setFormData({})
  }, [setFormData])

  return {
    formData,
    updateField,
    updateFields,
    resetForm,
    clearForm
  }
}

// Hook for persisting assessment responses
export function useAssessmentPersistence(assessmentId, candidateId) {
  const key = `assessment-${assessmentId}-${candidateId}`
  const [responses, setResponses] = useLocalStorage(key, {})

  const updateResponse = useCallback((questionId, value) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: value
    }))
  }, [setResponses])

  const getResponse = useCallback((questionId) => {
    return responses[questionId] || ''
  }, [responses])

  const clearResponses = useCallback(() => {
    setResponses({})
  }, [setResponses])

  const saveProgress = useCallback((progress) => {
    setResponses(prev => ({
      ...prev,
      __progress: progress,
      __lastSaved: new Date().toISOString()
    }))
  }, [setResponses])

  const getProgress = useCallback(() => {
    return responses.__progress || 0
  }, [responses])

  const getLastSaved = useCallback(() => {
    return responses.__lastSaved ? new Date(responses.__lastSaved) : null
  }, [responses])

  return {
    responses,
    updateResponse,
    getResponse,
    clearResponses,
    saveProgress,
    getProgress,
    getLastSaved
  }
}

// Hook for persisting user preferences
export function useUserPreferences() {
  const [preferences, setPreferences] = useLocalStorage('user-preferences', {
    theme: 'light',
    sidebarOpen: true,
    candidatesView: 'list',
    pageSize: 20,
    notifications: true
  })

  const updatePreference = useCallback((key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }))
  }, [setPreferences])

  const resetPreferences = useCallback(() => {
    setPreferences({
      theme: 'light',
      sidebarOpen: true,
      candidatesView: 'list',
      pageSize: 20,
      notifications: true
    })
  }, [setPreferences])

  return {
    preferences,
    updatePreference,
    resetPreferences
  }
}

// Hook for auto-saving data with debouncing
export function useAutoSave(data, saveFunction, delay = 2000) {
  const [isSaving, setIsSaving] = useState(false)
  const [lastSaved, setLastSaved] = useState(null)

  useEffect(() => {
    const timeoutId = setTimeout(async () => {
      if (data && Object.keys(data).length > 0) {
        setIsSaving(true)
        try {
          await saveFunction(data)
          setLastSaved(new Date())
        } catch (error) {
          console.error('Auto-save failed:', error)
        } finally {
          setIsSaving(false)
        }
      }
    }, delay)

    return () => clearTimeout(timeoutId)
  }, [data, saveFunction, delay])

  return {
    isSaving,
    lastSaved
  }
}