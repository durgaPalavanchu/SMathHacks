import React from 'react';

// For the icons, we can use simple emojis or SVG. For simplicity in a single file without external dependencies other than React, we'll use emojis mapped by id.
const getIcon = (id) => {
  const iconMap = {
    'echobot': '🤖',
    'problems': '⚠️',
    'noise-cancellation': '🎧',
    'what-is-noise': '🔊❓',
    'impacts': '🐟',
    'why-care': '🌍',
    'human-creation': '🏭',
    'shipping': '🚢',
    'container-ships': '⛴️',
    'oil-tankers': '🛢️🚢',
    'bulk-carrier': '🛳️',
    'cruise-ships': '🚢',
    'ferries': '⛴️',
    'lng-lpg': '⛽🚢',
    'fishing-trawlers': '🎣',
    'naval-ships': '🛥️',
    'research-vessels': '🔬🚢',
    'sonar': '📡',
    'mfas': '🔊',
    'lfas': '🔉',
    'sonobuoys': '📡',
    'hull-mounted': '⚓',
    'towed-array': '〰️',
    'mining': '⛏️',
    'seabed-crawlers': '🤖⛏️',
    'hydraulic-suction': '🧹',
    'drilling-machines': '🔩',
    'riser-lifting': '🏗️',
    'support-ships': '🚢',
    'explosions': '💥',
    'depth-charges': '💣',
    'naval-mines': '🧨',
    'torpedoes': '🚀',
    'underwater-demo': '💥🧨',
    'asw-weapons': '🚀💣',
    'what-is-noise': '🔊❓',
    'statistics': '📊',
  };
  return iconMap[id] || '💧';
};

const Bubble = ({ bubble, onClick }) => {
  return (
    <div className="bubble" onClick={() => onClick(bubble)}>
      <div style={{ fontSize: '3rem', marginBottom: '0.5rem', filter: 'drop-shadow(0 2px 5px rgba(0,0,0,0.5))' }}>
        {getIcon(bubble.id)}
      </div>
      <span className="bubble-label">{bubble.label}</span>
    </div>
  );
};

export default Bubble;
