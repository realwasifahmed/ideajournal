import { driver } from 'driver.js'
import 'driver.js/dist/driver.css'
import useAuthStore from '../../store/authStore'
import { dashboardSteps, ideaDetailSteps, accountSteps } from './tourConfig'

const LOCAL_KEY = 'idea-journal-onboarding'

function getLocalSteps() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}')
  } catch {
    return {}
  }
}

function saveLocalStep(tourId, stepIndex) {
  const steps = getLocalSteps()
  steps[tourId] = stepIndex
  localStorage.setItem(LOCAL_KEY, JSON.stringify(steps))
}

function getLocalStep(tourId) {
  return getLocalSteps()[tourId] ?? -1
}

function isLocallyCompleted(tourId, totalSteps) {
  return getLocalStep(tourId) >= totalSteps - 1
}

function createDriverInstance(steps, onNext) {
  return driver({
    showProgress: true,
    showButtons: ['next', 'previous', 'close'],
    allowClose: true,
    overlayClickNext: false,
    stagePadding: 4,
    popoverClass: 'idea-journal-tour',
    progressText: '{{current}} of {{total}}',
    steps,
    onHighlighted: (element, step, opts) => {
      const index = opts.state.activeIndex ?? 0
      onNext(index)
    },
  })
}

function shouldStartTour(tourId, totalSteps) {
  // Check localStorage first (instant, no re-renders)
  if (isLocallyCompleted(tourId, totalSteps)) return false

  // Fallback to backend state
  const { getOnboardingStep, isTourCompleted } = useAuthStore.getState()
  if (isTourCompleted(tourId, totalSteps)) return false

  // If backend has a step saved but local doesn't, sync local
  const backendStep = getOnboardingStep(tourId)
  if (backendStep > getLocalStep(tourId)) {
    saveLocalStep(tourId, backendStep)
  }

  return !isLocallyCompleted(tourId, totalSteps)
}

function startTour(tourId, allSteps) {
  const totalSteps = allSteps.length

  if (!shouldStartTour(tourId, totalSteps)) return

  const lastStep = getLocalStep(tourId)
  const startIndex = lastStep >= 0 ? lastStep : 0

  setTimeout(() => {
    if (isLocallyCompleted(tourId, totalSteps)) return

    const visibleSteps = allSteps.filter((s) => {
      const el = document.querySelector(s.element)
      return el && el.offsetParent !== null
    })
    if (visibleSteps.length === 0) return

    // If already at or past the last visible step, mark complete
    if (lastStep >= visibleSteps.length - 1) {
      saveLocalStep(tourId, visibleSteps.length - 1)
      return
    }

    const adjustedStart = Math.min(startIndex, visibleSteps.length - 1)
    const { saveOnboardingStep } = useAuthStore.getState()

    const d = createDriverInstance(visibleSteps, (stepIndex) => {
      // Save to localStorage immediately (no delay, no re-renders)
      saveLocalStep(tourId, stepIndex)
      // Sync to backend in background (fire and forget)
      saveOnboardingStep(tourId, stepIndex).catch(() => {})
    })

    d.drive(adjustedStart)
  }, 600)
}

// ===== Dashboard Tour =====
export function useDashboardTour() {
  return () => startTour('dashboard', dashboardSteps)
}

// ===== Idea Detail Tour =====
export function useIdeaDetailTour() {
  return () => startTour('idea-detail', ideaDetailSteps)
}

// ===== Account Tour =====
export function useAccountTour() {
  return () => startTour('account', accountSteps)
}

// Reset for testing
export function resetOnboarding() {
  localStorage.removeItem(LOCAL_KEY)
}
