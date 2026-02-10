
import React, { useState } from 'react';
import { AdoptionFormData } from '../types';

interface ApplicationProps {
  formData: AdoptionFormData;
  onBack: () => void;
  onNext: (data: Partial<AdoptionFormData>) => void;
}

const Application: React.FC<ApplicationProps> = ({ formData, onBack, onNext }) => {
  const [housing, setHousing] = useState(formData.housing || '公寓');
  const [experience, setExperience] = useState(formData.experience || '有经验');
  const [time, setTime] = useState(formData.time || 6);
  const [reason, setReason] = useState(formData.reason || '');

  const handleNext = () => {
    onNext({ housing, experience, time, reason });
  };

  return (
    <div className="flex flex-col h-full bg-background-light">
      <nav className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10 border-b border-gray-100">
        <button onClick={onBack} className="text-[#181113] flex size-12 shrink-0 items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#181113] text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">领养申请 (1/3)</h2>
      </nav>

      <main className="flex-1 flex flex-col pb-24 overflow-y-auto">
        <div className="flex flex-col gap-3 p-4">
          <div className="flex gap-6 justify-between items-end">
            <p className="text-[#181113] text-sm font-medium leading-normal">申请进度</p>
            <p className="text-primary text-sm font-bold leading-normal">第 1 / 3 步</p>
          </div>
          <div className="rounded-full bg-gray-200 h-2 overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: '33%' }}></div>
          </div>
        </div>

        <div className="px-4 pt-5 pb-2">
          <h3 className="text-[#181113] tracking-tight text-2xl font-bold leading-tight">居住环境调查</h3>
          <p className="text-gray-500 text-sm mt-1">这有助于我们为您匹配最合适的小伙伴。</p>
        </div>

        <div className="flex flex-col space-y-2">
          <div className="flex flex-col">
            <h3 className="text-[#181113] text-lg font-bold leading-tight tracking-tight px-4 pb-2 pt-4">住房类型</h3>
            <div className="flex px-4 py-3">
              <div className="flex h-12 flex-1 items-center justify-center rounded-full bg-gray-100 p-1">
                {['公寓', '住宅'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setHousing(type)}
                    className={`flex h-full grow items-center justify-center overflow-hidden rounded-full px-2 text-sm font-bold transition-all ${
                      housing === type
                        ? 'bg-white shadow-sm text-primary'
                        : 'text-gray-500'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <h3 className="text-[#181113] text-lg font-bold leading-tight tracking-tight px-4 pb-2 pt-4">养宠经验</h3>
            <div className="flex px-4 py-3">
              <div className="flex h-12 flex-1 items-center justify-center rounded-full bg-gray-100 p-1">
                {['新手', '有经验'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setExperience(type)}
                    className={`flex h-full grow items-center justify-center overflow-hidden rounded-full px-2 text-sm font-bold transition-all ${
                      experience === type
                        ? 'bg-white shadow-sm text-primary'
                        : 'text-gray-500'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="px-4 py-4">
            <div className="flex justify-between items-center pb-3">
              <h3 className="text-[#181113] text-lg font-bold leading-tight tracking-tight">每日空闲时间</h3>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">{time}-{time+2} 小时</span>
            </div>
            <div className="relative w-full h-10 flex items-center">
              <input
                type="range"
                min="0"
                max="12"
                step="2"
                value={time}
                onChange={(e) => setTime(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-full appearance-none cursor-pointer accent-primary"
              />
            </div>
            <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
              <span>0小时</span>
              <span>12+小时</span>
            </div>
          </div>

          <div className="px-4 py-4">
            <h3 className="text-[#181113] text-lg font-bold leading-tight tracking-tight pb-3">领养初衷</h3>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full h-32 p-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary text-gray-800 placeholder:text-gray-400 resize-none text-base"
              placeholder="请告诉我们您的领养动力..."
            ></textarea>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white p-4 border-t border-gray-100 flex gap-4 max-w-[480px] mx-auto z-50">
          <button onClick={onBack} className="flex-1 h-14 bg-gray-100 text-gray-800 font-bold rounded-full transition-transform active:scale-95">
            上一步
          </button>
          <button onClick={handleNext} className="flex-[2] h-14 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/25 transition-transform active:scale-95">
            继续
          </button>
        </div>
      </main>
    </div>
  );
};

export default Application;
