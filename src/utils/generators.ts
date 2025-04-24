import { faker } from '@faker-js/faker';
import { createAvatar } from '@dicebear/core';
import * as pixelArt from '@dicebear/pixel-art';
import * as adventurer from '@dicebear/adventurer';
import * as bottts from '@dicebear/bottts';
import * as croodles from '@dicebear/croodles';
import * as notionists from '@dicebear/notionists';
import * as openPeeps from '@dicebear/open-peeps';
import * as thumbs from '@dicebear/thumbs';

export interface AvatarItem {
  name: string;
  avatar: string;
  id: string;
}

// List of country names to avoid
const countryNames = new Set([
  'afghanistan', 'albania', 'algeria', 'andorra', 'angola', 'argentina', 'armenia', 'australia',
  'austria', 'azerbaijan', 'bahamas', 'bahrain', 'bangladesh', 'barbados', 'belarus', 'belgium',
  'belize', 'benin', 'bhutan', 'bolivia', 'bosnia', 'botswana', 'brazil', 'brunei', 'bulgaria',
  'burkina', 'burundi', 'cambodia', 'cameroon', 'canada', 'chad', 'chile', 'china', 'colombia',
  'comoros', 'congo', 'croatia', 'cuba', 'cyprus', 'czech', 'denmark', 'djibouti', 'dominica',
  'ecuador', 'egypt', 'eritrea', 'estonia', 'eswatini', 'ethiopia', 'fiji', 'finland', 'france',
  'gabon', 'gambia', 'georgia', 'germany', 'ghana', 'greece', 'grenada', 'guatemala', 'guinea',
  'guyana', 'haiti', 'honduras', 'hungary', 'iceland', 'india', 'indonesia', 'iran', 'iraq',
  'ireland', 'israel', 'italy', 'jamaica', 'japan', 'jordan', 'kazakhstan', 'kenya', 'kiribati',
  'korea', 'kosovo', 'kuwait', 'kyrgyzstan', 'laos', 'latvia', 'lebanon', 'lesotho', 'liberia',
  'libya', 'liechtenstein', 'lithuania', 'luxembourg', 'madagascar', 'malawi', 'malaysia', 'maldives',
  'mali', 'malta', 'mauritania', 'mauritius', 'mexico', 'micronesia', 'moldova', 'monaco', 'mongolia',
  'montenegro', 'morocco', 'mozambique', 'myanmar', 'namibia', 'nauru', 'nepal', 'netherlands',
  'zealand', 'nicaragua', 'niger', 'nigeria', 'macedonia', 'norway', 'oman', 'pakistan', 'palau',
  'palestine', 'panama', 'paraguay', 'peru', 'philippines', 'poland', 'portugal', 'qatar', 'romania',
  'russia', 'rwanda', 'samoa', 'marino', 'arabia', 'senegal', 'serbia', 'seychelles', 'sierra',
  'singapore', 'slovakia', 'slovenia', 'solomon', 'somalia', 'spain', 'lanka', 'sudan', 'suriname',
  'sweden', 'switzerland', 'syria', 'taiwan', 'tajikistan', 'tanzania', 'thailand', 'togo', 'tonga',
  'trinidad', 'tobago', 'tunisia', 'turkey', 'turkmenistan', 'tuvalu', 'uganda', 'ukraine',
  'emirates', 'kingdom', 'america', 'uruguay', 'uzbekistan', 'vanuatu', 'vatican', 'venezuela',
  'vietnam', 'yemen', 'zambia', 'zimbabwe'
]);

// Single word options for human nicknames
const humanNicknameOptions = [
  // Adjectives make good nicknames
  () => faker.word.adjective(),
  // Common nouns
  () => faker.word.noun(),
  // Animals can be used for human nicknames too
  () => faker.animal.type(),
  // Colors make good nicknames
  () => faker.color.human(),
  // Product adjectives
  () => faker.commerce.productAdjective(),
  // Hacker adjectives for tech-themed nicknames
  () => faker.hacker.adjective(),
  // Hacker nouns
  () => faker.hacker.noun(),
];

