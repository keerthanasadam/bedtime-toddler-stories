import { Story, StoryTemplate } from '@/types/story';
import { storyTemplates, defaultPlaceholders } from './storyTemplates';
import { selectBestTemplate } from './smartTemplateSelector';
import { generateDynamicTemplate, needsDynamicTemplate } from './dynamicTemplateGenerator';
import { categorizeKeyword } from './keywordDatabase';

export function generateStory(keywords: string[]): Story {
  // Enhanced story generation with scaling
  let template: StoryTemplate;
  
  // Check if we need a dynamic template for unknown keywords
  if (needsDynamicTemplate(keywords)) {
    template = generateDynamicTemplate(keywords);
  } else {
    // Use smart template selection for known keywords
    template = selectBestTemplate(keywords);
  }
  
  // Create a story from the template and keywords
  const story = createStoryFromTemplate(template, keywords);
  
  return story;
}

function createStoryFromTemplate(template: StoryTemplate, keywords: string[]): Story {
  let content = template.template;
  
  // Create a map of keywords for easy lookup
  const keywordSet = new Set(keywords.map(k => k.toLowerCase()));
  
  // Process each placeholder
  template.placeholders.forEach(placeholder => {
    const pattern = new RegExp(`\\{${placeholder}\\}`, 'g');
    let replacement = '';
    
    // Try to find a matching keyword first
    const possibleValues = defaultPlaceholders[placeholder] || [placeholder];
    
    // Look for keyword matches in the possible values
    const keywordMatch = possibleValues.find(value => 
      keywordSet.has(value.toLowerCase()) || 
      keywords.some(keyword => 
        keyword.toLowerCase().includes(value.toLowerCase()) ||
        value.toLowerCase().includes(keyword.toLowerCase())
      )
    );
    
    if (keywordMatch) {
      replacement = keywordMatch;
    } else {
      // Enhanced keyword matching with more categories
      const directKeywordMatch = keywords.find(keyword => {
        const keywordLower = keyword.toLowerCase();
        
        // Check if keyword matches the placeholder context
        if (placeholder.includes('animal') && isAnimal(keywordLower)) {
          return true;
        }
        if (placeholder.includes('color') && isColor(keywordLower)) {
          return true;
        }
        if (placeholder.includes('name') && isName(keywordLower)) {
          return true;
        }
        if (placeholder.includes('place') && isPlace(keywordLower)) {
          return true;
        }
        if (placeholder.includes('activity') && isActivity(keywordLower)) {
          return true;
        }
        if (placeholder.includes('emotion') && isEmotion(keywordLower)) {
          return true;
        }
        if (placeholder.includes('magical') && isMagical(keywordLower)) {
          return true;
        }
        if (placeholder.includes('object') && isObject(keywordLower)) {
          return true;
        }
        if (placeholder.includes('vehicle') || placeholder.includes('car') && isVehicle(keywordLower)) {
          return true;
        }
        
        return false;
      });
      
      if (directKeywordMatch) {
        replacement = directKeywordMatch;
      } else {
        // Use a random default value
        replacement = possibleValues[Math.floor(Math.random() * possibleValues.length)];
      }
    }
    
    content = content.replace(pattern, replacement);
  });
  
  // Calculate reading time (average 200 words per minute, adjusted for toddlers)
  const wordCount = content.split(/\s+/).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 150)); // Slower pace for toddlers
  
  return {
    title: template.title,
    content,
    readingTime,
    keywords
  };
}

// Enhanced helper functions using the keyword database
function isAnimal(keyword: string): boolean {
  return categorizeKeyword(keyword).includes('animals');
}

function isColor(keyword: string): boolean {
  return categorizeKeyword(keyword).includes('colors');
}

function isName(keyword: string): boolean {
  // Simple check for names (capitalized words that aren't common nouns)
  return keyword.charAt(0) === keyword.charAt(0).toUpperCase() && keyword.length > 2;
}

function isPlace(keyword: string): boolean {
  return categorizeKeyword(keyword).includes('places');
}

// New helper functions for enhanced keyword handling
function isActivity(keyword: string): boolean {
  return categorizeKeyword(keyword).includes('activities');
}

function isEmotion(keyword: string): boolean {
  return categorizeKeyword(keyword).includes('emotions');
}

function isMagical(keyword: string): boolean {
  return categorizeKeyword(keyword).includes('magical');
}

function isObject(keyword: string): boolean {
  return categorizeKeyword(keyword).includes('objects');
}

function isVehicle(keyword: string): boolean {
  return categorizeKeyword(keyword).includes('vehicles');
}

export function getRandomStoryTemplate(): StoryTemplate {
  return storyTemplates[Math.floor(Math.random() * storyTemplates.length)];
}

export function getAllThemes(): string[] {
  const themes = new Set<string>();
  storyTemplates.forEach(template => {
    template.themes.forEach(theme => themes.add(theme));
  });
  return Array.from(themes);
}