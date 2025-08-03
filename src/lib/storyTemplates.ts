import { StoryTemplate } from '@/types/story';

export const storyTemplates: StoryTemplate[] = [
  {
    id: 'magical-adventure',
    title: 'A Magical Adventure',
    template: `Once upon a time, there was a little {character} named {name} who lived in a cozy {place}. 

Every night before bed, {name} would look out the window and see {magical_element} dancing in the moonlight. One special evening, {name} decided to follow the {magical_element} on a gentle adventure.

As {name} walked through the {setting}, they met a friendly {animal} who said, "Hello! Would you like to see something wonderful?" The {animal} led {name} to a magical {location} where {magical_thing} grew everywhere.

"These {magical_thing} have a special power," explained the {animal}. "They help little ones have the sweetest dreams!" {name} carefully picked one {magical_thing} and made a wish for all the children in the world to have peaceful sleep.

Suddenly, the {magical_element} began to glow brighter, and {name} felt wonderfully sleepy. The kind {animal} walked {name} back home, where {name} placed the {magical_thing} by the bedside.

From that night on, whenever {name} held the special {magical_thing}, the most beautiful dreams would come. And now, as you close your eyes, perhaps you too will find that magical {location} in your dreams.

The end. Sweet dreams! 🌙✨`,
    placeholders: [
      'character', 'name', 'place', 'magical_element', 'setting', 
      'animal', 'location', 'magical_thing'
    ],
    themes: ['magic', 'adventure', 'friendship', 'dreams']
  },
  {
    id: 'forest-friends',
    title: 'Friends in the Forest',
    template: `In a peaceful forest where {tree_type} trees grew tall and the {flower} flowers bloomed bright, there lived a gentle {main_animal} named {name}.

{name} loved to {activity} every morning when the sun would peek through the leaves. One day, while {activity}, {name} heard a tiny voice saying, "Help! Help!"

Following the sound, {name} found a small {helper_animal} stuck under a fallen {object}. "Don't worry, little friend," said {name} kindly. "I'll help you!" With great care, {name} moved the {object} and freed the {helper_animal}.

"Thank you so much!" squeaked the {helper_animal}. "My name is {friend_name}. Would you like to be friends?" {name} smiled warmly and nodded.

From that day on, {name} and {friend_name} would meet every morning to {activity} together. They would share {food} under the big {tree_type} tree and tell each other stories about their dreams.

One evening, as the stars began to twinkle, {friend_name} said, "The best adventures happen when we help others and make new friends." {name} agreed, feeling grateful for such a wonderful friendship.

As the forest grew quiet and peaceful, {name} and {friend_name} said goodnight to all the other forest creatures and settled down for a cozy sleep under the starry sky.

And now, just like {name} and {friend_name}, it's time for you to have your own peaceful dreams. Good night! 🌲🌟`,
    placeholders: [
      'tree_type', 'flower', 'main_animal', 'name', 'activity', 
      'helper_animal', 'object', 'friend_name', 'food'
    ],
    themes: ['friendship', 'kindness', 'nature', 'helping']
  },
  {
    id: 'sleepy-village',
    title: 'The Sleepy Village',
    template: `In a quiet little village where {building_type} houses had {color} roofs and {garden_feature} grew in every garden, everyone was getting ready for bedtime.

Little {character} named {name} lived in the coziest house on {street_name} Street. Every night, {name} would help get the village ready for sleep by {bedtime_activity}.

First, {name} would visit the {shop_type} where {shopkeeper} the {animal} would be closing up for the night. "{name}! Perfect timing," {shopkeeper} would say. "Could you help me {task}?" {name} always said yes with a big smile.

Next, {name} would walk to the village {village_location} where all the {creatures} gathered to say goodnight to each other. The wise old {wise_animal} would tell them, "Remember, when we {good_deed}, our dreams are filled with {positive_thing}."

As {name} walked home under the twinkling {sky_feature}, all the villagers would wave from their windows and call out, "Good night, {name}! Thank you for helping our village!" This made {name} feel warm and happy inside.

Finally, {name} would tuck into bed with a favorite {comfort_item}, listening to the gentle sounds of the sleeping village. The {weather} outside was perfect for dreaming, and {name} knew that tomorrow would bring another day of helping friends.

As {name} drifted off to sleep, the whole village was peaceful and safe. And now, you too can imagine your own cozy place where everyone cares for each other. Sweet dreams! 🏘️💤`,
    placeholders: [
      'building_type', 'color', 'garden_feature', 'character', 'name', 
      'street_name', 'bedtime_activity', 'shop_type', 'shopkeeper', 'animal',
      'task', 'village_location', 'creatures', 'wise_animal', 'good_deed', 
      'positive_thing', 'sky_feature', 'comfort_item', 'weather'
    ],
    themes: ['community', 'helping', 'routine', 'comfort']
  },
  {
    id: 'car-adventure',
    title: 'A Car Adventure',
    template: `Beep beep! There was once a little {character} named {name} who had the most wonderful {car_type} in all of {town_name}.

Every morning, {name} would polish the {car_color} paint until it sparkled like {sparkly_thing}. The {car_type} had special {car_feature} that made it extra special for adventures!

One sunny day, {name} decided to take a drive to {destination}. "Come on, {car_name}!" said {name} to the {car_type}. "Let's go explore!" The engine went "{engine_sound}" as they started their journey.

Along the {road_type}, they met a friendly {other_character} whose {other_vehicle} had broken down. "Oh no!" said the {other_character}. "I can't get to {important_place} now!"

Without hesitation, {name} said, "Don't worry! Hop in {car_name}! We'll take you there!" So off they went, driving carefully through {scenic_area} and past the {landmark}.

When they reached {important_place}, the {other_character} was so grateful. "Thank you for the ride, {name}! You and {car_name} are the best!" As a thank you, they gave {name} a special {gift} for the {car_type}.

On the drive home, {name} felt happy knowing that {car_name} wasn't just fun for adventures - it was also perfect for helping friends! As the sun set, they parked safely in the {parking_place}, ready for sweet dreams about tomorrow's adventures.

And {name} learned that the best car trips happen when you share them with friends and help others along the way.

Good night, little driver! 🚗💤`,
    placeholders: [
      'character', 'name', 'car_type', 'town_name', 'car_color', 'sparkly_thing',
      'car_feature', 'destination', 'car_name', 'engine_sound', 'road_type',
      'other_character', 'other_vehicle', 'important_place', 'scenic_area',
      'landmark', 'gift', 'parking_place'
    ],
    themes: ['cars', 'adventure', 'helping', 'friendship', 'journey']
  }
];

