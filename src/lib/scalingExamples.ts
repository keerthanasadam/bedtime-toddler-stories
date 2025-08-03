// Examples demonstrating the scaling capabilities of the story generator

import { generateStory } from './storyGenerator';
import { generateKeywordSuggestions, analyzeKeywords } from './keywordSuggestions';
import { needsDynamicTemplate } from './dynamicTemplateGenerator';
import { categorizeKeyword } from './keywordDatabase';

// Test cases for different scaling scenarios
export const scalingTestCases = {
  // Scenario 1: Common keywords that exist in database
  commonKeywords: {
    keywords: ['cat', 'adventure', 'magic', 'forest'],
    expectedBehavior: 'Should use existing templates with smart selection'
  },
  
  // Scenario 2: Mix of known and unknown keywords
  mixedKeywords: {
    keywords: ['spaceship', 'friendly', 'exploration', 'unknown_planet'],
    expectedBehavior: 'Should categorize known keywords and handle unknown ones gracefully'
  },
  
  // Scenario 3: Completely unknown/unique keywords
  unknownKeywords: {
    keywords: ['flibbergibbet', 'whimsical_creature', 'mysterious_land'],
    expectedBehavior: 'Should trigger dynamic template generation'
  },
  
  // Scenario 4: Modern/tech keywords not in original database
  modernKeywords: {
    keywords: ['robot', 'computer', 'video_game', 'smartphone'],
    expectedBehavior: 'Should adapt to contemporary themes'
  },
  
  // Scenario 5: Cultural/diverse keywords
  culturalKeywords: {
    keywords: ['kimono', 'sombrero', 'taj_mahal', 'bamboo'],
    expectedBehavior: 'Should handle diverse cultural references'
  }
};

// Demonstration function for scaling capabilities
export function demonstrateScaling() {
  console.log('🚀 Story Generator Scaling Demonstration\n');
  
  Object.entries(scalingTestCases).forEach(([scenario, testCase]) => {
    console.log(`📋 ${scenario.toUpperCase()}`);
    console.log(`Keywords: ${testCase.keywords.join(', ')}`);
    console.log(`Expected: ${testCase.expectedBehavior}\n`);
    
    // Analyze keywords
    const analysis = analyzeKeywords(testCase.keywords);
    console.log(`📊 Analysis:`);
    console.log(`- Categories found: ${Object.keys(analysis.categories).join(', ')}`);
    console.log(`- Dominant theme: ${analysis.dominantTheme}`);
    console.log(`- Template recommendation: ${analysis.templateRecommendation}\n`);
    
    // Check categorization
    console.log(`🏷️ Keyword categorization:`);
    testCase.keywords.forEach(keyword => {
      const categories = categorizeKeyword(keyword);
      console.log(`- "${keyword}": ${categories.length > 0 ? categories.join(', ') : 'uncategorized'}`);
    });
    
    // Check if dynamic template is needed
    const needsDynamic = needsDynamicTemplate(testCase.keywords);
    console.log(`\n🔄 Dynamic template needed: ${needsDynamic ? 'YES' : 'NO'}`);
    
    // Generate suggestions
    const suggestions = generateKeywordSuggestions(testCase.keywords, 5);
    console.log(`💡 Smart suggestions: ${suggestions.join(', ')}`);
    
    console.log('\n' + '='.repeat(60) + '\n');
  });
}

// Performance comparison
export function comparePerformance() {
  const scenarios = [
    { name: 'Original (3 templates)', keywords: ['cat', 'adventure'] },
    { name: 'Enhanced (smart selection)', keywords: ['dragon', 'magical', 'friendship'] },
    { name: 'Dynamic (unknown keywords)', keywords: ['blortex', 'xyzzian', 'quimbleflop'] }
  ];
  
  console.log('⚡ Performance Comparison\n');
  
  scenarios.forEach(scenario => {
    const startTime = performance.now();
    const story = generateStory(scenario.keywords);
    const endTime = performance.now();
    
    console.log(`${scenario.name}:`);
    console.log(`- Keywords: ${scenario.keywords.join(', ')}`);
    console.log(`- Generation time: ${(endTime - startTime).toFixed(2)}ms`);
    console.log(`- Story length: ${story.content.length} characters`);
    console.log(`- Template used: ${story.title}`);
    console.log('');
  });
}

// Export utility for testing in the browser console
if (typeof window !== 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).storyGeneratorDemo = {
    demonstrate: demonstrateScaling,
    compare: comparePerformance,
    testCases: scalingTestCases
  };
}