// Human name generator that returns a single word nickname
export function generateHumanName(startingLetter?: string): string {
  let name = '';
  let attempts = 0;
  const maxAttempts = 30; // Increase max attempts to find suitable names
  
  // If no starting letter is specified, generate a random single word nickname
  if (!startingLetter) {
    while (attempts < maxAttempts) {
      const nameGenerator = humanNicknameOptions[Math.floor(Math.random() * humanNicknameOptions.length)];
      name = nameGenerator();
      
      // Remove any numbers
      name = name.replace(/[0-9]/g, '');
      
      // Check if it's a single word and not a country name
      if (name.indexOf(' ') === -1 && !countryNames.has(name.toLowerCase())) {
        // Capitalize the first letter
        return name.charAt(0).toUpperCase() + name.slice(1);
      }
      
      attempts++;
    }
    
    // Fallback
    return 'Buddy';
  }
  
  // If a starting letter is specified, generate with that letter
  while (attempts < maxAttempts) {
    const nameGenerator = humanNicknameOptions[Math.floor(Math.random() * humanNicknameOptions.length)];
    name = nameGenerator();
    
    // Remove any numbers
    name = name.replace(/[0-9]/g, '');
    
    // Check if it starts with the right letter, is a single word, and not a country name
    if (name.charAt(0).toUpperCase() === startingLetter.toUpperCase() && 
        name.indexOf(' ') === -1 && 
        !countryNames.has(name.toLowerCase())) {
      // Capitalize the first letter
      return name.charAt(0).toUpperCase() + name.slice(1);
    }
    
    attempts++;
  }
  
  // If we couldn't find a suitable name, create one with the starting letter
  const nameGenerator = humanNicknameOptions[Math.floor(Math.random() * humanNicknameOptions.length)];
  name = nameGenerator().replace(/[0-9]/g, '');
  if (name.indexOf(' ') !== -1) {
    name = name.split(' ')[0]; // Take just the first word
  }
  return startingLetter.toUpperCase() + name.substring(1);
}

// Single word options for pet nicknames
const petNicknameOptions = [
  // Animal types make good pet names
  () => faker.animal.type(),
  // Colors can be pet names
  () => faker.color.human(),
  // Food names are often used for pets
  () => faker.food.fruit(),
  // Snacks make cute pet names
  () => faker.commerce.product(),
  // Adjectives can be fun pet names
  () => faker.word.adjective(),
  // Common nouns
  () => faker.word.noun(),
];

// Pet name generator that returns a single word nickname
export function generatePetName(startingLetter?: string): string {
  let name = '';
  let attempts = 0;
  const maxAttempts = 30; // Increase max attempts to find suitable names
  
  // If no starting letter is specified, generate a random single word nickname
  if (!startingLetter) {
    while (attempts < maxAttempts) {
      const nameGenerator = petNicknameOptions[Math.floor(Math.random() * petNicknameOptions.length)];
      name = nameGenerator();
      
      // Remove any numbers
      name = name.replace(/[0-9]/g, '');
      
      // Check if it's a single word and not a country name
      if (name.indexOf(' ') === -1 && !countryNames.has(name.toLowerCase())) {
        // Capitalize the first letter
        return name.charAt(0).toUpperCase() + name.slice(1);
      }
      
      attempts++;
    }
    
    // Fallback
    return 'Fluffy';
  }
  
  // If a starting letter is specified, generate with that letter
  while (attempts < maxAttempts) {
    const nameGenerator = petNicknameOptions[Math.floor(Math.random() * petNicknameOptions.length)];
    name = nameGenerator();
    
    // Remove any numbers
    name = name.replace(/[0-9]/g, '');
    
    // Check if it starts with the right letter, is a single word, and not a country name
    if (name.charAt(0).toUpperCase() === startingLetter.toUpperCase() && 
        name.indexOf(' ') === -1 && 
        !countryNames.has(name.toLowerCase())) {
      // Capitalize the first letter
      return name.charAt(0).toUpperCase() + name.slice(1);
    }
    
    attempts++;
  }
  
  // If we couldn't find a suitable name, create one with the starting letter
  const nameGenerator = petNicknameOptions[Math.floor(Math.random() * petNicknameOptions.length)];
  name = nameGenerator().replace(/[0-9]/g, '');
  if (name.indexOf(' ') !== -1) {
    name = name.split(' ')[0]; // Take just the first word
  }
  return startingLetter.toUpperCase() + name.substring(1);
}

// Human avatar generator
export async function generateHumanAvatar(seed?: string): Promise<string> {
  const seedValue = seed || Math.random().toString();
  const styleChoice = Math.random() > 0.5 ? 'pixelArt' : 'adventurer';
  
  let avatar;
  if (styleChoice === 'pixelArt') {
    avatar = createAvatar(pixelArt, {
      seed: seedValue,
      size: 128,
    });
  } else {
    avatar = createAvatar(adventurer, {
      seed: seedValue,
      size: 128,
    });
  }
  
  return await avatar.toDataUri();
}

