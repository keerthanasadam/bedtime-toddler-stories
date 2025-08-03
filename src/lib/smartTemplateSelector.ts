import { StoryTemplate } from '@/types/story';
import { storyTemplates } from './storyTemplates';
import { categorizeKeyword } from './keywordDatabase';

// Define template themes and their associated keywords
const templateThemes = {
  'magical-adventure': ['magic', 'magical', 'adventure', 'fairy', 'wizard', 'enchanted', 'sparkle', 'treasure'],
  'forest-friends': ['animal', 'forest', 'nature', 'friend', 'tree', 'garden', 'flower'],
  'sleepy-village': ['home', 'village', 'community', 'house', 'neighborhood', 'family', 'cozy'],
  'car-adventure': ['car', 'truck', 'vehicle', 'drive', 'road', 'highway', 'race', 'journey', 'beep', 'vroom', 'wheels', 'gas station', 'parking']
};

// Calculate relevance score for a template given keywords
function calculateTemplateRelevance(template: StoryTemplate, keywords: string[]): number {
  let score = 0;
  const templateKeywords = templateThemes[template.id as keyof typeof templateThemes] || [];
  
  keywords.forEach(keyword => {
    const keywordLower = keyword.toLowerCase();
    
    // Direct keyword match in template themes
    if (templateKeywords.some(tk => tk.includes(keywordLower) || keywordLower.includes(tk))) {
      score += 3;
    }
    
    // Theme match
    if (template.themes.some(theme => 
      theme.includes(keywordLower) || keywordLower.includes(theme)
    )) {
      score += 2;
    }
    
    // Category-based matching
    const categories = categorizeKeyword(keyword);
    if (categories.length > 0) {
      // Animals work well with forest-friends
      if (categories.includes('animals') && template.id === 'forest-friends') {
        score += 2;
      }
      // Magical keywords work well with magical-adventure
      if (categories.includes('magical') && template.id === 'magical-adventure') {
        score += 2;
      }
      // Places work well with sleepy-village
      if (categories.includes('places') && template.id === 'sleepy-village') {
        score += 2;
      }
      // Vehicles work well with car-adventure
      if (categories.includes('vehicles') && template.id === 'car-adventure') {
        score += 3;
      }
    }
  });
  
  return score;
}

// Select the best template for given keywords
export function selectBestTemplate(keywords: string[]): StoryTemplate {
  let bestTemplate = storyTemplates[0];
  let bestScore = 0;
  
  storyTemplates.forEach(template => {
    const score = calculateTemplateRelevance(template, keywords);
    if (score > bestScore) {
      bestScore = score;
      bestTemplate = template;
    }
  });
  
  // If no template has a good score, pick randomly
  if (bestScore === 0) {
    return storyTemplates[Math.floor(Math.random() * storyTemplates.length)];
  }
  
  return bestTemplate;
}

// Generate multiple template options
export function getTemplateOptions(keywords: string[], count: number = 3): StoryTemplate[] {
  const scored = storyTemplates.map(template => ({
    template,
    score: calculateTemplateRelevance(template, keywords)
  }));
  
  // Sort by score and return top templates
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, count).map(item => item.template);
}