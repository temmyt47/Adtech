import React from 'react';
import { ExternalLink, Star, Clock } from 'lucide-react';

const Card = ({ item, type }) => {
  if (type === 'training') {
    return (
      <div className="card">
        <div className="card-image mb-4 text-center rounded-lg overflow-hidden h-48 w-full bg-slate-900">
          <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="card-content">
          <span className="text-sm font-semibold text-blue-400 mb-2 block uppercase tracking-wider">{item.platform} • {item.category}</span>
          <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>
          
          <div className="flex justify-between items-center mt-auto">
            <div className="text-gray-500 text-sm flex items-center gap-1">
              {item.duration && <><Clock size={14} /> {item.duration}</>}
              {item.rating && <><Star size={14} className="text-yellow-400" /> {item.rating}</>}
            </div>
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-sm py-2 px-4 flex items-center gap-2">
              View <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'service') {
    return (
      <div className="card flex flex-col h-full">
        <div className="mb-4 text-blue-500 p-3 bg-blue-500/10 rounded-full w-fit">
           {/* Icon rendering handled by parent usually or dynamic import, simplifying here for now */}
           <span className="font-bold text-2xl">⚡</span> 
        </div>
        <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
        <p className="text-gray-400 mb-4 flex-grow">{item.description}</p>
        <div className="text-2xl font-bold text-emerald-400">{item.price}</div>
      </div>
    );
  }

  if (type === 'freelance') {
    return (
      <div className="card border-l-4 border-blue-500">
        <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
        <p className="text-gray-400 mb-4">{item.description}</p>
        <div className="flex flex-wrap gap-2">
          {item.tags.map(tag => (
            <span key={tag} className="text-xs bg-slate-700 text-blue-300 px-2 py-1 rounded-full">{tag}</span>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default Card;
