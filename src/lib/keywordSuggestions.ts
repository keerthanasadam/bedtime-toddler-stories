import { categorizeKeyword, keywordCategories, getSimilarKeywords } from './keywordDatabase';

// Generate smart keyword suggestions based on what user has already typed
export function generateKeywordSuggestions(currentKeywords: string[], count: number = 5): string[] {
  const suggestions: string[] = [];
  const usedKeywords = new Set(currentKeywords.map(k => k.toLowerCase()));
  
  if (currentKeywords.length === 0) {
    // Popular starter keywords
    return ['adventure', 'magic', 'friendship', 'forest', 'rainbow', 'princess', 'dragon', 'treasure'];
  }
  
  // Get categories of current keywords
  const currentCategories = currentKeywords.flatMap(k => categorizeKeyword(k));
  const categoryCount: Record<string, number> = {};
  
  currentCategories.forEach(cat => {
    categoryCount[cat] = (categoryCount[cat] || 0) + 1;
  });
  
  // Add complementary keywords from different categories
  const allCategories = Object.keys(keywordCategories);
  const missingCategories = allCategories.filter(cat => !(cat in categoryCount));
  
  // Suggest from missing categories first
  missingCategories.forEach(category => {
    const words = keywordCategories[category as keyof typeof keywordCategories];
    const available = words.filter(word => !usedKeywords.has(word));
    if (available.length > 0 && suggestions.length < count) {
      suggestions.push(available[Math.floor(Math.random() * available.length)]);
    }
  });
  
  // Fill remaining suggestions with similar keywords
  currentKeywords.forEach(keyword => {
    const similar = getSimilarKeywords(keyword, 3);
    similar.forEach(sim => {
      if (!usedKeywords.has(sim) && !suggestions.includes(sim) && suggestions.length < count) {
        suggestions.push(sim);
      }
    });
  });
  
  return suggestions.slice(0, count);
}

// Analyze keywords and provide insights
export function analyzeKeywords(keywords: string[]): {
  categories: Record<string, string[]>;
  dominantTheme: string;
  suggestions: string[];
  templateRecommendation: string;
} {
  const categories: Record<string, string[]> = {};
  
  keywords.forEach(keyword => {
    const cats = categorizeKeyword(keyword);
    cats.forEach(cat => {
      if (!categories[cat]) categories[cat] = [];
      categories[cat].push(keyword);
    });
  });
  
  // Find dominant theme
  const categoryCounts = Object.entries(categories).map(([cat, words]) => ({
    category: cat,
    count: words.length
  }));
  categoryCounts.sort((a, b) => b.count - a.count);
  
  const dominantTheme = categoryCounts[0]?.category || 'adventure';
  
  // Template recommendation
  const templateRecommendation = getTemplateRecommendation(categories);
  
  // Additional suggestions
  const suggestions = generateKeywordSuggestions(keywords, 3);
  
  return {
    categories,
    dominantTheme,
    suggestions,
    templateRecommendation
  };
}

function getTemplateRecommendation(categories: Record<string, string[]>): string {
  if (categories.vehicles && categories.vehicles.length > 0) {
    return 'car-adventure';
  }
  if (categories.magical && categories.magical.length > 0) {
    return 'magical-adventure';
  }
  if (categories.animals && categories.animals.length > 1) {
    return 'forest-friends';
  }
  if (categories.places && categories.emotions) {
    return 'sleepy-village';
  }
  return 'adventure';
}

// Get trending keyword combinations
export function getTrendingCombinations(): string[][] {
  return [
    ['car', 'race', 'adventure', 'speed'],
    ['fire truck', 'rescue', 'hero', 'brave'],
    ['princess', 'dragon', 'castle', 'brave'],
    ['space', 'rocket', 'stars', 'astronaut'],
    ['ocean', 'mermaid', 'treasure', 'dolphin'],
    ['truck', 'construction', 'building', 'helpful'],
    ['police car', 'safety', 'protection', 'community'],
    ['unicorn', 'rainbow', 'clouds', 'magical']
  ];
}

// Generate themed keyword sets
export function getThemedKeywordSets(): Record<string, string[]> {
  return {
    'Car Adventure': ['car', 'race', 'highway', 'journey', 'red', 'vroom'],
    'Truck & Construction': ['truck', 'bulldozer', 'construction', 'building', 'yellow', 'beep'],
    'Emergency Vehicles': ['fire truck', 'police car', 'ambulance', 'rescue', 'siren', 'hero'],
    'Ocean Adventure': ['ocean', 'whale', 'sailor', 'island', 'treasure', 'blue'],
    'Forest Friends': ['forest', 'rabbit', 'squirrel', 'tree', 'acorns', 'green'],
    'Space Journey': ['space', 'rocket', 'stars', 'planet', 'astronaut', 'silver'],
    'Magical Kingdom': ['castle', 'princess', 'magic', 'dragon', 'crown', 'golden'],
    'Garden Party': ['garden', 'butterfly', 'flowers', 'tea party', 'friends', 'sunny']
  };
}