// Pet avatar generator using bot-style avatars
export async function generatePetAvatar(seed?: string): Promise<string> {
  const useSeed = seed || Math.random().toString();
  
  // Use bottts style for robot/bot-style pet avatars
  const avatar = createAvatar(bottts, {
    seed: useSeed,
    size: 128,
    // Bot-style customization options
    backgroundColor: ['b6e3f4', 'c0aede', 'd1d4f9', 'ffd5dc', 'ffdfbf'],
    // Add some variety to the bot features
    eyes: ['bulging', 'eva', 'glow', 'round', 'robocop'],
    mouth: ['bite', 'diagram', 'grill01', 'grill02', 'grill03', 'smile01', 'smile02'],
    sides: ['antenna01', 'antenna02', 'cables01', 'cables02', 'round', 'square'],
    top: ['antenna', 'bulb01', 'glowingBulb01', 'lights', 'radar', 'horns'],
    texture: ['circuits', 'camo01', 'dots'],
  });
  
  return await avatar.toDataUri();
}

// Generate all letters of the alphabet
export function getAllLetters(): string[] {
  return 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
}

// Bulk generate human avatars and names with even distribution across letters
export async function generateBulkHumans(countPerLetter: number = 66): Promise<AvatarItem[]> {
  const items: AvatarItem[] = [];
  const letters = getAllLetters();
  const batchSize = 20; // Process in batches to avoid memory issues
  
  // For each letter of the alphabet
  for (const letter of letters) {
    const batches = Math.ceil(countPerLetter / batchSize);
    
    for (let batch = 0; batch < batches; batch++) {
      const batchPromises = [];
      const startIdx = batch * batchSize;
      const endIdx = Math.min(startIdx + batchSize, countPerLetter);
      const itemsToGenerate = endIdx - startIdx;
      
      for (let i = 0; i < itemsToGenerate; i++) {
        const timestamp = Date.now();
        const randomVal = Math.random().toString(36).substring(2, 10);
        const seed = `human-${letter}-${i}-${timestamp}-${randomVal}`;
        const name = generateHumanName(letter);
        
        // Create a promise for each avatar generation
        const promise = generateHumanAvatar(seed).then(avatar => ({
          name,
          avatar,
          id: `human-${letter}-${i}-${timestamp}-${randomVal}`
        }));
        
        batchPromises.push(promise);
      }
      
      // Wait for the current batch to complete
      const batchResults = await Promise.all(batchPromises);
      items.push(...batchResults);
    }
  }
  
  // Sort by name alphabetically
  return items.sort((a, b) => a.name.localeCompare(b.name));
}

// Bulk generate pet avatars and names with even distribution across letters
export async function generateBulkPets(countPerLetter: number = 66): Promise<AvatarItem[]> {
  const items: AvatarItem[] = [];
  const letters = getAllLetters();
  const batchSize = 20; // Process in batches to avoid memory issues
  
  // For each letter of the alphabet
  for (const letter of letters) {
    const batches = Math.ceil(countPerLetter / batchSize);
    
    for (let batch = 0; batch < batches; batch++) {
      const batchPromises = [];
      const startIdx = batch * batchSize;
      const endIdx = Math.min(startIdx + batchSize, countPerLetter);
      const itemsToGenerate = endIdx - startIdx;
      
      for (let i = 0; i < itemsToGenerate; i++) {
        const timestamp = Date.now();
        const randomVal = Math.random().toString(36).substring(2, 10);
        const seed = `pet-${letter}-${i}-${timestamp}-${randomVal}`;
        const name = generatePetName(letter);
        
        // Create a promise for each avatar generation
        const promise = generatePetAvatar(seed).then(avatar => ({
          name,
          avatar,
          id: `pet-${letter}-${i}-${timestamp}-${randomVal}`
        }));
        
        batchPromises.push(promise);
      }
      
      // Wait for the current batch to complete
      const batchResults = await Promise.all(batchPromises);
      items.push(...batchResults);
    }
  }
  
  // Sort by name alphabetically
  return items.sort((a, b) => a.name.localeCompare(b.name));
}

// Group items by first letter
export function groupByFirstLetter(items: AvatarItem[]): Record<string, AvatarItem[]> {
  const grouped: Record<string, AvatarItem[]> = {};
  
  items.forEach(item => {
    const firstLetter = item.name.charAt(0).toUpperCase();
    if (!grouped[firstLetter]) {
      grouped[firstLetter] = [];
    }
    grouped[firstLetter].push(item);
  });
  
  return grouped;
}
