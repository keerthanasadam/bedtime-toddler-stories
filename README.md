# 🌙 Bedtime Stories Generator

A magical web application that creates personalized bedtime stories for toddlers based on keywords you provide. Perfect for children ages 2-6!

## ✨ Features

- **Keyword-Based Generation**: Enter any keywords and watch them come to life in a story
- **Toddler-Friendly**: Stories are designed for ages 2-6 with simple language and positive themes
- **Perfect Length**: Each story takes 3-5 minutes to read - ideal for bedtime
- **Responsive Design**: Works beautifully on desktop, tablet, and mobile devices
- **Print Feature**: Print stories to read offline or save for later
- **Beautiful UI**: Colorful, engaging interface that appeals to both kids and parents
- **Multiple Templates**: Various story themes including magical adventures, forest friends, and village tales

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd bedtime-stories
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎯 How to Use

1. **Enter Keywords**: Type in words you'd like to see in the story (e.g., "cat, rainbow, adventure")
2. **Generate Story**: Click the magic button to create your personalized story
3. **Read Together**: Enjoy the story with your little one
4. **Create More**: Generate as many stories as you like with different keywords
5. **Print & Save**: Use the print feature to save stories for offline reading

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components
- **Story Generation**: Template-based system with smart keyword integration

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main story generator page
│   └── not-found.tsx       # Custom 404 page
├── components/
│   ├── KeywordInput.tsx    # Keyword input form
│   ├── StoryDisplay.tsx    # Story display component
│   └── LoadingAnimation.tsx # Loading animation
├── lib/
│   ├── storyGenerator.ts   # Story generation logic
│   └── storyTemplates.ts   # Story templates and placeholders
└── types/
    └── story.ts            # TypeScript type definitions
```

## 🎨 Story Templates

The app includes three main story types:

1. **Magical Adventure**: Enchanted tales with magical elements
2. **Forest Friends**: Stories about friendship and kindness in nature
3. **Sleepy Village**: Community-focused bedtime stories

Each template intelligently incorporates your keywords into the narrative.

## 🌟 Features for Parents

- **Reading Time**: Each story shows estimated reading time
- **Reading Tips**: Helpful suggestions for engaging bedtime reading
- **Print-Friendly**: Stories format beautifully for printing
- **Age-Appropriate**: Content designed specifically for toddlers
- **Positive Themes**: All stories promote kindness, friendship, and imagination

## 📱 Responsive Design

The app is fully responsive and works great on:
- Desktop computers
- Tablets
- Mobile phones
- Touch devices

## 🚀 Deployment

The app can be easily deployed to any platform that supports Next.js:

### Vercel (Recommended)
```bash
npm run build
# Deploy to Vercel
```

### Other Platforms
```bash
npm run build
npm start
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add new story templates
- Improve the UI/UX
- Fix bugs or add features
- Enhance the story generation logic

## 📄 License

This project is open source and available under the MIT License.

## 🎈 Perfect For

- Bedtime routines
- Quiet time activities
- Encouraging imagination
- Learning new vocabulary
- Building reading habits
- Parent-child bonding

Sweet dreams and happy reading! 🌙✨
