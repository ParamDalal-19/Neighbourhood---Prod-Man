import { PostItem, ActivityNotification, UserProfile, NeighborhoodLocation } from '../types';

export const ASSET_IMAGES = {
  heroIllustration: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdbjKsymPKRhZNpYHOcuEQc9Bc05J9m_1tnRYCy5OI1bOponu8ayCGdp-hroegv6dHp-NvB8TccPbIlXWTdl-kvdDVSf_5lzBohGpADO5T5gbCeqDULVQu2J_m_NV3suaQO1Vq3ZipckdgzXTAvjKSjNTW3qy6u3JlUlC2vawyDtc11YRuOGOENfFOLiqy5KTGyR1_Vp8-jfiGElr_x10G5wE4Ky0XvY_Qsz8B4F5esxpActP3xa_A",
  mapBackground: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkMtjyTHEA9D1jWphXI-k3GYaYb0G5UZGEeU2QcRjE7ZRHJikodgRn7BgsHns5ecBtT2WRqw3fVNd4v1wemXBwFtJMeTGETkTWjMs2Vz5gc6BGD0EJcHm-07QnSz6BjCGJu9Sc-D60JS5btY5-nDvLCJmB6cwFBA0ELeNNZQ6BXg-z8coEForq6CU0c_UHQkyTZ2ZofK2qXVX6vMaRfhCV19mp867HZzc08C3bHKKFjfJiCl5g4W8p",
  createPostBanner: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUojza4IMhB58rB9p-di49NjRFZSwvqR8kNZG7HukyEn_OpfFmxQtvRELpl_eR7Z8Q1C8xzwYkOPNAXeROeJKp2kIKXOqospPLNO2tMlKlM-tYxqSzQC85X7VF3SFjZi1YKFsTNI-2Ye56H4m9om6waou1HcfavVImhND8-YdiMKEcRuycPvVh9VUXoxnbdcanr4efuNsIc9lUiq9czJtw7VZo7ZFwpWt1097SX_THxhK8Y7WoN3D6",
  userParam: "https://lh3.googleusercontent.com/aida-public/AB6AXuA2Nf3olOfVyjoXS8mYtXG-zhmiTeqKmrEatg70cRdJDhG2sXiPtlLHRiwLWNPETSHElafbWj5HlOA0Z9-q7osA3crNeV7-OEyO5RTRfHHQ9H4i_tk-8ug0Rw0TWACcRrX-KbRzLlIYpggQ0G9XfxNbDkffzYSH1534UF6RtTiuV8hgOq3P1PgvEJfcjPMhy7u56WTj6Uyal_ghUpV5k2aFEcACQdx0mxrZG2LoV84tLQjKrWZO9ejJ",
  avatar1: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9DQGWUjFMRi7aiciaPylNxMw21jjTgapjITZRYJhQ5f5g31kO1JybX8UkKmIGkzRESTkvi-cGLVw3xVCisNLalaDl_loqw6mFgz1CvRII72QQpGPio_0d03S0y2X0S16O3pjGnHsGVFYhfm5KNfQGxYi0BkjmBOF8Qzpgnu1uVb5FyFSNi9wOLrKDGx3QlwsZHD-5ZL3jVChUDqdX8bh3dA2nSk6RTAZq8Z2otooiDIGodav8jqS0",
  avatar2: "https://lh3.googleusercontent.com/aida-public/AB6AXuCB9XOgA0z-ikMw1DVuFvYekD5L9dPmRBQrEgXmXXkeV_yTSZIwVoDeXHgBpewo2kWvManfBVQYbpLJsGV-UgTncb5yhlvPq1FNDZ6I5UXUBrNKru9QSTEWYGd19LxQUoYz-kHSeAZjpjThWsZBup_rX8c_5weZILmglb27Hjr-ykmiJuUhJZEW4Jng1kvLUDppwI6e9ZpiTgAZPoQw3A8QQyLff2w07zwhcx3oKo6rtrv3DariIXsl",
  avatar3: "https://lh3.googleusercontent.com/aida-public/AB6AXuB4HzzFYw3gAv2J5pkp0NeSk553ByRwhaAi7I4VOP8zgkdApHFKDe1bnCDDXqQ_79UDGOhEA3Bix-xMcZok12yrjQk9b4VXiVDagznSAA1iJqdIvQCh5HdJwwGnwNn5yCL4gh-QcKTQaRCV0p4ZB3UQ_etFHzmXLsTtp88LKi73gJgBH2rIpMQvcfXg48E_QJIpuSUzZ2crqiszN7vd-TsLR1Z3oIeLfsYwIS5QnCoAeN6qCecI_AWZ"
};

export const INITIAL_USER: UserProfile = {
  name: "Param Dalal",
  phone: "(555) 382-9912",
  avatarUrl: ASSET_IMAGES.userParam,
  neighborhood: "Maplewood",
  joinedDate: "August 2026",
  interests: ["Borrow & lend", "Recommendations", "Community updates"],
  toolsSharedCount: 4,
  helpfulVotes: 19
};

export const AVAILABLE_NEIGHBORHOODS: NeighborhoodLocation[] = [
  { id: '1', name: 'Maplewood', city: 'Portland', state: 'OR', verifiedNeighborsCount: 248, activeItemsCount: 42 },
  { id: '2', name: 'Oakridge Terrace', city: 'Portland', state: 'OR', verifiedNeighborsCount: 312, activeItemsCount: 65 },
  { id: '3', name: 'Pinecrest Valley', city: 'Portland', state: 'OR', verifiedNeighborsCount: 189, activeItemsCount: 28 },
  { id: '4', name: 'Cedar Grove & Towers', city: 'Portland', state: 'OR', verifiedNeighborsCount: 420, activeItemsCount: 84 },
  { id: '5', name: 'Greenway Park', city: 'Portland', state: 'OR', verifiedNeighborsCount: 275, activeItemsCount: 51 }
];

