export const createUiSlice = (set, get) => ({
  ui: {
    sidebarOpen: true,
    modals: {
      jobModal: {
        open: false,
        mode: 'create', // 'create' | 'edit'
        jobId: null
      },
      candidateModal: {
        open: false,
        mode: 'create',
        candidateId: null
      },
      confirmModal: {
        open: false,
        title: '',
        message: '',
        onConfirm: null,
        onCancel: null
      }
    },
    toast: {
      show: false,
      message: '',
      type: 'info' // 'info' | 'success' | 'error' | 'warning'
    },
    loading: {
      global: false,
      jobs: false,
      candidates: false,
      assessments: false
    },
    theme: 'light',
    view: {
      candidates: 'list' // 'list' | 'kanban'
    }
  },

  // Sidebar actions
  toggleSidebar: () => {
    set(state => ({
      ui: {
        ...state.ui,
        sidebarOpen: !state.ui.sidebarOpen
      }
    }))
  },

  setSidebarOpen: (open) => {
    set(state => ({
      ui: {
        ...state.ui,
        sidebarOpen: open
      }
    }))
  },

  // Modal actions
  openJobModal: (mode = 'create', jobId = null) => {
    set(state => ({
      ui: {
        ...state.ui,
        modals: {
          ...state.ui.modals,
          jobModal: {
            open: true,
            mode,
            jobId
          }
        }
      }
    }))
  },

  closeJobModal: () => {
    set(state => ({
      ui: {
        ...state.ui,
        modals: {
          ...state.ui.modals,
          jobModal: {
            open: false,
            mode: 'create',
            jobId: null
          }
        }
      }
    }))
  },

  openCandidateModal: (mode = 'create', candidateId = null) => {
    set(state => ({
      ui: {
        ...state.ui,
        modals: {
          ...state.ui.modals,
          candidateModal: {
            open: true,
            mode,
            candidateId
          }
        }
      }
    }))
  },

  closeCandidateModal: () => {
    set(state => ({
      ui: {
        ...state.ui,
        modals: {
          ...state.ui.modals,
          candidateModal: {
            open: false,
            mode: 'create',
            candidateId: null
          }
        }
      }
    }))
  },

  openConfirmModal: (title, message, onConfirm, onCancel = null) => {
    set(state => ({
      ui: {
        ...state.ui,
        modals: {
          ...state.ui.modals,
          confirmModal: {
            open: true,
            title,
            message,
            onConfirm,
            onCancel
          }
        }
      }
    }))
  },

  closeConfirmModal: () => {
    set(state => ({
      ui: {
        ...state.ui,
        modals: {
          ...state.ui.modals,
          confirmModal: {
            open: false,
            title: '',
            message: '',
            onConfirm: null,
            onCancel: null
          }
        }
      }
    }))
  },

  // Toast actions
  showToast: (message, type = 'info') => {
    set(state => ({
      ui: {
        ...state.ui,
        toast: {
          show: true,
          message,
          type
        }
      }
    }))

    // Auto hide toast after 3 seconds
    setTimeout(() => {
      set(state => ({
        ui: {
          ...state.ui,
          toast: {
            ...state.ui.toast,
            show: false
          }
        }
      }))
    }, 3000)
  },

  hideToast: () => {
    set(state => ({
      ui: {
        ...state.ui,
        toast: {
          ...state.ui.toast,
          show: false
        }
      }
    }))
  },

  // Loading actions
  setGlobalLoading: (loading) => {
    set(state => ({
      ui: {
        ...state.ui,
        loading: {
          ...state.ui.loading,
          global: loading
        }
      }
    }))
  },

  setJobsLoading: (loading) => {
    set(state => ({
      ui: {
        ...state.ui,
        loading: {
          ...state.ui.loading,
          jobs: loading
        }
      }
    }))
  },

  setCandidatesLoading: (loading) => {
    set(state => ({
      ui: {
        ...state.ui,
        loading: {
          ...state.ui.loading,
          candidates: loading
        }
      }
    }))
  },

  setAssessmentsLoading: (loading) => {
    set(state => ({
      ui: {
        ...state.ui,
        loading: {
          ...state.ui.loading,
          assessments: loading
        }
      }
    }))
  },

  // Theme actions
  toggleTheme: () => {
    set(state => ({
      ui: {
        ...state.ui,
        theme: state.ui.theme === 'light' ? 'dark' : 'light'
      }
    }))
  },

  setTheme: (theme) => {
    set(state => ({
      ui: {
        ...state.ui,
        theme
      }
    }))
  },

  // View actions
  setCandidatesView: (view) => {
    set(state => ({
      ui: {
        ...state.ui,
        view: {
          ...state.ui.view,
          candidates: view
        }
      }
    }))
  }
})