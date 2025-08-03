'use client';

import { useState, useEffect } from 'react';
import { generateKeywordSuggestions, getThemedKeywordSets } from '@/lib/keywordSuggestions';

interface KeywordInputProps {
  onGenerateStory: (keywords: string[]) => void;
  isGenerating?: boolean;
}

export default function KeywordInput({ onGenerateStory, isGenerating = false }: KeywordInputProps) {
  const [keywords, setKeywords] = useState<string>('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (keywords.trim()) {
      const keywordArray = keywords
        .split(',')
        .map(k => k.trim())
        .filter(k => k.length > 0);
      onGenerateStory(keywordArray);
    }
  };

  // Enhanced suggestions with smart recommendations
  const [smartSuggestions, setSmartSuggestions] = useState<string[]>([
    'adventure', 'magic', 'friendship', 'forest', 'rainbow', 'dragon', 'princess', 'treasure'
  ]);
  
  const [showThemedSets, setShowThemedSets] = useState(false);
  
  // Update suggestions when keywords change
  useEffect(() => {
    const currentKeywords = keywords
      .split(',')
      .map(k => k.trim())
      .filter(k => k.length > 0);
    
    if (currentKeywords.length > 0) {
      const newSuggestions = generateKeywordSuggestions(currentKeywords, 8);
      setSmartSuggestions(newSuggestions);
    }
  }, [keywords]);

  const handleSuggestionClick = (keyword: string) => {
    const currentKeywords = keywords.split(',').map(k => k.trim()).filter(k => k.length > 0);
    if (!currentKeywords.includes(keyword)) {
      const newKeywords = [...currentKeywords, keyword].join(', ');
      setKeywords(newKeywords);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 border-2 border-purple-100">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-purple-800 mb-2">
          ✨ Create Your Magical Story ✨
        </h2>
        <p className="text-purple-600">
          Tell me some words you'd like in your bedtime story!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="keywords" className="block text-lg font-semibold text-purple-700 mb-2">
            Magic Words (separate with commas):
          </label>
          <input
            id="keywords"
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="cat, rainbow, adventure, magic..."
            className="w-full px-4 py-3 text-lg border-2 border-purple-200 rounded-xl focus:border-purple-400 focus:outline-none transition-colors"
            disabled={isGenerating}
          />
        </div>

        {/* Smart Suggestions */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-purple-600">
              💡 Smart suggestions for you:
            </p>
            <button
              type="button"
              onClick={() => setShowThemedSets(!showThemedSets)}
              className="text-xs text-purple-500 hover:text-purple-700 underline"
            >
              {showThemedSets ? 'Hide themed sets' : 'Show themed sets'}
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-3">
            {smartSuggestions.map((keyword) => (
              <button
                key={keyword}
                type="button"
                onClick={() => handleSuggestionClick(keyword)}
                className="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 transition-colors border border-purple-200"
                disabled={isGenerating}
              >
                {keyword}
              </button>
            ))}
          </div>
          
          {/* Themed Keyword Sets */}
          {showThemedSets && (
            <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
              <p className="text-sm font-medium text-purple-700 mb-3">🎭 Choose a theme:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {Object.entries(getThemedKeywordSets()).map(([theme, themeKeywords]) => (
                  <div key={theme} className="bg-white rounded-lg p-3 border border-purple-200">
                    <h4 className="text-sm font-semibold text-purple-800 mb-2">{theme}</h4>
                    <div className="flex flex-wrap gap-1">
                      {themeKeywords.slice(0, 4).map((keyword) => (
                        <span
                          key={keyword}
                          className="text-xs px-2 py-1 bg-purple-100 text-purple-600 rounded-full cursor-pointer hover:bg-purple-200"
                          onClick={() => handleSuggestionClick(keyword)}
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const currentKeywords = keywords.split(',').map(k => k.trim()).filter(k => k.length > 0);
                        const selectedThemeKeywords = themeKeywords.slice(0, 3);
                        const combinedKeywords = [...currentKeywords, ...selectedThemeKeywords];
                        setKeywords(combinedKeywords.join(', '));
                      }}
                      className="text-xs text-purple-500 hover:text-purple-700 mt-2 underline"
                    >
                      Use this theme
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!keywords.trim() || isGenerating}
          className="w-full py-4 text-xl font-bold text-white bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl hover:from-purple-600 hover:to-pink-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl"
        >
          {isGenerating ? (
            <span className="flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Creating Your Story...
            </span>
          ) : (
            '🌟 Generate My Story! 🌟'
          )}
        </button>
      </form>

      <div className="mt-6 text-center text-sm text-purple-500">
        <p>Stories are perfect for ages 2-6 and take about 3-5 minutes to read! 📚</p>
      </div>
    </div>
  );
}