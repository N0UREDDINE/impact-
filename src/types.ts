export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

export type PageType = 'home' | 'portfolio' | 'about' | 'contact';