// Default values for placeholders to create coherent stories
export const defaultPlaceholders: Record<string, string[]> = {
  character: ['bunny', 'kitten', 'puppy', 'bear cub', 'little owl', 'fox'],
  name: ['Luna', 'Star', 'Sunny', 'Willow', 'Sage', 'River', 'Sky', 'Maple'],
  place: ['meadow', 'cottage', 'treehouse', 'garden', 'cozy burrow'],
  magical_element: ['fireflies', 'shooting stars', 'glowing butterflies', 'moonbeams', 'fairy lights'],
  setting: ['enchanted garden', 'moonlit path', 'flower field', 'peaceful woods'],
  animal: ['wise rabbit', 'gentle deer', 'kind hedgehog', 'friendly squirrel', 'peaceful dove'],
  location: ['grove', 'clearing', 'garden', 'meadow', 'hillside'],
  magical_thing: ['dream flowers', 'sleep petals', 'star blossoms', 'moon roses', 'peace lilies'],
  tree_type: ['oak', 'willow', 'maple', 'cherry', 'pine'],
  flower: ['daisy', 'sunflower', 'lavender', 'rose', 'lily'],
  main_animal: ['rabbit', 'squirrel', 'hedgehog', 'fox', 'badger'],
  activity: ['collecting acorns', 'watering flowers', 'picking berries', 'reading stories', 'singing songs'],
  helper_animal: ['mouse', 'chipmunk', 'bird', 'frog', 'butterfly'],
  object: ['branch', 'rock', 'log', 'leaf pile', 'flower pot'],
  friend_name: ['Pip', 'Nutkin', 'Rosie', 'Finn', 'Sage', 'Ivy', 'Clover'],
  food: ['berries', 'acorns', 'flower nectar', 'sweet honey', 'fresh fruit'],
  building_type: ['cozy', 'little', 'charming', 'tiny', 'peaceful'],
  color: ['red', 'blue', 'green', 'yellow', 'purple', 'orange'],
  garden_feature: ['flowers', 'vegetables', 'herbs', 'fruit trees', 'berry bushes'],
  street_name: ['Meadow', 'Blossom', 'Sunset', 'Rainbow', 'Starlight', 'Moonbeam'],
  bedtime_activity: ['dimming the streetlights', 'closing the garden gates', 'saying goodnight to the flowers'],
  shop_type: ['bakery', 'flower shop', 'book store', 'toy shop', 'sweet shop'],
  shopkeeper: ['Benny', 'Rosie', 'Oliver', 'Daisy', 'Sam'],
  task: ['put away the day\'s bread', 'water the night flowers', 'organize the dream books'],
  village_location: ['square', 'park', 'fountain', 'garden', 'playground'],
  creatures: ['fireflies', 'night birds', 'gentle moths', 'cricket friends', 'sleepy cats'],
  wise_animal: ['owl', 'turtle', 'elephant', 'whale', 'tree spirit'],
  good_deed: ['help our neighbors', 'share with friends', 'care for nature', 'spread kindness'],
  positive_thing: ['happiness', 'friendship', 'peaceful thoughts', 'wonderful adventures', 'cozy warmth'],
  sky_feature: ['stars', 'moon', 'gentle clouds', 'twilight sky', 'aurora lights'],
  comfort_item: ['teddy bear', 'soft blanket', 'favorite pillow', 'cuddly toy', 'cozy quilt'],
  weather: ['gentle breeze', 'soft rain', 'peaceful night', 'starry evening', 'calm air'],
  
  // Car adventure placeholders
  car_type: ['little red car', 'friendly blue truck', 'shiny yellow car', 'cozy green van', 'cheerful purple car'],
  town_name: ['Sunnyville', 'Rainbow Town', 'Happy Valley', 'Peaceful Hills', 'Starlight City'],
  car_color: ['bright red', 'sky blue', 'sunshine yellow', 'forest green', 'royal purple', 'coral pink'],
  sparkly_thing: ['diamonds', 'stars', 'jewels', 'sunshine', 'rainbows'],
  car_feature: ['comfy seats', 'friendly horn', 'sparkly wheels', 'cozy interior', 'happy headlights'],
  destination: ['the park', 'the library', 'grandma&apos;s house', 'the ice cream shop', 'the playground'],
  car_name: ['Buddy', 'Sparkles', 'Zoom', 'Happy', 'Sunshine', 'Rainbow', 'Star'],
  engine_sound: ['vroom vroom', 'purr purr', 'beep beep', 'chug chug', 'zoom zoom'],
  road_type: ['winding road', 'quiet street', 'scenic highway', 'tree-lined path', 'peaceful avenue'],
  other_character: ['little mouse', 'friendly rabbit', 'kind squirrel', 'helpful hedgehog', 'cheerful bird'],
  other_vehicle: ['bicycle', 'scooter', 'skateboard', 'little wagon', 'toy car'],
  important_place: ['school', 'the hospital', 'work', 'the store', 'home'],
  scenic_area: ['flower fields', 'rolling hills', 'pretty gardens', 'peaceful meadows', 'shady forests'],
  landmark: ['big oak tree', 'rainbow bridge', 'sparkling fountain', 'old windmill', 'cozy cottage'],
  gift: ['fuzzy dice', 'air freshener', 'steering wheel cover', 'car sticker', 'lucky charm'],
  parking_place: ['garage', 'driveway', 'parking spot', 'carport', 'safe place']
};