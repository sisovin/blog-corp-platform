
export interface User {
  id: string;
  name: string; // Can be company name or admin name
  email: string;
}

export interface Comment {
  id: string;
  articleId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface Article {
  id:string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  publishedAt?: string; // ISO date string, undefined if draft
  createdAt: string; // ISO date string
  slug: string; // for URL
}

export enum Theme {
  Light = 'light',
  Dark = 'dark'
}
