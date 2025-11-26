import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User, Bot } from 'lucide-react';

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAppointment: () => void;
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
}

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose, onOpenAppointment }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Bonjour! Je suis l\'assistant virtuel du Dr. Maxo. Comment puis-je vous aider aujourd\'hui?', isUser: false }
  ]);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), text: inputText, isUser: true };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Simulate Bot Response
    setTimeout(() => {
        let responseText = "Je comprends. Pour ce type de problème, je vous recommande vivement de prendre rendez-vous avec Dr. Maxo pour un diagnostic précis.";
        const lowerInput = userMsg.text.toLowerCase();

        if (lowerInput.includes('tête') || lowerInput.includes('migraine')) {
            responseText = "Les maux de tête peuvent avoir plusieurs causes. Hydratez-vous bien. Si la douleur persiste, une consultation est nécessaire.";
        } else if (lowerInput.includes('ventre') || lowerInput.includes('estomac')) {
            responseText = "Pour les douleurs d'estomac, le Thé Médicinal Digestif (disponible dans notre boutique) peut aider, mais un examen est recommandé.";
        } else if (lowerInput.includes('prix') || lowerInput.includes('combien')) {
            responseText = "La consultation coûte 2500 HTG. Vous pouvez payer sur place ou via MonCash.";
        } else if (lowerInput.includes('adresse') || lowerInput.includes('où')) {
            responseText = "Nous sommes situés à Port-au-Prince. L'adresse exacte vous sera envoyée après confirmation du rendez-vous.";
        }

        const botMsg: Message = { id: (Date.now() + 1).toString(), text: responseText, isUser: false };
        setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  if (!isOpen) {
      return (
          <button 
            onClick={onClose} // Actually opens it because logic is inverted in parent or handled nicely
            className="fixed bottom-6 right-6 bg-emerald-600 text-white p-4 rounded-full shadow-lg hover:bg-emerald-700 transition-all z-40 hover:scale-110 flex items-center gap-2"
          >
              <MessageCircle className="h-6 w-6" />
              <span className="font-medium hidden md:inline">Besoin d'aide ?</span>
          </button>
      );
  }

  return (
    <div className="fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom-10 fade-in duration-300" style={{ height: '500px' }}>
      
      {/* Header */}
      <div className="bg-emerald-600 p-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                  <Bot className="h-6 w-6" />
              </div>
              <div>
                  <h3 className="font-bold">Assistant Dr. Maxo</h3>
                  <p className="text-xs text-emerald-100 flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span> En ligne
                  </p>
              </div>
          </div>
          <button onClick={onClose} className="text-emerald-100 hover:text-white transition-colors">
              <X className="h-6 w-6" />
          </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
          {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${msg.isUser ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'}`}>
                      <p className="text-sm">{msg.text}</p>
                  </div>
              </div>
          ))}
          <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-50 px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
          <button onClick={onOpenAppointment} className="whitespace-nowrap px-3 py-1 bg-white border border-emerald-200 text-emerald-700 text-xs rounded-full hover:bg-emerald-50 transition-colors">
              📅 Prendre Rendez-vous
          </button>
          <button onClick={() => setInputText("Quels sont vos tarifs ?")} className="whitespace-nowrap px-3 py-1 bg-white border border-emerald-200 text-emerald-700 text-xs rounded-full hover:bg-emerald-50 transition-colors">
              💰 Tarifs
          </button>
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t border-gray-100">
          <div className="flex items-center gap-2">
              <input 
                type="text" 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Écrivez votre message..."
                className="flex-1 border-gray-300 rounded-full focus:ring-emerald-500 focus:border-emerald-500 text-sm px-4 py-2 border"
              />
              <button 
                onClick={handleSend}
                disabled={!inputText.trim()}
                className="bg-emerald-600 text-white p-2 rounded-full hover:bg-emerald-700 disabled:opacity-50 transition-colors"
              >
                  <Send className="h-4 w-4" />
              </button>
          </div>
      </div>
    </div>
  );
};

export default Chatbot;