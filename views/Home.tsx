
import React, { useState } from 'react';
import { PETS } from '../constants';
import { PetCategory, Pet } from '../types';

interface HomeProps {
  onPetClick: (pet: Pet) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

const Home: React.FC<HomeProps> = ({ onPetClick, favorites, onToggleFavorite }) => {
  const [activeCategory, setActiveCategory] = useState<PetCategory>(PetCategory.ALL);

  const categories = [
    { id: PetCategory.ALL, label: '全部', icon: 'pets' },
    { id: PetCategory.DOG, label: '狗狗', icon: 'pets' },
    { id: PetCategory.CAT, label: '猫咪', icon: 'pets' },
  ];

  const filteredPets = activeCategory === PetCategory.ALL 
    ? PETS 
    : PETS.filter(p => p.category === activeCategory);

  return (
    <div className="flex flex-col h-full bg-background-light dark:bg-background-dark pb-32">
      <header className="sticky top-0 z-20 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-6 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">当前位置</span>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-primary text-xl">location_on</span>
              <h3 className="font-bold text-lg leading-tight">北京</h3>
              <span className="material-symbols-outlined text-slate-400">expand_more</span>
            </div>
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-sm cursor-pointer">
            <img alt="User" src="https://picsum.photos/id/64/100/100" />
          </div>
        </div>

        <div className="relative flex items-center gap-3">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-slate-400">search</span>
            </div>
            <input
              className="w-full h-14 pl-12 pr-4 bg-white border-none rounded-2xl text-base focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 shadow-sm"
              placeholder="搜索品种或特征"
              type="text"
            />
          </div>
          <button className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20 active:scale-95 transition-transform">
            <span className="material-symbols-outlined">tune</span>
          </button>
        </div>
      </header>

      <main className="flex-1">
        <div className="mt-4">
          <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar py-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex h-11 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 text-sm font-bold shadow-sm transition-all ${
                  activeCategory === cat.id
                    ? 'bg-secondary text-white'
                    : 'bg-white text-slate-700 border border-slate-100'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
                <p>{cat.label}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between px-4 pt-6 pb-3">
          <h2 className="text-xl font-bold tracking-tight">附近的宠物</h2>
          <button className="text-primary text-sm font-bold">查看全部</button>
        </div>

        <div className="grid grid-cols-2 gap-4 px-4">
          {filteredPets.map((pet) => (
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
                  className={`absolute top-3 right-3 w-9 h-9 backdrop-blur-md rounded-full flex items-center justify-center transition-all active:scale-90 ${
                    favorites.includes(pet.id) 
                      ? 'bg-white text-red-500' 
                      : 'bg-white/30 text-white hover:bg-white/50'
                  }`}
                >
                  <span className={`material-symbols-outlined ${favorites.includes(pet.id) ? 'filled-icon' : ''}`}>favorite</span>
                </button>
                {pet.status && (
                  <div className={`absolute bottom-3 left-3 px-3 py-1 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-sm ${
                    pet.status === 'new' ? 'bg-secondary/90' : 'bg-primary/90'
                  }`}>
                    {pet.status === 'new' && <span className="material-symbols-outlined text-white text-[14px]">bolt</span>}
                    <span className="text-[10px] font-bold text-white uppercase">
                      {pet.status === 'new' ? '新发布' : '紧急'}
                    </span>
                  </div>
                )}
              </div>
              <div className="pt-3 px-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-bold leading-tight">{pet.name}</h4>
                  <span className={`material-symbols-outlined text-lg ${pet.gender === 'female' ? 'text-pink-400' : 'text-blue-400'}`}>
                    {pet.gender === 'female' ? 'female' : 'male'}
                  </span>
                </div>
                <p className="text-slate-500 text-xs font-bold mt-1">{pet.breed} • {pet.age}</p>
                <div className="flex items-center gap-1 mt-1 text-slate-400 text-[11px]">
                  <span className="material-symbols-outlined text-[12px]">near_me</span>
                  <span>距离 {pet.distance}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
