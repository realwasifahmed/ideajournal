// Driver.js tour steps for Idea Journal onboarding
// Each step targets an element via CSS selector and shows a tooltip

export const tourSteps = [
  // ===== DASHBOARD =====
  {
    element: '[data-tour="new-idea-btn"]',
    popover: {
      title: 'Create a New Idea',
      description:
        'Start documenting your startup concepts here. Add a title, category, cover image, rich description, tags, and custom fields.',
      side: 'bottom',
      align: 'end',
    },
  },
  {
    element: '[data-tour="stats-bar"]',
    popover: {
      title: 'Your Idea Stats',
      description:
        'Track how many ideas you have across all statuses — Total, Active, Researching, Dropped, and Paused.',
      side: 'bottom',
      align: 'start',
    },
  },
  {
    element: '[data-tour="filter-tabs"]',
    popover: {
      title: 'Filter by Status',
      description:
        'Quickly switch between Active, Researching, Dropped, and Paused ideas to focus on what matters.',
      side: 'bottom',
      align: 'start',
    },
  },
  {
    element: '[data-tour="search-input"]',
    popover: {
      title: 'Search Ideas',
      description: 'Type to filter your ideas by title in real-time.',
      side: 'bottom',
      align: 'end',
    },
  },
  {
    element: '[data-tour="idea-grid"]',
    popover: {
      title: 'Your Ideas',
      description:
        'Each card shows your idea at a glance. Click any card to view details, edit, or add timeline updates.',
      side: 'top',
      align: 'start',
    },
  },

  // ===== HEADER / ACCOUNT =====
  {
    element: '[data-tour="user-menu"]',
    popover: {
      title: 'Your Profile Menu',
      description:
        'Access Account Settings to update your display name and upload an avatar. You can also sign out from here.',
      side: 'bottom',
      align: 'end',
    },
  },

  // ===== IDEA DETAIL (shown when user navigates to an idea) =====
  {
    element: '[data-tour="idea-description"]',
    popover: {
      title: 'Idea Description',
      description:
        'Your full idea write-up lives here. Use the rich text editor to format, add images, links, tables, and embeds.',
      side: 'top',
      align: 'start',
    },
  },
  {
    element: '[data-tour="post-update-btn"]',
    popover: {
      title: 'Post an Update',
      description:
        'Track progress on your idea by posting timeline updates. Add milestones, research findings, pivot notes, or images.',
      side: 'bottom',
      align: 'end',
    },
  },
  {
    element: '[data-tour="timeline"]',
    popover: {
      title: 'Idea Timeline',
      description:
        'A chronological feed of all updates, milestones, and status changes. Edit or delete any entry. System events like Archive and Revive appear here too.',
      side: 'top',
      align: 'start',
    },
  },
  {
    element: '[data-tour="edit-idea-btn"]',
    popover: {
      title: 'Edit Your Idea',
      description:
        'Change the title, category, cover image, description, tags, or custom fields anytime.',
      side: 'bottom',
      align: 'end',
    },
  },
  {
    element: '[data-tour="archive-btn"]',
    popover: {
      title: 'Archive or Revive',
      description:
        'Drop an idea when you decide not to pursue it — you will document why. Revive it later if things change. Each action creates a timeline entry.',
      side: 'bottom',
      align: 'end',
    },
  },

  // ===== ACCOUNT PAGE =====
  {
    element: '[data-tour="avatar-upload"]',
    popover: {
      title: 'Upload Your Avatar',
      description:
        'Click your avatar to upload a profile picture. It appears in the header and makes the app feel more personal.',
      side: 'bottom',
      align: 'center',
    },
  },
  {
    element: '[data-tour="name-input"]',
    popover: {
      title: 'Set Your Name',
      description:
        'Add a display name so the dashboard greets you properly. Your email stays locked for security.',
      side: 'bottom',
      align: 'start',
    },
  },
]

// Steps shown only on the Dashboard page
export const dashboardSteps = tourSteps.filter((s) =>
  ['new-idea-btn', 'stats-bar', 'filter-tabs', 'search-input', 'idea-grid', 'user-menu'].some((id) =>
    s.element.includes(id)
  )
)

// Steps shown only on the Idea Detail page
export const ideaDetailSteps = tourSteps.filter((s) =>
  ['idea-description', 'post-update-btn', 'timeline', 'edit-idea-btn', 'archive-btn'].some((id) =>
    s.element.includes(id)
  )
)

// Steps shown only on the Account page
export const accountSteps = tourSteps.filter((s) =>
  ['avatar-upload', 'name-input'].some((id) => s.element.includes(id))
)
