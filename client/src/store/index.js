import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Assessment Store
export const useAssessmentStore = create(
  persist(
    (set) => ({
      currentStep: 1,
      answers: {
        basic: {},
        education: {},
        interests: [],
        skills: [],
        constraints: [],
        preferredWork: []
      },
      setStep: (step) => set({ currentStep: step }),
      nextStep: () => set((state) => ({ currentStep: Math.min(6, state.currentStep + 1) })),
      prevStep: () => set((state) => ({ currentStep: Math.max(1, state.currentStep - 1) })),
      saveAnswers: (stepKey, data) => set((state) => ({
        answers: { ...state.answers, [stepKey]: data }
      })),
      resetAssessment: () => set({ currentStep: 1, answers: { basic: {}, education: {}, interests: [], skills: [], constraints: [], preferredWork: [] } })
    }),
    { name: 'assessment-storage' }
  )
);

// Career Store
export const useCareerStore = create((set) => ({
  recommendations: [],
  isLoading: false,
  error: null,
  setRecommendations: (data) => set({ recommendations: data }),
  setLoading: (status) => set({ isLoading: status }),
  setError: (error) => set({ error })
}));

// Jobs Store
export const useJobsStore = create((set) => ({
  jobs: [],
  filters: { city: '', remote: false, fresher: false, minSalary: 0, category: '' },
  isLoading: false,
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  setJobs: (jobs) => set({ jobs }),
  setLoading: (status) => set({ isLoading: status })
}));

// Profile Store
export const useProfileStore = create((set) => ({
  profile: null,
  isLoading: false,
  setProfile: (profile) => set({ profile }),
  setLoading: (status) => set({ isLoading: status })
}));

// Admin Store
export const useAdminStore = create((set) => ({
  users: [],
  careers: [],
  jobs: [],
  analytics: null,
  isLoading: false,
  setUsers: (users) => set({ users }),
  setCareers: (careers) => set({ careers }),
  setJobs: (jobs) => set({ jobs }),
  setAnalytics: (analytics) => set({ analytics }),
  setLoading: (status) => set({ isLoading: status })
}));