export const INITIAL_POSTS: PostItem[] = [
  {
    id: 'post-1',
    category: 'ask',
    author: 'Sarah J.',
    authorInitial: 'S',
    location: 'Oak St.',
    timestamp: '2 hours ago',
    content: 'Looking for a badminton partner this Sunday morning at the community center. Intermediate level. Anyone free?',
    likes: 4,
    isLiked: false,
    replies: [
      {
        id: 'rep-1-1',
        author: 'Marcus Vance',
        authorInitial: 'M',
        location: 'Oak St. #14',
        timestamp: '1 hour ago',
        content: 'Hey Sarah! Count me in. I usually play between 9 AM and 11 AM.'
      },
      {
        id: 'rep-1-2',
        author: 'Sarah J.',
        authorInitial: 'S',
        location: 'Oak St.',
        timestamp: '45 mins ago',
        content: 'Perfect Marcus! Let’s meet at Court 2 around 9:30 AM.'
      }
    ]
  },
  {
    id: 'post-2',
    category: 'borrow',
    author: 'Mike T.',
    authorInitial: 'M',
    location: 'Tower C',
    timestamp: '5 hours ago',
    content: 'Hey neighbors! Does anyone in Tower C have a drill machine I could borrow for about an hour this evening? Need to put up a small shelf.',
    likes: 2,
    isLiked: false,
    replies: [
      {
        id: 'rep-2-1',
        author: 'Dave Miller',
        authorInitial: 'D',
        location: 'Tower C, Apt 402',
        timestamp: '3 hours ago',
        content: 'I have a cordless DeWalt drill with masonry and wood bits. DM me or buzz 402!'
      }
    ]
  },
  {
    id: 'post-3',
    category: 'recommend',
    author: 'Elena R.',
    authorInitial: 'E',
    location: 'Maple Ave',
    timestamp: 'Yesterday',
    content: 'Looking for recommendations: Best electrician in the area? Have some faulty wiring in the kitchen that needs attention ASAP.',
    likes: 7,
    isLiked: true,
    replies: [
      {
        id: 'rep-3-1',
        author: 'Tom Henderson',
        authorInitial: 'T',
        location: 'Maple Ave #88',
        timestamp: 'Yesterday',
        content: 'Call Roger from BrightVolt Electric! (555) 782-1100. He fixed our breaker box last month, very fair prices and prompt.'
      },
      {
        id: 'rep-3-2',
        author: 'Amina Al-Mansoor',
        authorInitial: 'A',
        location: 'Highland Rd',
        timestamp: '18 hours ago',
        content: 'Seconding Roger! He came out same-day when our outlet sparked.'
      },
      {
        id: 'rep-3-3',
        author: 'Elena R.',
        authorInitial: 'E',
        location: 'Maple Ave',
        timestamp: '12 hours ago',
        content: 'Thank you both so much! Called Roger and he is coming by at 10am tomorrow.'
      }
    ]
  },
  {
    id: 'post-4',
    category: 'sell',
    author: 'David Chen',
    authorInitial: 'D',
    location: 'Maplewood Blvd',
    timestamp: '1 day ago',
    content: 'Selling a barely used wooden coffee table (solid pine, warm honey finish) and 2 matching side stools. $40 for the set or best offer to a neighbor!',
    likes: 5,
    isLiked: false,
    replies: [
      {
        id: 'rep-4-1',
        author: 'Lisa Sterling',
        authorInitial: 'L',
        location: 'Elm Court',
        timestamp: '15 hours ago',
        content: 'Is this still available? Can pick it up on my walk today!'
      }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: ActivityNotification[] = [
  {
    id: 'notif-1',
    type: 'reply',
    title: 'New reply from Dave M.',
    description: 'Dave offered to lend a cordless drill for your shelf project.',
    timestamp: '10m ago',
    author: 'Dave Miller',
    authorInitial: 'D',
    read: false,
    actionText: 'View message'
  },
  {
    id: 'notif-2',
    type: 'borrow_request',
    title: 'Tool Borrow Request',
    description: 'Chloe from Elm St. requested to borrow your Extension Ladder for Saturday.',
    timestamp: '2h ago',
    author: 'Chloe Simmons',
    authorInitial: 'C',
    read: false,
    actionText: 'Accept loan'
  },
  {
    id: 'notif-3',
    type: 'event',
    title: 'Neighborhood Block Clean-Up',
    description: 'Reminder: Saturday 10:00 AM at the Maplewood park entrance. Coffee & donuts provided.',
    timestamp: '1d ago',
    author: 'Community Board',
    authorInitial: 'C',
    read: true,
    actionText: 'See details'
  }
];

export const INTEREST_OPTIONS = [
  { id: 'borrow', label: 'Borrow & lend', icon: 'handshake' },
  { id: 'recommend', label: 'Recommendations', icon: 'recommend' },
  { id: 'sell', label: 'Buy & sell', icon: 'storefront' },
  { id: 'help', label: 'Ask for help', icon: 'volunteer_activism' },
  { id: 'updates', label: 'Community updates', icon: 'campaign' },
  { id: 'events', label: 'Events & activities', icon: 'event' }
];
