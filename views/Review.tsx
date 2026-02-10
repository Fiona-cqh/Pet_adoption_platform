
import React, { useState } from 'react';
import { AdoptionFormData, Pet } from '../types';

interface ReviewProps {
  formData: AdoptionFormData;
  pet: Pet;
  onBack: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
}

const Review: React.FC<ReviewProps> = ({ formData, pet, onBack, onSubmit, isSubmitting }) => {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="flex flex-col h-full bg-background-light">
      <nav className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10 border-b border-gray-100">
        <button onClick={onBack} className="text-[#181113] flex size-12 shrink-0 items-center justify-center hover:bg-gray-100 rounded-full transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#181113] text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">核对并提交 (3/3)</h2>
      </nav>

      <main className="flex-1 flex flex-col pb-32 overflow-y-auto">
        <div className="flex flex-col gap-3 p-4">
          <div className="flex gap-6 justify-between items-end">
            <p className="text-[#181113] text-sm font-medium leading-normal">最后一步</p>
            <p className="text-primary text-sm font-bold leading-normal">已完成 90%</p>
          </div>
          <div className="rounded-full bg-gray-200 h-2 overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: '100%' }}></div>
          </div>
        </div>

        <div className="px-4 pt-4">
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex items-center gap-4 mb-6">
            <div className="size-20 rounded-2xl overflow-hidden shadow-sm">
              <img src={pet.image} className="w-full h-full object-cover" alt={pet.name} />
            </div>
            <div>
              <p className="text-xs text-primary font-bold uppercase tracking-wider">正在申请领养</p>
              <h3 className="text-xl font-bold text-gray-900">{pet.name}</h3>
              <p className="text-sm text-gray-500">{pet.breed} • {pet.age}</p>
            </div>
          </div>

          <div className="space-y-6">
            <section>
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">居住与经验</h4>
              <div className="bg-white rounded-3xl p-5 space-y-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">住房类型</span>
                  <span className="font-bold text-gray-900">{formData.housing}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">养宠经验</span>
                  <span className="font-bold text-gray-900">{formData.experience}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">空闲时间</span>
                  <span className="font-bold text-gray-900">{formData.time} 小时/天</span>
                </div>
                <div className="pt-2 border-t border-gray-50">
                  <span className="text-gray-400 text-xs font-bold uppercase block mb-2">领养理由</span>
                  <p className="text-gray-700 text-sm leading-relaxed bg-gray-50 p-4 rounded-2xl italic">
                    "{formData.reason || '未填写'}"
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">联系人信息</h4>
              <div className="bg-white rounded-3xl p-5 space-y-4 shadow-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">真实姓名</span>
                  <span className="font-bold text-gray-900">{formData.fullName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">联系电话</span>
                  <span className="font-bold text-gray-900">{formData.phone}</span>
                </div>
                {formData.email && (
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">电子邮箱</span>
                    <span className="font-bold text-gray-900">{formData.email}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-gray-50">
                  <span className="text-gray-400 text-xs font-bold uppercase block mb-2">居住地址</span>
                  <div className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-gray-400 text-sm mt-0.5">location_on</span>
                    <p className="text-gray-700 text-sm leading-snug">
                      {formData.address || '未提供'}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="px-2 py-4">
              <label className="flex items-start gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 size-5 rounded border-gray-300 text-primary focus:ring-primary transition-all cursor-pointer" 
                />
                <span className="text-sm text-gray-500 leading-tight">
                  我已确认以上信息准确无误，并同意
                  <span className="text-primary font-bold">《领养协议及用户承诺书》</span>
                  中的所有条款，承诺将为毛孩子提供温暖持久的家。
                </span>
              </label>
            </section>
          </div>
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl p-4 pb-8 border-t border-gray-100 flex gap-4 max-w-[480px] mx-auto z-50">
          <button 
            onClick={onBack} 
            disabled={isSubmitting}
            className="flex-1 h-16 bg-gray-100 text-gray-800 font-bold rounded-2xl transition-all active:scale-95 disabled:opacity-50"
          >
            返回修改
          </button>
          <button 
            onClick={onSubmit} 
            disabled={!agreed || isSubmitting}
            className={`flex-[2] h-16 text-white font-bold rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 ${
              agreed 
                ? 'bg-primary shadow-primary/25 active:scale-95' 
                : 'bg-gray-300 shadow-none cursor-not-allowed'
            }`}
          >
            {isSubmitting ? (
              <>
                <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                提交中...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined">send</span>
                提交领养申请
              </>
            )}
          </button>
        </div>
      </main>
    </div>
  );
};

export default Review;
