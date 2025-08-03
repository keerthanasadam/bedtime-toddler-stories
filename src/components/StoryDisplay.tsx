'use client';

import { Story } from '@/types/story';

interface StoryDisplayProps {
  story: Story | null;
  onNewStory: () => void;
}

export default function StoryDisplay({ story, onNewStory }: StoryDisplayProps) {
  if (!story) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-xl p-8 border-2 border-purple-100">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-purple-800 mb-4">
            📖 {story.title} 📖
          </h1>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-purple-600">
            <span className="flex items-center gap-1">
              ⏱️ Reading time: {story.readingTime} minute{story.readingTime !== 1 ? 's' : ''}
            </span>
            <span className="flex items-center gap-1">
              🏷️ Keywords: {story.keywords.join(', ')}
            </span>
          </div>
        </div>

        {/* Story Content */}
        <div className="story-content">
          <div className="prose prose-lg prose-purple max-w-none text-gray-800 leading-relaxed">
            {story.content.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4 text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t-2 border-purple-100">
          <button
            onClick={onNewStory}
            className="flex-1 py-3 px-6 text-lg font-semibold text-purple-700 bg-white border-2 border-purple-300 rounded-xl hover:bg-purple-50 transition-colors"
          >
            ✨ Create Another Story
          </button>
          <button
            onClick={handlePrint}
            className="flex-1 py-3 px-6 text-lg font-semibold text-white bg-gradient-to-r from-green-500 to-teal-500 rounded-xl hover:from-green-600 hover:to-teal-600 transition-all shadow-lg hover:shadow-xl"
          >
            🖨️ Print Story
          </button>
        </div>
      </div>

      {/* Reading Tips */}
      <div className="mt-6 bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
        <h3 className="text-xl font-bold text-yellow-800 mb-3">
          💡 Reading Tips for Parents:
        </h3>
        <ul className="text-yellow-700 space-y-2">
          <li>• Read slowly and use different voices for characters</li>
          <li>• Pause to ask what your child thinks will happen next</li>
          <li>• Point out the keywords your child chose in the story</li>
          <li>• Dim the lights to create a cozy bedtime atmosphere</li>
          <li>• End with a gentle discussion about the story&apos;s message</li>
        </ul>
      </div>

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          .story-content {
            font-size: 14pt;
            line-height: 1.6;
          }
          
          button {
            display: none !important;
          }
          
          .bg-gradient-to-br {
            background: white !important;
          }
        }
      `}</style>
    </div>
  );
}