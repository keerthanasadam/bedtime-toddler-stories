import { StoryTemplate } from '@/types/story';
import { categorizeKeyword } from './keywordDatabase';

// Base template structures for different story types
const baseTemplates = {
  adventure: {
    title: "An Amazing Adventure",
    template: `Once upon a time, there was a brave little {character} named {name} who loved {activity}. 

One {time_of_day}, {name} discovered something incredible - a {special_object} that could {magical_power}! 

"{name}!" called a friendly {companion}, "Let's go on an adventure to {destination}!" So off they went, {traveling_method} through the {landscape}.

Along the way, they met a wise {helper} who taught them about {lesson}. The {helper} gave them a special {gift} and said, "Remember, when you {positive_action}, wonderful things happen!"

When they reached {destination}, they found {discovery}. {name} and {companion} were so {emotion} that they {celebration_action}.

As the {weather} surrounded them, {name} realized that the best adventures happen when you {moral_lesson}. With hearts full of {positive_feeling}, they returned home, ready for sweet dreams.

The end! 🌟`,
    placeholders: ['character', 'name', 'activity', 'time_of_day', 'special_object', 'magical_power', 'companion', 'destination', 'traveling_method', 'landscape', 'helper', 'lesson', 'gift', 'positive_action', 'discovery', 'emotion', 'celebration_action', 'weather', 'moral_lesson', 'positive_feeling'],
    themes: ['adventure', 'friendship', 'discovery', 'courage']
  },
  
  friendship: {
    title: "A Story of Friendship",
    template: `In a peaceful {setting} where {natural_feature} grew everywhere, there lived a kind {main_character} named {name}.

{name} spent every day {daily_activity}, always looking for ways to help others. One morning, {name} heard someone crying near the {landmark}.

It was a little {friend_character} who had lost their {precious_item}. "{name}," they said sadly, "I can't find my {precious_item} anywhere!"

Without hesitation, {name} said, "Don't worry! I'll help you find it!" Together, they searched {search_location1}, then {search_location2}, and finally looked in {search_location3}.

There it was! The {precious_item} was {where_found}, sparkling in the {light_source}. The {friend_character} was so {grateful_emotion} that they gave {name} a big hug.

"You're the best friend ever!" said the {friend_character}. From that day on, {name} and {friend_character} became the closest of friends, always {shared_activity} together.

As they watched the {sky_event}, they both knew that {friendship_lesson}. And that's how the sweetest friendships begin!

Sweet dreams! 💝`,
    placeholders: ['setting', 'natural_feature', 'main_character', 'name', 'daily_activity', 'landmark', 'friend_character', 'precious_item', 'search_location1', 'search_location2', 'search_location3', 'where_found', 'light_source', 'grateful_emotion', 'shared_activity', 'sky_event', 'friendship_lesson'],
    themes: ['friendship', 'kindness', 'helping', 'caring']
  },
  
  magical: {
    title: "A Magical Tale",
    template: `Deep in the {magical_place} where {magical_element} danced in the air, there was a special {magical_being} named {name}.

{name} had a wonderful gift - they could {magical_ability} whenever someone needed help! The {magical_being} lived in a beautiful {dwelling} made of {magical_material}.

One {magical_time}, a {visitor} came to see {name}. "Please help me!" they said. "The {problem} in our {home_place} needs your magic!"

{name} picked up their {magical_tool} and spoke the magic words: "{magic_words}!" Suddenly, {magical_effect} began to appear everywhere.

The {magical_tool} glowed with {magical_color} light as {name} and {visitor} traveled to {home_place}. When they arrived, {name} used their magic to {solution}.

"Thank you, {name}!" everyone cheered. "You've brought {positive_outcome} to our {home_place}!" As a reward, they gave {name} a crown made of {reward_material}.

From that night on, whenever children went to sleep, they could see {magical_element} in their dreams, knowing that {name} was watching over them with love and magic.

The end! ✨`,
    placeholders: ['magical_place', 'magical_element', 'magical_being', 'name', 'magical_ability', 'dwelling', 'magical_material', 'magical_time', 'visitor', 'problem', 'home_place', 'magical_tool', 'magic_words', 'magical_effect', 'magical_color', 'solution', 'positive_outcome', 'reward_material'],
    themes: ['magic', 'helping', 'wonder', 'dreams']
  }
};

