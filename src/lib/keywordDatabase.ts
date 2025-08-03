// Expanded keyword database for better story generation
export const keywordCategories = {
  animals: [
    // Existing animals
    'cat', 'dog', 'rabbit', 'bear', 'fox', 'bird', 'fish', 'elephant', 'lion', 'tiger', 
    'mouse', 'squirrel', 'hedgehog', 'owl', 'deer', 'frog', 'butterfly', 'bee', 'turtle', 
    'duck', 'cow', 'sheep', 'pig', 'horse', 'chicken',
    // New animals
    'dinosaur', 'dragon', 'unicorn', 'penguin', 'whale', 'dolphin', 'koala', 'panda',
    'giraffe', 'zebra', 'monkey', 'parrot', 'peacock', 'swan', 'ladybug', 'snail',
    'hamster', 'guinea pig', 'ferret', 'raccoon', 'otter', 'seal', 'polar bear',
    'kangaroo', 'sloth', 'flamingo', 'toucan', 'chameleon', 'gecko'
  ],
  
  colors: [
    // Basic colors
    'red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'black', 'white', 'brown', 'gray',
    // Extended colors  
    'silver', 'gold', 'turquoise', 'lavender', 'crimson', 'emerald', 'sapphire', 'ruby',
    'coral', 'mint', 'peach', 'violet', 'indigo', 'magenta', 'cyan', 'maroon',
    'navy', 'olive', 'lime', 'teal', 'aqua', 'fuchsia', 'rose', 'ivory'
  ],
  
  places: [
    // Existing places
    'forest', 'garden', 'house', 'castle', 'beach', 'mountain', 'lake', 'river', 
    'park', 'school', 'home', 'village', 'city', 'farm', 'jungle', 'desert', 'island',
    // New places
    'treehouse', 'cave', 'meadow', 'valley', 'hill', 'pond', 'stream', 'waterfall',
    'lighthouse', 'windmill', 'bridge', 'tower', 'cottage', 'cabin', 'barn',
    'playground', 'library', 'bakery', 'market', 'train station', 'airport',
    'zoo', 'aquarium', 'museum', 'theater', 'circus', 'carnival',
    // Car-related places
    'gas station', 'car wash', 'garage', 'parking lot', 'highway', 'road',
    'race track', 'drive-through', 'toll booth', 'car dealership', 'auto shop',
    'tunnel', 'roundabout', 'intersection', 'driveway', 'scenic route'
  ],
  
  objects: [
    'ball', 'book', 'toy', 'flower', 'tree', 'star', 'moon', 'sun', 'cloud',
    'balloon', 'kite', 'boat', 'train', 'airplane', 'bicycle',
    'umbrella', 'hat', 'shoes', 'backpack', 'telescope', 'camera',
    'music box', 'teddy bear', 'doll', 'puzzle', 'blocks', 'crayons',
    'paintbrush', 'guitar', 'piano', 'drum', 'bell', 'mirror'
  ],

  vehicles: [
    'car', 'truck', 'bus', 'taxi', 'motorcycle', 'scooter', 'van', 'jeep',
    'sports car', 'race car', 'fire truck', 'police car', 'ambulance',
    'delivery truck', 'pickup truck', 'convertible', 'sedan', 'SUV',
    'limousine', 'tractor', 'bulldozer', 'crane', 'dump truck', 'cement mixer',
    'ice cream truck', 'school bus', 'double decker bus', 'monster truck'
  ],
  
  emotions: [
    'happy', 'joyful', 'excited', 'cheerful', 'peaceful', 'calm', 'brave',
    'kind', 'gentle', 'curious', 'playful', 'friendly', 'caring',
    'confident', 'patient', 'grateful', 'hopeful', 'content'
  ],
  
  activities: [
    'playing', 'reading', 'singing', 'dancing', 'exploring', 'discovering',
    'building', 'creating', 'painting', 'drawing', 'cooking', 'gardening',
    'swimming', 'flying', 'climbing', 'running', 'jumping', 'skipping',
    'laughing', 'sharing', 'helping', 'learning', 'dreaming',
    'driving', 'racing', 'cruising', 'parking', 'washing', 'repairing',
    'road trip', 'adventure driving', 'car wash', 'traffic lights', 'honking'
  ],
  
  magical: [
    'magic', 'sparkle', 'glitter', 'shimmer', 'glow', 'twinkle', 'shine',
    'fairy', 'wizard', 'wand', 'spell', 'potion', 'crystal', 'gem',
    'enchanted', 'mystical', 'wonder', 'miracle', 'treasure', 'golden',
    'rainbow', 'shooting star', 'moonbeam', 'stardust', 'fairy dust'
  ],
  
  weather: [
    'sunny', 'cloudy', 'rainy', 'snowy', 'windy', 'stormy', 'foggy',
    'rainbow', 'thunder', 'lightning', 'drizzle', 'mist', 'breeze',
    'sunshine', 'snowflakes', 'raindrops', 'hail', 'frost'
  ]
};

// Function to categorize any keyword
export function categorizeKeyword(keyword: string): string[] {
  const categories: string[] = [];
  const keywordLower = keyword.toLowerCase();
  
  for (const [category, words] of Object.entries(keywordCategories)) {
    if (words.some(word => 
      word === keywordLower || 
      word.includes(keywordLower) || 
      keywordLower.includes(word)
    )) {
      categories.push(category);
    }
  }
  
  return categories;
}

// Get similar keywords from the same category
export function getSimilarKeywords(keyword: string, count: number = 3): string[] {
  const categories = categorizeKeyword(keyword);
  const similar: string[] = [];
  
  categories.forEach(category => {
    const categoryWords = keywordCategories[category as keyof typeof keywordCategories];
    const filtered = categoryWords.filter(word => 
      word !== keyword.toLowerCase() && !similar.includes(word)
    );
    similar.push(...filtered.slice(0, count));
  });
  
  return similar.slice(0, count);
}