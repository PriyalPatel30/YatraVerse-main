// File: src/components/SmartAssistant.jsx

import React, { useState, useRef, useEffect } from 'react';

const SmartAssistant = () => {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: '🙏 Namaste! Welcome to Yatre 2025! Ask anything about darshan, rituals, or accommodation.',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // ✅ Hardcoded Groq API Key (replace with yours)
  const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessages = [
      ...messages,
      { type: 'user', text: input.trim() },
      { type: 'bot', text: 'Typing...', isTyping: true },
    ];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama3-8b-8192",
          messages: [
            {
              role: 'system',
              content: `You are a helpful pilgrimage assistant for Yatre 2025. Answer clearly in English or Hindi. Include details like rituals, timings, and location.`,
            },
            {
              role: 'user',
              content: input,
            },
          ],
        }),
      });

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content || 'Sorry, no response.';
      setMessages((prev) => [
        ...prev.filter((msg) => !msg.isTyping),
        { type: 'bot', text: reply },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev.filter((msg) => !msg.isTyping),
        {
          type: 'bot',
          text: '❌ Error: Please check your network or Groq API key.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded-xl shadow-md">
      <div className="h-80 overflow-y-auto border p-2 rounded bg-gray-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-2 text-sm ${
              msg.type === 'user' ? 'text-right' : 'text-left'
            }`}
          >
            <span
              className={`inline-block px-3 py-2 rounded-lg max-w-xs break-words ${
                msg.type === 'user'
                  ? 'bg-orange-100 text-black'
                  : 'bg-gray-200 text-black'
              }`}
            >
              {msg.text}
            </span>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="mt-4 flex">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          placeholder="Ask about rituals, temple timings, etc."
          className="flex-grow p-2 border border-gray-300 rounded resize-none h-12 text-black"
        ></textarea>
        <button
          onClick={sendMessage}
          disabled={isLoading || !input.trim()}
          className="ml-2 px-4 bg-orange-500 text-white rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default SmartAssistant;


// import React, { useState, useEffect, useRef } from 'react';
// import { Send, Bot, User, Settings, Loader2, Sparkles, Copy, Check, MapPin, Calendar, Info, Heart } from 'lucide-react';
// import { Button } from "../components/Button";
// import { Input } from "../components/Input";
// import { Card, CardContent } from "../components/Card";
// import { useToast } from "../hooks/useToast";

// const SmartAssistant = () => {
//   const [messages, setMessages] = useState([
//     {
//       id: '1',
//       type: 'bot',
//       text: "🙏 नमस्ते! Welcome to Yatre 2025! I'm your dedicated pilgrimage assistant. I can help you with:\n\n🏛️ Temple timings and darshan details\n📅 Kumbh Mela schedule and important dates\n🛏️ Accommodation and facilities\n🚌 Transportation and routes\n🍽️ Prasadam and food arrangements\n💧 Sacred bath timings at ghats\n📿 Ritual guidance and significance\n🚑 Emergency contacts and services\n\nHow can I assist you in your spiritual journey?",
//       timestamp: new Date(),
//     },
//   ]);
//   const [input, setInput] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [apiKey, setApiKey] = useState('');
//   const [showSettings, setShowSettings] = useState(false);
//   const [copiedMessageId, setCopiedMessageId] = useState(null);
//   const messagesEndRef = useRef(null);
//   const { toast } = useToast();

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);

//   const handleCopy = async (text, id) => {
//     try {
//       await navigator.clipboard.writeText(text);
//       setCopiedMessageId(id);
//       toast({ description: "Copied to clipboard" });
//       setTimeout(() => setCopiedMessageId(null), 1500);
//     } catch (err) {
//       toast({ variant: "destructive", description: "Failed to copy message" });
//     }
//   };

//   const handleSend = async () => {
//     if (!input.trim()) return;
//     if (!apiKey) {
//       toast({ variant: "destructive", description: "Please enter your Groq API key in settings" });
//       setShowSettings(true);
//       return;
//     }

//     const userMessage = {
//       id: Date.now().toString(),
//       type: 'user',
//       text: input,
//       timestamp: new Date(),
//     };

//     const loadingMessage = {
//       id: 'typing',
//       type: 'bot',
//       text: '',
//       timestamp: new Date(),
//       isTyping: true,
//     };

//     setMessages(prev => [...prev, userMessage, loadingMessage]);
//     setInput('');
//     setIsLoading(true);

//     try {
//       const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${apiKey}`,
//         },
//         body: JSON.stringify({
//           model: 'llama-3-8b-8192',
//           messages: [
//             {
//               role: 'system',
//               content: `You're an AI assistant for Yatre 2025. Help users with information about temples, rituals, travel, food, and stay. Always be respectful and spiritual. Respond with warmth and a mix of Hindi and English.`,
//             },
//             {
//               role: 'user',
//               content: input,
//             },
//           ],
//         }),
//       });

//       if (!response.ok) {
//         throw new Error("Groq API Error");
//       }

//       const data = await response.json();
//       const botReply = data.choices?.[0]?.message?.content || "🙏 Sorry, I couldn't understand that.";

//       const botMessage = {
//         id: Date.now().toString(),
//         type: 'bot',
//         text: botReply,
//         timestamp: new Date(),
//       };

//       setMessages(prev => prev.filter(m => m.id !== 'typing').concat(botMessage));
//     } catch (err) {
//       setMessages(prev => prev.filter(m => m.id !== 'typing').concat({
//         id: Date.now().toString(),
//         type: 'bot',
//         text: "❌ Error: Please check your API key or internet connection.",
//         timestamp: new Date(),
//       }));
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   return (
//     <div className="max-w-4xl mx-auto mt-6">
//       <Card className="shadow-lg bg-white">
//         <CardContent className="p-0">

//           {/* Header */}
//           <div className="flex items-center justify-between p-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-t-lg">
//             <div className="flex items-center gap-3">
//               <Bot size={28} />
//               <div>
//                 <h2 className="text-xl font-semibold">Yatre Assistant</h2>
//                 <p className="text-xs flex items-center gap-1">
//                   <MapPin size={12} /> Ujjain, India
//                 </p>
//               </div>
//             </div>
//             <Button variant="ghost" onClick={() => setShowSettings(!showSettings)} className="text-white">
//               <Settings size={18} />
//             </Button>
//           </div>

//           {/* Info Strip */}
//           <div className="bg-orange-50 border-b px-4 py-2 text-sm text-orange-700 flex gap-4 justify-center">
//             <div className="flex items-center gap-1"><Calendar size={14} /> Jan 13 - Feb 26</div>
//             <div className="flex items-center gap-1"><Heart size={14} /> Mahakaleshwar</div>
//             <div className="flex items-center gap-1"><Info size={14} /> Bhasma Aarti: 4 AM</div>
//           </div>

//           {/* API Key Settings */}
//           {showSettings && (
//             <div className="p-4 border-b bg-orange-50">
//               <Input
//                 type="password"
//                 placeholder="Enter Groq API Key"
//                 value={apiKey}
//                 onChange={(e) => setApiKey(e.target.value)}
//               />
//               <p className="text-xs mt-2 text-gray-500">
//                 Your key is stored locally. Get it from <a href="https://console.groq.com" target="_blank" className="underline">Groq Console</a>.
//               </p>
//             </div>
//           )}

//           {/* Chat Body */}
//           <div className="h-96 overflow-y-auto px-4 py-6 space-y-4 bg-orange-50/50">
//             {messages.map((msg) => (
//               <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
//                 <div className={`max-w-sm px-4 py-2 rounded-2xl text-sm whitespace-pre-wrap shadow-md ${msg.type === 'user' ? 'bg-orange-600 text-white rounded-br-none' : 'bg-white border border-orange-200 text-gray-800 rounded-bl-none'}`}>
//                   {msg.isTyping ? (
//                     <span className="flex items-center gap-2"><Loader2 size={16} className="animate-spin" /> Thinking...</span>
//                   ) : (
//                     msg.text
//                   )}
//                   {!msg.isTyping && msg.type === 'bot' && (
//                     <button onClick={() => handleCopy(msg.text, msg.id)} className="text-xs text-gray-400 mt-1 hover:text-gray-600 flex gap-1 items-center">
//                       {copiedMessageId === msg.id ? <><Check size={12} /> Copied</> : <><Copy size={12} /> Copy</>}
//                     </button>
//                   )}
//                 </div>
//               </div>
//             ))}
//             <div ref={messagesEndRef} />
//           </div>

//           {/* Chat Input */}
//           <div className="p-4 border-t bg-white">
//             <div className="flex gap-2">
//               <Input
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyDown={handleKeyPress}
//                 placeholder="Ask about temples, routes, food..."
//                 className="flex-1"
//                 disabled={isLoading}
//               />
//               <Button onClick={handleSend} disabled={!input.trim() || isLoading} className="bg-gradient-to-r from-orange-600 to-red-600 text-white">
//                 {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
//               </Button>
//             </div>
//             <div className="text-center mt-2 text-xs text-gray-500 flex items-center justify-center gap-2">
//               <Sparkles size={12} />
//               Powered by Groq • Press Enter to send
//             </div>
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default SmartAssistant;

