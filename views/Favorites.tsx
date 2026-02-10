
import React from 'react';
import { PETS } from '../constants';
import { Pet } from '../types';

interface FavoritesProps {
  onPetClick: (pet: Pet) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

const Favorites: React.FC<FavoritesProps> = ({ onPetClick, favorites, onToggleFavorite }) => {
  const favoritePets = PETS.filter(pet => favorites.includes(pet.id));

  return (
    <div className="flex flex-col h-full bg-background-light pb-32">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md px-4 pt-6 pb-4 border-b border-gray-100">
        <h1 className="text-2xl font-black text-gray-900 tracking-tight text-center">我的收藏</h1>
      </header>

      <main className="flex-1 px-4 pt-6">
        {favoritePets.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {favoritePets.map((pet) => (
              <div
                key={pet.id}
                onClick={() => onPetClick(pet)}
                className="flex flex-col group cursor-pointer"
              >
                <div className="relative w-full aspect-[4/5] bg-slate-200 rounded-[2rem] overflow-hidden shadow-sm">
                  <div
                    className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url("${pet.image}")` }}
                  ></div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(pet.id);
                    }}
                    className="absolute top-3 right-3 w-9 h-9 bg-white text-red-500 shadow-lg rounded-full flex items-center justify-center active:scale-90 transition-all"
                  >
                    <span className="material-symbols-outlined filled-icon">favorite</span>
                  </button>
                </div>
                <div className="pt-3 px-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold leading-tight">{pet.name}</h4>
                    <span className={`material-symbols-outlined text-lg ${pet.gender === 'female' ? 'text-pink-400' : 'text-blue-400'}`}>
                      {pet.gender === 'female' ? 'female' : 'male'}
                    </span>
                  </div>
                  <p className="text-slate-500 text-xs font-bold mt-1">{pet.breed} • {pet.age}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center pt-20 text-center px-8">
            <div className="size-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-4xl text-gray-300">favorite_border</span>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">暂无收藏</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              您还没有收藏任何宠物哦。快去首页看看那些可爱的小生命吧！
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Favorites;
