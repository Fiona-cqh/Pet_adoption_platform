
import React from 'react';
import { Pet } from '../types';

interface PetDetailProps {
  pet: Pet;
  isFavorited: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
  onApply: () => void;
  onChat: () => void;
}

const PetDetail: React.FC<PetDetailProps> = ({ pet, isFavorited, onToggleFavorite, onBack, onApply, onChat }) => {
  return (
    <div className="relative min-h-screen bg-white pb-44 overflow-y-auto">
      <div className="relative w-full h-[400px]">
        <div
          className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 80%, rgba(0,0,0,0.5) 100%), url("${pet.image}")`
          }}
        ></div>
        <div className="absolute top-6 left-4 right-4 flex justify-between items-center z-10">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white border border-white/20">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </button>
          <button 
            onClick={onToggleFavorite}
            className={`size-10 flex items-center justify-center rounded-full backdrop-blur-md border border-white/20 transition-all active:scale-90 ${
              isFavorited ? 'bg-white text-red-500' : 'bg-black/20 text-white'
            }`}
          >
            <span className={`material-symbols-outlined ${isFavorited ? 'filled-icon' : ''}`}>favorite</span>
          </button>
        </div>
        <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-2">
          <div className="w-4 h-1.5 rounded-full bg-white"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
        </div>
      </div>

      <div className="px-5 -mt-8 relative bg-white rounded-t-[32px] pt-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">{pet.name}</h1>
            <p className="text-gray-500 text-base font-medium mt-1">{pet.breed} • {pet.age} • {pet.gender === 'male' ? '公' : '母'}</p>
          </div>
          <div className="bg-orange-50 text-primary px-4 py-2 rounded-2xl text-sm font-bold border border-orange-100">
            {pet.weight}
          </div>
        </div>

        <div className="flex gap-2 py-6 flex-wrap">
          {pet.tags.map(tag => (
            <div key={tag} className="flex h-9 items-center justify-center gap-x-2 rounded-full bg-green-50 border border-green-100 px-4">
              <span className="material-symbols-outlined text-secondary text-sm">sentiment_very_satisfied</span>
              <p className="text-gray-700 text-sm font-medium">{tag}</p>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">健康与状态</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <span className="material-symbols-outlined text-blue-500">vaccines</span>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">已接种疫苗</span>
                <span className="text-sm font-bold text-gray-800">健康齐全</span>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
              <span className="material-symbols-outlined text-purple-500">medical_services</span>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">已绝育</span>
                <span className="text-sm font-bold text-gray-800">是</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-3">关于{pet.name}</h2>
          <div className="space-y-4">
            <p className="text-gray-600 leading-relaxed text-[15px]">{pet.description}</p>
            <p className="text-gray-600 leading-relaxed text-[15px]">
              他非常乖巧懂事，已经掌握了坐下、等待和握手等基本指令。与其他狗狗相处得非常融洽，对小朋友也极其温柔。
            </p>
          </div>
        </div>

        <div className="mb-8 p-4 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 bg-orange-100 rounded-full flex items-center justify-center">
              <span className="material-symbols-outlined text-primary">location_on</span>
            </div>
            <div>
              <p className="text-sm font-bold">{pet.location}</p>
              <p className="text-xs text-gray-400">距离您 {pet.distance}</p>
            </div>
          </div>
          <div className="w-20 h-12 bg-gray-200 rounded-lg overflow-hidden relative">
            <img src="https://picsum.photos/id/200/200/120" className="absolute inset-0 object-cover" alt="Map" />
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-50">
        <div className="px-5 pb-6 pt-4 bg-white/80 backdrop-blur-xl border-t border-gray-100 flex items-center gap-4">
          <button onClick={onChat} className="size-14 shrink-0 flex items-center justify-center rounded-2xl bg-gray-100 text-gray-900 active:bg-gray-200 transition-colors">
            <span className="material-symbols-outlined">chat_bubble</span>
          </button>
          <button onClick={onApply} className="flex-1 h-14 bg-primary text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 active:scale-[0.98] transition-all">
            申请领养
          </button>
        </div>
      </div>
    </div>
  );
};

export default PetDetail;
