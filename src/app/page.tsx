'use client';

import { useState } from 'react';
import KeywordInput from '@/components/KeywordInput';
import StoryDisplay from '@/components/StoryDisplay';
import LoadingAnimation from '@/components/LoadingAnimation';
import { generateStory } from '@/lib/storyGenerator';
import { Story } from '@/types/story';

export default function Home() {
  const [story, setStory] = useState<Story | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerateStory = async (keywords: string[]) => {
    setIsGenerating(true);
    
    // Add a small delay to show the loading state
    setTimeout(() => {
      const newStory = generateStory(keywords);
      setStory(newStory);
      setIsGenerating(false);
    }, 1500);
  };

  const handleNewStory = () => {
    setStory(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
            🌙 Bedtime Stories 🌙
          </h1>
          <p className="text-xl md:text-2xl text-purple-700 font-medium">
            Magical tales created just for you!
          </p>
        </header>

        {/* Main Content */}
        <main className="space-y-8">
          {isGenerating ? (
            <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border-2 border-purple-100">
              <LoadingAnimation />
            </div>
          ) : !story ? (
            <KeywordInput 
              onGenerateStory={handleGenerateStory} 
              isGenerating={isGenerating}
            />
          ) : (
            <StoryDisplay 
              story={story} 
              onNewStory={handleNewStory} 
            />
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-16 pt-8 border-t border-purple-200">
          <p className="text-purple-600">
            Sweet dreams and happy reading! ✨
          </p>
          <p className="text-sm text-purple-500 mt-2">
            Perfect for children ages 2-6 years old
          </p>
        </footer>
      </div>
    </div>
  );
}
