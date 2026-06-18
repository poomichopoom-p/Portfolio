import type { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Performant React Apps',
    excerpt: 'Tips and tricks for optimizing React application performance — from lazy loading to memoization.',
    date: '2024-10-15',
    url: 'https://dev.to',
    tags: ['React', 'Performance'],
  },
  {
    id: '2',
    title: 'TypeScript Best Practices in 2024',
    excerpt: 'A practical guide to writing clean, maintainable TypeScript with real-world patterns.',
    date: '2024-08-22',
    url: 'https://dev.to',
    tags: ['TypeScript', 'Best Practices'],
  },
  {
    id: '3',
    title: 'Why I Switched to Tailwind CSS',
    excerpt: 'My journey from styled-components to Tailwind and why I\'m never going back.',
    date: '2024-06-10',
    url: 'https://dev.to',
    tags: ['CSS', 'Tailwind'],
  },
];
