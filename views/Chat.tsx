
import React, { useState, useEffect, useRef } from 'react';
import { ChatMessage } from '../types';
import { getGeminiResponse } from '../services/gemini';

interface ChatProps {
  onBack: () => void;
  petName?: string;
}

const Chat: React.FC<ChatProps> = ({ onBack, petName }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial message
    const initialText = petName 
      ? `您好！我是您的领养助手。关于“${petName}”，您有什么想了解的吗？比如性格、健康状况或领养流程。`
      : "您好！我是您的领养助手。有什么我可以帮您的吗？";
    
    setMessages([{ role: 'model', parts: [{ text: initialText }] }]);
  }, [petName]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue('');
    const newMessages: ChatMessage[] = [...messages, { role: 'user', parts: [{ text: userMessage }] }];
    setMessages(newMessages);
    setIsLoading(true);

    const aiResponse = await getGeminiResponse(messages, userMessage);
    setMessages([...newMessages, { role: 'model', parts: [{ text: aiResponse }] }]);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <nav className="flex items-center bg-white p-4 justify-between sticky top-0 z-10 border-b border-gray-100">
        <button onClick={onBack} className="text-[#181113] flex size-10 shrink-0 items-center justify-center hover:bg-gray-100 rounded-full">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <div className="flex flex-col items-center">
          <h2 className="text-[#181113] text-lg font-bold">领养助手</h2>
          <span className="text-[10px] text-secondary flex items-center gap-1">
            <div className="size-1.5 bg-secondary rounded-full animate-pulse"></div>
            在线协助
          </span>
        </div>
        <div className="w-10"></div>
      </nav>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        {messages.map((m, idx) => (
          <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
              m.role === 'user' ? 'bg-primary text-white rounded-tr-none' : 'bg-white text-gray-800 rounded-tl-none'
            }`}>
              {m.parts[0].text}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
              <div className="size-1.5 bg-gray-300 rounded-full animate-bounce"></div>
              <div className="size-1.5 bg-gray-300 rounded-full animate-bounce delay-75"></div>
              <div className="size-1.5 bg-gray-300 rounded-full animate-bounce delay-150"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex gap-2 items-center bg-gray-100 rounded-full px-4 py-2">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="输入消息..."
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm py-2"
          />
          <button onClick={handleSend} disabled={!inputValue.trim()} className="text-primary disabled:opacity-50">
            <span className="material-symbols-outlined text-2xl">send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
