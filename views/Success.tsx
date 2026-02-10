
import React from 'react';
import { Pet } from '../types';

interface SuccessProps {
  pet: Pet;
  onDone: () => void;
}

const Success: React.FC<SuccessProps> = ({ pet, onDone }) => {
  return (
    <div className="flex flex-col h-full bg-white items-center justify-center p-8 text-center overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 size-20 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 size-32 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="relative mb-10">
        <div className="size-36 bg-green-50 rounded-full flex items-center justify-center animate-pulse">
          <div className="size-28 bg-secondary/20 rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-7xl text-secondary filled-icon">check_circle</span>
          </div>
        </div>
        <div className="absolute -top-2 -right-2 size-14 bg-primary rounded-full flex items-center justify-center border-4 border-white shadow-lg animate-bounce">
          <span className="material-symbols-outlined text-white text-2xl">pets</span>
        </div>
        
        {/* Floating confetti shapes */}
        <div className="absolute -top-4 left-0 size-3 bg-secondary rounded-full animate-ping"></div>
        <div className="absolute top-1/2 -right-6 size-4 bg-primary rotate-45 animate-pulse"></div>
      </div>

      <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">恭喜您!</h2>
      <h3 className="text-xl font-bold text-secondary mb-6">申请提交成功</h3>
      
      <div className="bg-gray-50 rounded-3xl p-6 mb-10 w-full max-w-sm border border-gray-100">
        <p className="text-gray-500 text-[15px] leading-relaxed">
          您的申请已经成功送达 <span className="text-gray-900 font-bold">{pet.location}</span> 的救助伙伴。
        </p>
        <div className="h-px bg-gray-200 my-4"></div>
        <div className="flex items-center justify-center gap-2 text-primary font-bold">
          <span className="material-symbols-outlined text-sm">schedule</span>
          预计 1-3 个工作日内给予答复
        </div>
      </div>

      <div className="w-full space-y-4 max-w-xs relative z-10">
        <button 
          onClick={onDone}
          className="w-full h-16 bg-primary text-white font-bold rounded-2xl shadow-2xl shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center gap-3"
        >
          <span className="material-symbols-outlined">home</span>
          返回首页
        </button>
        <button 
          onClick={onDone}
          className="w-full h-16 bg-white border-2 border-gray-100 text-gray-700 font-bold rounded-2xl active:scale-[0.98] active:bg-gray-50 transition-all flex items-center justify-center gap-3"
        >
          <span className="material-symbols-outlined">description</span>
          查看申请状态
        </button>
      </div>

      <p className="mt-12 text-gray-400 text-xs font-medium flex items-center gap-2">
        <span className="material-symbols-outlined text-sm text-secondary">verified</span>
        救助站将严格保护您的个人信息安全
      </p>
    </div>
  );
};

export default Success;
