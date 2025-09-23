TalentFlow - Mini Hiring Platform

TalentFlow is a frontend-only hiring platform built with React and Vite. It provides job management, candidate pipeline tracking, and assessment creation — all powered by a mock API (MSW) and local persistence.

🌐 Live Demo
Try it here:  https://entnt-dd85.onrender.com/



=>FEATURES:-

1.Jobs

 Paginated job listings with filters (title, status, tags)
 Create and edit jobs with validation and slug generation
 Archive / unarchive support
 Drag-and-drop job ordering with rollback on failure
 Direct navigation (/jobs/:jobId)
 Job detail view

2.Candidate Pipeline

 Virtualized candidate list (scales to 1000+ records)
 Client-side search with text highlighting
 Kanban board with drag-and-drop between stages
 Candidate profiles with activity timeline
 Notes system with @mentions (display only)
 Stage tracking with visual markers

3.Assessments

 Drag-and-drop assessment builder
 Six question types: single choice, multi-choice, short text, long text, numeric, file upload
 Live preview of candidate view
 Basic conditional logic
 Validation and progress tracking
 Auto-save responses

4.Extras

 Mock API using MSW with latency + error simulation
 IndexedDB persistence via Dexie
 Optimistic UI updates with rollback
 Virtualized lists for performance
 Smooth animations (Framer Motion)
 Error boundaries for safe recovery




=>TECH STACK:-

 Category       | Technology                         
 -------------- | --------------------- 
 Framework      | React 18 + Vite                    
 Language       | JavaScript                         
 Styling        | Tailwind CSS v4                    
 State          | Zustand                            
 Animations     | Framer Motion                      
 Forms          | React Hook Form + Zod              
 Data           | TanStack Query + Dexie (IndexedDB) 
 Mock API       | MSW (Mock Service Worker)          
 Drag & Drop    | @dnd-kit                           
 Virtualization | @tanstack/react-virtual            
 Routing        | React Router DOM      




=>SETUP:-

Prerequisites-

Node.js 18+
Browser with IndexedDB support

Installation-
# Create project
npm create vite@latest talentflow -- --template react
cd talentflow

# Install dependencies
npm install react-router-dom zustand framer-motion react-hook-form zod @tanstack/react-query @tanstack/react-virtual msw dexie @faker-js/faker @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities sonner

Development-
 npm run dev

Runs at ---  http://localhost:5173 with:

25 seeded jobs
1000+ candidates
3 sample assessments
Mock API (MSW) with delays and error simulation




=>PROJECT STRUCTURE:-


src/
├── components/      # UI and feature components
│   ├── jobs/
│   ├── candidates/
│   ├── assessments/
│   └── common/
├── hooks/           # Custom React hooks
├── pages/           # Route-level components
├── services/        # API + database logic
├── store/           # Zustand state slices
└── utils/           # Helpers and validation



=>LIMITATIONS:-

File uploads are stubbed (no storage)
No authentication system
Limited mobile responsiveness


=>FUTURE ENHANCEMENTS:-

Authentication and user roles
Real-time collaboration with WebSockets
Advanced filtering and search
Bulk candidate operations
Export to PDF/Excel
Calendar + scheduling
Analytics dashboard




=>PERFORMANCE:-

Handles 1000+ candidates with smooth scrolling
Initial load: ~2-3s for seeding data
IndexedDB storage size: ~50MB+ supported
Bundle size: ~2.5MB (gzipped ~800KB)




=>TESTING:-

Suggested setup-
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event

Types of Tests

Unit: hooks, utils, validation
Integration: component interactions
Performance: virtualization and large datasets




=>DEPLOYMENT:-

Build for production:
  npm run build

Deployment on Render

Push the project to GitHub/GitLab.
Create a new Static Site on Render
Connect your repository and select the Vite build command:
  npm install && npm run build

Set the publish directory to:
   dist

Render will deploy your app and provide a live URL.
