// Administrative utilities for scaling the story generator

import { StoryTemplate } from '@/types/story';
import { keywordCategories } from './keywordDatabase';

// Add new keywords to existing categories
export function addKeywordsToCategory(category: keyof typeof keywordCategories, newKeywords: string[]): void {
  const existingKeywords = keywordCategories[category];
  const filteredKeywords = newKeywords.filter(keyword => 
    !existingKeywords.includes(keyword.toLowerCase())
  );
  
  keywordCategories[category].push(...filteredKeywords.map(k => k.toLowerCase()));
}

// Create a new story template
export function createNewTemplate(
  id: string,
  title: string,
  content: string,
  placeholders: string[],
  themes: string[]
): StoryTemplate {
  return {
    id,
    title,
    template: content,
    placeholders,
    themes
  };
}

// Validate a template structure
export function validateTemplate(template: StoryTemplate): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!template.id || template.id.trim().length === 0) {
    errors.push('Template ID is required');
  }
  
  if (!template.title || template.title.trim().length === 0) {
    errors.push('Template title is required');
  }
  
  if (!template.template || template.template.trim().length === 0) {
    errors.push('Template content is required');
  }
  
  // Check if all placeholders in the template are defined
  const templatePlaceholders = template.template.match(/\{([^}]+)\}/g);
  if (templatePlaceholders) {
    const missingPlaceholders = templatePlaceholders
      .map(p => p.slice(1, -1)) // Remove { and }
      .filter(p => !template.placeholders.includes(p));
    
    if (missingPlaceholders.length > 0) {
      errors.push(`Missing placeholder definitions: ${missingPlaceholders.join(', ')}`);
    }
  }
  
  // Check word count (should be appropriate for toddlers)
  const wordCount = template.template.split(/\s+/).length;
  if (wordCount < 50) {
    errors.push('Template is too short (minimum 50 words for toddler stories)');
  }
  if (wordCount > 300) {
    errors.push('Template is too long (maximum 300 words for 5-minute reading time)');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// Generate usage statistics
export function generateUsageStats(): {
  totalKeywordCategories: number;
  keywordsPerCategory: Record<string, number>;
  mostPopularCategory: string;
  totalKeywords: number;
} {
  const keywordsPerCategory: Record<string, number> = {};
  let totalKeywords = 0;
  let mostPopularCategory = '';
  let maxCount = 0;
  
  Object.entries(keywordCategories).forEach(([category, keywords]) => {
    const count = keywords.length;
    keywordsPerCategory[category] = count;
    totalKeywords += count;
    
    if (count > maxCount) {
      maxCount = count;
      mostPopularCategory = category;
    }
  });
  
  return {
    totalKeywordCategories: Object.keys(keywordCategories).length,
    keywordsPerCategory,
    mostPopularCategory,
    totalKeywords
  };
}

// Export keyword database for backup/migration
export function exportKeywordDatabase(): string {
  return JSON.stringify({
    version: '1.0',
    exported: new Date().toISOString(),
    categories: keywordCategories
  }, null, 2);
}

// Find gaps in keyword coverage
export function findKeywordGaps(): {
  underrepresentedCategories: string[];
  suggestions: Record<string, string[]>;
} {
  const stats = generateUsageStats();
  const averageSize = stats.totalKeywords / stats.totalKeywordCategories;
  
  const underrepresentedCategories = Object.entries(stats.keywordsPerCategory)
    .filter(([, count]) => count < averageSize * 0.7)
    .map(([category]) => category);
  
  // Suggest keywords for underrepresented categories
  const suggestions: Record<string, string[]> = {
    animals: ['alpaca', 'chinchilla', 'quokka', 'axolotl', 'capybara'],
    colors: ['turquoise', 'burgundy', 'chartreuse', 'periwinkle', 'sage'],
    places: ['observatory', 'greenhouse', 'gazebo', 'pier', 'grove'],
    objects: ['kaleidoscope', 'compass', 'lantern', 'hourglass', 'prism'],
    activities: ['stargazing', 'cloud-watching', 'treasure-hunting', 'story-telling'],
    emotions: ['serene', 'jubilant', 'tranquil', 'elated', 'content'],
    magical: ['enchantment', 'mystical', 'otherworldly', 'supernatural', 'ethereal']
  };
  
  return {
    underrepresentedCategories,
    suggestions: Object.fromEntries(
      underrepresentedCategories.map(cat => [cat, suggestions[cat as keyof typeof suggestions] || []])
    )
  };
}