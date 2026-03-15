import React, { useState } from 'react';
import { bubbleTree } from './data/bubbles';
import Bubble from './components/Bubble';
import AIChat from './components/AIChat';
import NoiseCancellation from './components/NoiseCancellation';
import './index.css';

const App = () => {
  // state traces the path of clicked bubbles to allow going back.
  // path includes objects containing `label` and `children`, or a special type for AI/leaf nodes.
  const [path, setPath] = useState([{ 
    id: 'root', 
    label: 'Pollution in Ocean', 
    // Extracting the 4 main bubbles from the tree we built earlier
    children: bubbleTree.children
  }]);

  const [activeContent, setActiveContent] = useState(null);

  const currentLevel = path[path.length - 1];

  // Additional ambient bubbles for pure aesthetic
  const ambientBubbles = Array.from({ length: 15 }).map((_, i) => ({
    id: `ambient-${i}`,
    left: `${Math.random() * 100}%`,
    animationDuration: `${10 + Math.random() * 20}s`,
    animationDelay: `-${Math.random() * 20}s`,
    width: `${10 + Math.random() * 40}px`,
    height: `${10 + Math.random() * 40}px`,
  }));

  const handleBubbleClick = (bubble) => {
    // If the bubble has children, dive deeper
    if (bubble.children) {
      setPath((prev) => [...prev, bubble]);
    } 
    // If it's a leaf node or a special node like 'ai', show its content
    else {
      setActiveContent(bubble);
    }
  };

  const handleBack = () => {
    setPath((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    setActiveContent(null);
  };

  const closeContentPanel = () => {
    setActiveContent(null);
  };

  return (
    <>
      {/* Background Flowing Layer */}
      <div className="water-flow" />

      {/* Ambient Rising Bubbles */}
      <div className="ambient-layer">
        {ambientBubbles.map((ab) => (
          <div 
            key={ab.id} 
            className="ambient-bubble" 
            style={{
              left: ab.left,
              width: ab.width,
              height: ab.height,
              animationDuration: ab.animationDuration,
              animationDelay: ab.animationDelay
            }}
          />
        ))}
      </div>

      <div className="app-container">
        <header className="header">
          {path.length > 1 && (
             <button className="back-button" onClick={handleBack}>
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="19" y1="12" x2="5" y2="12"></line>
                  <polyline points="12 19 5 12 12 5"></polyline>
               </svg>
               Back up
             </button>
          )}
          <h1 className="title">{currentLevel.label}</h1>
        </header>

        {/* Bubble Grid */}
        <div className="bubble-wrapper">
          {/* SVG Canvas for drawing connected lines */}
          <svg className="connections-canvas">
            {/* 
              We can attempt to draw lines from the center title down to the bubbles,
              but since it's a flexbox layout, getting absolute coordinates requires 
              refs and resize observing. Let's rely on the requested "floating" and 
              "sub-bubbles expand" nature using the flex grid and animations.
            */}
          </svg>
          
          <div className="bubble-container">
            {currentLevel.children && currentLevel.children.map((bubble) => (
              <Bubble key={bubble.id} bubble={bubble} onClick={handleBubbleClick} />
            ))}
          </div>
        </div>

        {/* Content Display Modal / Panel */}
        {activeContent && (
          <div className="content-modal-overlay" onClick={closeContentPanel}>
            <div className="content-panel active" onClick={e => e.stopPropagation()}>
              <button className="panel-close" onClick={closeContentPanel}>×</button>
              <h2 className="panel-title">{activeContent.label}</h2>
              
              <div className="panel-body">
                {activeContent.type === 'ai' ? (
                  <AIChat />
                ) : activeContent.id === 'noise-cancellation' ? (
                  <NoiseCancellation />
                ) : (
                  <p>
                    {activeContent.content || "Detailed information about this specific topic."}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
};

export default App;
