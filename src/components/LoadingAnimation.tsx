'use client';

export default function LoadingAnimation() {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative w-24 h-24 mb-6">
        {/* Spinning book icon */}
        <div className="absolute inset-0 animate-spin">
          <div className="w-full h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-lg shadow-lg"></div>
        </div>
        <div className="absolute inset-2 bg-white rounded-md flex items-center justify-center">
          <span className="text-2xl">📚</span>
        </div>
      </div>
      
      {/* Animated text */}
      <div className="text-center">
        <h3 className="text-2xl font-bold text-purple-700 mb-2">
          Creating your magical story...
        </h3>
        <div className="flex items-center justify-center space-x-1">
          <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></span>
          <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></span>
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
        </div>
      </div>
    </div>
  );
}