
import React from 'react';
import { CONVERSATIONS } from '../constants';
import { ViewType } from '../types';

interface MessagesProps {
  onChatOpen: (id: string) => void;
}

const Messages: React.FC<MessagesProps> = ({ onChatOpen }) => {
  return (
    <div className="flex flex-col h-full bg-white pb-32">
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md px-4 pt-6 pb-2 border-b border-gray-50">
        <div className="flex items-center justify-between mb-4">
          <div className="text-[#181113] flex size-10 items-center justify-center rounded-full hover:bg-gray-100 cursor-pointer">
            <span className="material-symbols-outlined">arrow_back_ios_new</span>
          </div>
          <h1 className="text-[#181113] text-lg font-bold flex-1 text-center">消息中心</h1>
          <div className="flex size-10 items-center justify-end">
            <button className="flex items-center justify-center rounded-full h-10 w-10 text-[#181113]">
              <span className="material-symbols-outlined">more_horiz</span>
            </button>
          </div>
        </div>

        <div className="pb-2">
          <label className="flex flex-col min-w-40 h-10 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-full h-full bg-gray-100">
              <div className="text-gray-400 flex items-center justify-center pl-4">
                <span className="material-symbols-outlined text-xl">search</span>
              </div>
              <input className="form-input flex w-full min-w-0 flex-1 border-none bg-transparent focus:outline-0 focus:ring-0 text-[#181113] placeholder:text-gray-400 px-4 pl-2 text-sm font-normal" placeholder="搜索宠物或救助站" />
            </div>
          </label>
        </div>

        <div className="flex py-2">
          <div className="flex h-9 flex-1 items-center justify-center rounded-lg bg-gray-100 p-1">
            {['全部聊天', '未读', '已存档'].map((tab, i) => (
              <label key={tab} className={`flex cursor-pointer h-full grow items-center justify-center overflow-hidden rounded-md px-2 text-xs font-bold transition-all ${i === 0 ? 'bg-white shadow-sm text-primary' : 'text-gray-500'}`}>
                <span className="truncate">{tab}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1">
        {CONVERSATIONS.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onChatOpen(chat.id)}
            className="flex gap-4 bg-white px-4 py-4 justify-between border-b border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="flex items-start gap-3 flex-1">
              <div className="relative">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full h-[56px] w-[56px] border border-gray-100" style={{ backgroundImage: `url("${chat.avatar}")` }}></div>
                {chat.unread && (
                  <div className="absolute -bottom-0.5 -right-0.5 bg-white p-0.5 rounded-full">
                    <div className="bg-primary size-2.5 rounded-full"></div>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col justify-center gap-0.5">
                <div className="flex items-center gap-2">
                  <p className="text-[#181113] text-[15px] font-bold">{chat.senderName}</p>
                  {chat.status && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                      chat.status === 'consulting' ? 'bg-orange-50 text-orange-500' :
                      chat.status === 'success' ? 'bg-secondary/10 text-secondary' :
                      'bg-gray-100 text-gray-500'
                    }`}>
                      {chat.status === 'consulting' ? '咨询中' :
                       chat.status === 'success' ? '成功' : '已领养'}
                    </span>
                  )}
                </div>
                <p className="text-gray-500 text-sm font-medium truncate">{chat.lastMessage}</p>
                <p className="text-gray-400 text-xs font-normal">{chat.active}</p>
              </div>
            </div>
            <div className="shrink-0 flex flex-col items-end justify-between py-1">
              <p className={`text-[11px] ${chat.unread ? 'text-primary font-bold' : 'text-gray-400'}`}>{chat.time}</p>
              {chat.unread && <div className="w-2.5 h-2.5 bg-accent-orange rounded-full"></div>}
            </div>
          </div>
        ))}

        <div className="flex flex-col items-center justify-center p-12 text-center">
          <div className="bg-gray-50 p-6 rounded-full mb-4">
            <span className="material-symbols-outlined text-4xl text-gray-300">pets</span>
          </div>
          <p className="text-sm font-medium text-gray-500">还在寻找更多毛孩子吗？</p>
          <button className="mt-4 text-primary font-bold text-sm bg-orange-50 px-6 py-2 rounded-full">浏览宠物</button>
        </div>
      </div>

      <div className="fixed bottom-24 right-4 z-20">
        <button className="bg-primary text-white size-14 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-transform">
          <span className="material-symbols-outlined text-3xl">chat_add_on</span>
        </button>
      </div>
    </div>
  );
};

export default Messages;
