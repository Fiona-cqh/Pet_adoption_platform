
import React, { useState } from 'react';
import { AdoptionFormData } from '../types';

interface PersonalInfoProps {
  formData: AdoptionFormData;
  onBack: () => void;
  onNext: (data: Partial<AdoptionFormData>) => void;
  isSubmitting?: boolean;
}

const PersonalInfo: React.FC<PersonalInfoProps> = ({ formData, onBack, onNext, isSubmitting }) => {
  const [fullName, setFullName] = useState(formData.fullName || '');
  const [phone, setPhone] = useState(formData.phone || '');
  const [email, setEmail] = useState(formData.email || '');
  const [address, setAddress] = useState(formData.address || '');
  const [showError, setShowError] = useState(false);

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!fullName.trim() || !phone.trim()) {
      setShowError(true);
      return;
    }
    
    setShowError(false);
    onNext({ fullName, phone, email, address });
  };

  return (
    <div className="flex flex-col h-full bg-background-light">
      <nav className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10 border-b border-gray-100">
        <button 
          onClick={onBack} 
          disabled={isSubmitting} 
          className="text-[#181113] flex size-12 shrink-0 items-center justify-center hover:bg-gray-100 rounded-full transition-colors disabled:opacity-30"
        >
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-[#181113] text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">领养申请 (2/3)</h2>
      </nav>

      <main className="flex-1 flex flex-col pb-32 overflow-y-auto no-scrollbar">
        <div className="flex flex-col gap-3 p-4">
          <div className="flex gap-6 justify-between items-end">
            <p className="text-[#181113] text-sm font-medium leading-normal">申请进度</p>
            <p className="text-primary text-sm font-bold leading-normal">第 2 / 3 步</p>
          </div>
          <div className="rounded-full bg-gray-200 h-2 overflow-hidden">
            <div className="h-full rounded-full bg-primary transition-all duration-300" style={{ width: '66%' }}></div>
          </div>
        </div>

        <div className="px-4 pt-5 pb-6">
          <h3 className="text-[#181113] tracking-tight text-2xl font-bold leading-tight">联系方式</h3>
          <p className="text-gray-500 text-sm mt-1">请提供真实的联系方式，以便救助站能联系到您。</p>
        </div>

        <div className="px-4 space-y-5">
          {showError && (
            <div className="bg-red-50 text-red-500 p-4 rounded-2xl text-sm font-bold border border-red-100 flex items-center gap-2 animate-bounce">
              <span className="material-symbols-outlined text-base">error</span>
              请填写姓名和联系电话
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">真实姓名</label>
            <input 
              type="text"
              disabled={isSubmitting}
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if(showError) setShowError(false);
              }}
              className="w-full h-14 px-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary text-gray-800 placeholder:text-gray-400 disabled:bg-gray-50 disabled:text-gray-400 transition-all"
              placeholder="请输入您的姓名"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">联系电话</label>
            <input 
              type="tel"
              disabled={isSubmitting}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if(showError) setShowError(false);
              }}
              className="w-full h-14 px-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary text-gray-800 placeholder:text-gray-400 disabled:bg-gray-50 disabled:text-gray-400 transition-all"
              placeholder="请输入手机号"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">电子邮箱 (选填)</label>
            <input 
              type="email"
              disabled={isSubmitting}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-14 px-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary text-gray-800 placeholder:text-gray-400 disabled:bg-gray-50 disabled:text-gray-400 transition-all"
              placeholder="请输入邮箱地址"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">居住地址</label>
            <textarea 
              disabled={isSubmitting}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full h-24 p-4 bg-white border-none rounded-2xl shadow-sm focus:ring-2 focus:ring-primary text-gray-800 placeholder:text-gray-400 resize-none disabled:bg-gray-50 disabled:text-gray-400 transition-all"
              placeholder="请输入详细的居住地址"
            />
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl p-4 pb-8 border-t border-gray-100 flex gap-4 max-w-[480px] mx-auto z-[60]">
        <button 
          onClick={onBack} 
          disabled={isSubmitting}
          className="flex-1 h-14 bg-gray-100 text-gray-800 font-bold rounded-full transition-all active:scale-95 disabled:opacity-30"
        >
          上一步
        </button>
        <button 
          onClick={handleNext} 
          disabled={isSubmitting}
          className="flex-[2] h-14 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:scale-100"
        >
          {isSubmitting ? (
            <>
              <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              提交中...
            </>
          ) : (
            '提交申请'
          )}
        </button>
      </div>
    </div>
  );
};

export default PersonalInfo;