// Generate placeholder values based on keywords and categories
function generatePlaceholderValue(placeholder: string, keywords: string[]): string {
  const categories = keywords.flatMap(k => categorizeKeyword(k));
  
  // Try to use user keywords directly if they fit the placeholder
  for (const keyword of keywords) {
    if (placeholder.includes('character') || placeholder.includes('being')) {
      if (categorizeKeyword(keyword).includes('animals')) return keyword;
    }
    if (placeholder.includes('name')) {
      if (keyword.charAt(0) === keyword.charAt(0).toUpperCase()) return keyword;
    }
    if (placeholder.includes('place') || placeholder.includes('setting')) {
      if (categorizeKeyword(keyword).includes('places')) return keyword;
    }
    if (placeholder.includes('color')) {
      if (categorizeKeyword(keyword).includes('colors')) return keyword;
    }
    if (placeholder.includes('activity')) {
      if (categorizeKeyword(keyword).includes('activities')) return keyword;
    }
    if (placeholder.includes('object') || placeholder.includes('item')) {
      if (categorizeKeyword(keyword).includes('objects')) return keyword;
    }
    if (placeholder.includes('emotion')) {
      if (categorizeKeyword(keyword).includes('emotions')) return keyword;
    }
  }
  
  // Generate contextual defaults
  const defaults: Record<string, string[]> = {
    character: ['little bunny', 'friendly kitten', 'brave puppy', 'wise owl', 'gentle deer'],
    name: ['Luna', 'Star', 'Sunny', 'Willow', 'River', 'Sky'],
    place: ['meadow', 'garden', 'forest', 'valley', 'hillside'],
    time: ['morning', 'afternoon', 'evening', 'sunset'],
    emotion: ['happy', 'excited', 'joyful', 'peaceful', 'grateful'],
    activity: ['playing', 'exploring', 'discovering', 'helping', 'learning'],
    magical: ['sparkles', 'glows', 'shimmers', 'twinkles', 'glitters']
  };
  
  // Find matching default category
  for (const [category, values] of Object.entries(defaults)) {
    if (placeholder.toLowerCase().includes(category)) {
      return values[Math.floor(Math.random() * values.length)];
    }
  }
  
  // Fallback
  return placeholder.replace(/_/g, ' ');
}

// Determine the best base template for keywords
function selectBaseTemplate(keywords: string[]): typeof baseTemplates[keyof typeof baseTemplates] {
  const keywordCategories = keywords.flatMap(k => categorizeKeyword(k));
  
  // Count category occurrences
  const categoryCount = {
    magical: keywordCategories.filter(c => c === 'magical').length,
    animals: keywordCategories.filter(c => c === 'animals').length,
    adventure: 0,
    friendship: 0
  };
  
  // Check for adventure keywords
  const adventureKeywords = ['adventure', 'journey', 'quest', 'explore', 'discover', 'travel'];
  categoryCount.adventure = keywords.filter(k => 
    adventureKeywords.some(ak => k.toLowerCase().includes(ak))
  ).length;
  
  // Check for friendship keywords
  const friendshipKeywords = ['friend', 'help', 'kind', 'share', 'caring', 'together'];
  categoryCount.friendship = keywords.filter(k => 
    friendshipKeywords.some(fk => k.toLowerCase().includes(fk))
  ).length;
  
  // Select template with highest relevance
  if (categoryCount.magical > 0) return baseTemplates.magical;
  if (categoryCount.friendship > categoryCount.adventure) return baseTemplates.friendship;
  if (categoryCount.adventure > 0) return baseTemplates.adventure;
  
  // Default to adventure
  return baseTemplates.adventure;
}

// Generate a new template for unknown keywords
export function generateDynamicTemplate(keywords: string[]): StoryTemplate {
  const baseTemplate = selectBaseTemplate(keywords);
  
  // Create dynamic placeholders filled with user keywords and smart defaults
  const filledTemplate = baseTemplate.template.replace(
    /\{([^}]+)\}/g, 
    (match, placeholder) => generatePlaceholderValue(placeholder, keywords)
  );
  
  return {
    id: 'dynamic-' + Date.now(),
    title: baseTemplate.title,
    template: filledTemplate,
    placeholders: [],
    themes: [...baseTemplate.themes, ...keywords.slice(0, 2)]
  };
}

// Check if keywords need a dynamic template
export function needsDynamicTemplate(keywords: string[]): boolean {
  const knownCategories = ['animals', 'colors', 'places', 'objects', 'emotions', 'activities', 'magical'];
  const categorizedKeywords = keywords.filter(k => 
    categorizeKeyword(k).some(cat => knownCategories.includes(cat))
  );
  
  // If less than 50% of keywords are categorized, suggest dynamic template
  return categorizedKeywords.length < keywords.length * 0.5;
}