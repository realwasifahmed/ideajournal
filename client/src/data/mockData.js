export const mockUser = {
  _id: 'mock-user-001',
  email: 'wasif@example.com',
  createdAt: '2024-01-15T08:00:00Z',
}

export const mockIdeas = [
  {
    _id: 'idea-001',
    userId: 'mock-user-001',
    title: 'AI-Powered Content Repurposer',
    slug: 'ai-powered-content-repurposer',
    status: 'active',
    category: 'SaaS',
    coverImage: null,
    description: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'A tool that automatically transforms long-form content into multiple formats.' },
          ],
        },
      ],
    },
    metadata: { 'Target Audience': 'Content creators', 'MRR Goal': '$10K' },
    dropReason: null,
    droppedAt: null,
    tags: ['AI', 'Content', 'SaaS'],
    createdAt: '2024-03-10T10:30:00Z',
    updatedAt: '2024-05-20T14:15:00Z',
    updatesCount: 3,
  },
  {
    _id: 'idea-002',
    userId: 'mock-user-001',
    title: 'Local Food Delivery App for Small Towns',
    slug: 'local-food-delivery-small-towns',
    status: 'researching',
    category: 'App',
    coverImage: null,
    description: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Hyper-local food delivery focusing on towns under 50k population.' },
          ],
        },
      ],
    },
    metadata: { 'Launch City': 'Springfield', 'Competitors': 'DoorDash, UberEats' },
    dropReason: null,
    droppedAt: null,
    tags: ['Food', 'Delivery', 'Mobile'],
    createdAt: '2024-04-05T09:00:00Z',
    updatedAt: '2024-05-18T11:20:00Z',
    updatesCount: 1,
  },
  {
    _id: 'idea-003',
    userId: 'mock-user-001',
    title: 'Freelance Invoice Automation',
    slug: 'freelance-invoice-automation',
    status: 'active',
    category: 'SaaS',
    coverImage: null,
    description: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Smart invoicing that reads contracts and auto-generates payment schedules.' },
          ],
        },
      ],
    },
    metadata: { 'Pricing Model': 'Freemium', 'Integration': 'Stripe, PayPal' },
    dropReason: null,
    droppedAt: null,
    tags: ['Finance', 'Freelance', 'Automation'],
    createdAt: '2024-02-20T16:45:00Z',
    updatedAt: '2024-05-22T08:30:00Z',
    updatesCount: 5,
  },
  {
    _id: 'idea-004',
    userId: 'mock-user-001',
    title: 'Sustainable Packaging Marketplace',
    slug: 'sustainable-packaging-marketplace',
    status: 'paused',
    category: 'Physical',
    coverImage: null,
    description: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'B2B marketplace connecting brands with eco-friendly packaging suppliers.' },
          ],
        },
      ],
    },
    metadata: { 'Market': 'B2B', 'Focus': 'Eco-friendly' },
    dropReason: null,
    droppedAt: null,
    tags: ['Sustainability', 'B2B', 'Marketplace'],
    createdAt: '2024-01-28T13:00:00Z',
    updatedAt: '2024-04-15T10:00:00Z',
    updatesCount: 0,
  },
  {
    _id: 'idea-005',
    userId: 'mock-user-001',
    title: 'Micro-SaaS for Dentist Appointment Reminders',
    slug: 'dentist-appointment-reminders',
    status: 'dropped',
    category: 'SaaS',
    coverImage: null,
    description: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Automated SMS and email reminders for dental practices.' },
          ],
        },
      ],
    },
    metadata: { 'Channel': 'SMS, Email', 'Price': '$29/mo' },
    dropReason: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Market too saturated. Existing players have strong lock-in with dental software.' },
          ],
        },
      ],
    },
    droppedAt: '2024-05-01T12:00:00Z',
    tags: ['Healthcare', 'SMS', 'Micro-SaaS'],
    createdAt: '2024-03-01T11:00:00Z',
    updatedAt: '2024-05-01T12:00:00Z',
    updatesCount: 2,
  },
  {
    _id: 'idea-006',
    userId: 'mock-user-001',
    title: 'YouTube Thumbnail A/B Testing Tool',
    slug: 'youtube-thumbnail-ab-testing',
    status: 'active',
    category: 'Content',
    coverImage: null,
    description: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Test multiple thumbnails and auto-pick the winner based on CTR.' },
          ],
        },
      ],
    },
    metadata: { 'Platform': 'YouTube', 'Metric': 'CTR' },
    dropReason: null,
    droppedAt: null,
    tags: ['YouTube', 'Content', 'A/B Testing'],
    createdAt: '2024-05-10T09:30:00Z',
    updatedAt: '2024-05-25T16:00:00Z',
    updatesCount: 1,
  },
  {
    _id: 'idea-007',
    userId: 'mock-user-001',
    title: 'Personal Finance Coach App',
    slug: 'personal-finance-coach-app',
    status: 'researching',
    category: 'App',
    coverImage: null,
    description: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'AI coach that analyzes spending patterns and gives personalized advice.' },
          ],
        },
      ],
    },
    metadata: { 'Monetization': 'Subscription', 'AI Model': 'GPT-4' },
    dropReason: null,
    droppedAt: null,
    tags: ['Finance', 'AI', 'Mobile'],
    createdAt: '2024-04-20T14:00:00Z',
    updatedAt: '2024-05-21T10:45:00Z',
    updatesCount: 0,
  },
  {
    _id: 'idea-008',
    userId: 'mock-user-001',
    title: 'Remote Team Culture Platform',
    slug: 'remote-team-culture-platform',
    status: 'active',
    category: 'SaaS',
    coverImage: null,
    description: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Virtual watercooler, team celebrations, and culture metrics for remote teams.' },
          ],
        },
      ],
    },
    metadata: { 'Team Size': '10-500', 'Integrations': 'Slack, Discord' },
    dropReason: null,
    droppedAt: null,
    tags: ['Remote Work', 'HR', 'Team Building'],
    createdAt: '2024-02-10T08:15:00Z',
    updatedAt: '2024-05-24T13:30:00Z',
    updatesCount: 4,
  },
]

export const mockUpdates = [
  {
    _id: 'update-001',
    ideaId: 'idea-001',
    userId: 'mock-user-001',
    title: 'Competitor Analysis Complete',
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Analyzed 12 competitors. Key differentiator: our AI understands context, not just templates.' },
          ],
        },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    ],
    embeds: [
      {
        url: 'https://www.notion.so',
        title: 'Notion – The all-in-one workspace',
        description: 'A new tool that blends your everyday work apps into one.',
        image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=200&h=150&fit=crop',
        siteName: 'Notion',
      },
    ],
    createdAt: '2024-05-20T14:15:00Z',
  },
  {
    _id: 'update-002',
    ideaId: 'idea-001',
    userId: 'mock-user-001',
    title: 'First Landing Page Mockup',
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Designed the hero section in Figma. Going with a clean, minimal approach.' },
          ],
        },
      ],
    },
    images: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop',
    ],
    embeds: [],
    createdAt: '2024-04-15T10:00:00Z',
  },
  {
    _id: 'update-003',
    ideaId: 'idea-001',
    userId: 'mock-user-001',
    title: 'Initial Idea Validation',
    content: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Posted in 3 creator communities. 47 people said they would pay for this.' },
          ],
        },
      ],
    },
    images: [],
    embeds: [],
    createdAt: '2024-03-12T09:00:00Z',
  },
]
