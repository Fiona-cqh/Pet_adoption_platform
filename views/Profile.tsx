
import React from 'react';

interface ProfileProps {
  onViewFavorites?: () => void;
  favoritesCount?: number;
}

const Profile: React.FC<ProfileProps> = ({ onViewFavorites, favoritesCount = 0 }) => {
  return (
    <div className="flex flex-col h-full bg-white pb-32">
      <div className="flex items-center bg-white p-4 pb-2 justify-between sticky top-0 z-10">
        <div className="text-[#1A1C1A] flex size-12 shrink-0 items-center justify-start cursor-pointer">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios</span>
        </div>
        <h2 className="text-[#1A1C1A] text-lg font-bold leading-tight tracking-tight flex-1 text-center">个人中心</h2>
        <div className="flex w-12 items-center justify-end">
          <button className="flex cursor-pointer items-center justify-center h-12 bg-transparent text-[#1A1C1A]">
            <span className="material-symbols-outlined text-2xl">settings</span>
          </button>
        </div>
      </div>

      <div className="flex p-4 items-center flex-col">
        <div className="relative">
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32 border-4 border-secondary/20" style={{ backgroundImage: `url("https://picsum.photos/id/64/200/200")` }}></div>
          <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-2 border-4 border-white flex items-center justify-center shadow-lg">
            <span className="material-symbols-outlined text-sm filled-icon">edit</span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center mt-4">
          <p className="text-[#1A1C1A] text-[24px] font-bold leading-tight">莎拉 · 詹金斯</p>
          <div className="flex items-center gap-1 mt-1">
            <span className="material-symbols-outlined text-secondary text-sm filled-icon">verified</span>
            <p className="text-secondary text-base font-medium">2023年加入领养</p>
          </div>
          <p className="text-gray-400 text-sm">上海市，徐汇区</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 p-4">
        {[
          { label: '我的收藏', sub: `${favoritesCount}个保存的宠物`, icon: 'favorite', action: onViewFavorites },
          { label: '领养申请', sub: '追踪审批进度', icon: 'description', badge: '2 进行中' },
          { label: '我的发布', sub: '0个活跃列表', icon: 'pets' },
          { label: '账户设置', sub: '安全与隐私', icon: 'manage_accounts' }
        ].map((item) => (
          <div 
            key={item.label} 
            onClick={item.action}
            className="flex gap-3 rounded-xl border border-gray-100 bg-white p-4 flex-col hover:border-primary transition-colors cursor-pointer relative group"
          >
            {item.badge && <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full ring-2 ring-white">{item.badge}</div>}
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
              <span className="material-symbols-outlined filled-icon">{item.icon}</span>
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="text-[#1A1C1A] text-base font-bold leading-tight">{item.label}</h2>
              <p className="text-gray-500 text-xs">{item.sub}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="px-4">
        <h3 className="text-[#1A1C1A] text-lg font-bold leading-tight pb-2 pt-6">进行中的进度</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-4 bg-green-50 rounded-xl px-4 min-h-[80px] py-3 justify-between border border-transparent hover:border-secondary/30 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="bg-center bg-no-repeat bg-cover rounded-lg size-16" style={{ backgroundImage: `url("https://picsum.photos/id/1025/100/100")` }}></div>
              <div>
                <p className="text-[#1A1C1A] text-base font-bold">Buddy</p>
                <p className="text-secondary text-sm font-medium">审核中 • 等待收容所回访</p>
              </div>
            </div>
            <div className="size-3 rounded-full bg-secondary animate-pulse"></div>
          </div>
          <div className="flex items-center gap-4 bg-green-50 rounded-xl px-4 min-h-[80px] py-3 justify-between border border-transparent hover:border-secondary/30 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="bg-center bg-no-repeat bg-cover rounded-lg size-16" style={{ backgroundImage: `url("https://picsum.photos/id/1020/100/100")` }}></div>
              <div>
                <p className="text-[#1A1C1A] text-base font-bold">Luna</p>
                <p className="text-primary text-sm font-medium">家访中 • 已安排本周五</p>
              </div>
            </div>
            <div className="size-3 rounded-full bg-primary"></div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="rounded-xl bg-secondary/10 p-4 border border-secondary/20 flex items-center justify-between">
          <div>
            <h4 className="text-secondary font-bold text-sm">成为救助者</h4>
            <p className="text-gray-500 text-xs">帮助更多宠物找到温暖的家。</p>
          </div>
          <button className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-full">立即申请</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
