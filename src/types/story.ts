export interface Story {
  title: string;
  content: string;
  readingTime: number; // in minutes
  keywords: string[];
}

export interface StoryTemplate {
  id: string;
  title: string;
  template: string;
  placeholders: string[];
  themes: string[];
}