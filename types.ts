
export interface Hospital {
  id: string;
  name: string;
  location: string;
  contact: string;
  specialty: string;
  address?: string;
}

export interface ArticleSection {
  title: string;
  level: 'h2' | 'h3';
  content: string | string[];
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  image: string;
  sections?: ArticleSection[];
  faqs?: FAQ[];
}

export type Page = 'home' | 'hospitals' | 'schemes' | 'about' | 'article';
