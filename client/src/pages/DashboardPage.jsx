import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useIdeaStore from '../store/ideaStore'
import useAuthStore from '../store/authStore'
import StatsBar from '../components/dashboard/StatsBar'
import FilterTabs from '../components/dashboard/FilterTabs'
import EmptyState from '../components/dashboard/EmptyState'
import IdeaCard from '../components/ideas/IdeaCard'
import Button from '../components/ui/Button'
import { useDashboardTour } from '../components/onboarding/OnboardingTour'
import { Plus, Search, Loader2 } from 'lucide-react'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const {
    ideas,
    stats,
    filters,
    isLoading,
    error,
    fetchIdeas,
    setFilters,
    clearError,
  } = useIdeaStore()
  const startDashboardTour = useDashboardTour()

  useEffect(() => {
    fetchIdeas()
  }, [fetchIdeas])

  useEffect(() => {
    return () => clearError()
  }, [clearError])

  useEffect(() => {
    // Start tour once user is loaded and ideas are fetched
    if (user && !isLoading) {
      startDashboardTour()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  const handleSearch = (e) => {
    setFilters({ search: e.target.value })
  }

  const handleFilterChange = (status) => {
    setFilters({ status })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
            Dashboard
          </h1>
          <p className="mt-1 text-sm text-text-secondary">
            Welcome back, {user?.name?.split(' ')[0] || user?.email?.split('@')[0] || 'Creator'}
          </p>
        </div>
        <Button onClick={() => navigate('/ideas/new')} data-tour="new-idea-btn">
          <Plus className="mr-2 h-4 w-4" />
          New Idea
        </Button>
      </div>

      {/* Stats */}
      <div data-tour="stats-bar">
        <StatsBar stats={stats} />
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div data-tour="filter-tabs">
          <FilterTabs active={filters.status} onChange={handleFilterChange} />
        </div>

        <div className="relative" data-tour="search-input">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            placeholder="Search ideas..."
            value={filters.search}
            onChange={handleSearch}
            className="w-full rounded-md border border-border bg-surface py-2 pl-9 pr-3 text-sm text-text-primary placeholder-text-tertiary transition-all duration-150 ease-out focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 sm:w-64"
          />
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Loading */}
      {isLoading && ideas.length === 0 && (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="h-8 w-8 animate-spin text-brand" />
        </div>
      )}

      {/* Empty state */}
      {!isLoading && ideas.length === 0 && !error && <EmptyState />}

      {/* Idea Grid */}
      {ideas.length > 0 && (
        <div data-tour="idea-grid" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ideas.map((idea) => (
            <IdeaCard key={idea._id} idea={idea} />
          ))}
        </div>
      )}
    </div>
  )
}
