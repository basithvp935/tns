import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send, Bot, User, Download, RotateCcw } from "lucide-react";

const KNOWLEDGE_BASE = [
  {
    keywords: ["price", "cost", "how much", "pricing", "buy", "pay"],
    answer: "Our NFC business cards are custom-tailored to your business needs! Prices vary based on design complexity and bulk orders. Please use our Contact form at the bottom of the page or email us at basithvadakkan345@gmail.com for a customized quote."
  },
  {
    keywords: ["how it works", "how does it work", "how do i use", "scan", "tap", "works"],
    answer: "It's simple! You just tap your TNS NFC card against any modern smartphone. The phone will instantly receive a notification containing a link to your digital profile. No app is required!"
  },
  {
    keywords: ["custom", "design", "logo", "branding", "customize"],
    answer: "Absolutely! We specialize in custom solutions. You can have your company logo, specific colors, and personalized details elegantly printed on your TNS cards to perfectly match your brand."
  },
  {
    keywords: ["contact", "email", "phone", "reach", "support", "location"],
    answer: "You can reach our support team by emailing basithvadakkan345@gmail.com or calling us at 7902246520. We are located in Dubai, UAE!"
  },
  {
    keywords: ["exchange", "save", "download", "contact back", "connect"],
    answer: "When someone views your profile, they can easily hit 'Save Contact' to download your details directly into their phone's address book. They can also fill out a form to send their contact info right back to you!"
  },
  {
    keywords: ["update", "change", "edit", "new number", "dashboard"],
    answer: "Yes! TNS cards are dynamic. You can update your phone number, email, or social links anytime through our online dashboard. The card itself never needs to be reprinted."
  },
  {
    keywords: ["what is", "about", "who are you", "tns", "nfc"],
    answer: "TNS is your premium provider of Smart NFC Business Cards. We help professionals transition from paper cards to sleek, digital networking solutions."
  }
];

const SUGGESTED_QUESTIONS = [
  "How does the NFC card work?",
  "What are the pricing options?",
  "Can I customize the design?"
];

const DEFAULT_ANSWER = "I'm the TNS AI Assistant! I can help you with questions about our NFC business cards, pricing, customization, or how to get in touch. What would you like to know?";

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hi there! I'm TNS AI ✨ How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const getBotResponse = (text) => {
    const lowerText = text.toLowerCase();
    
    // Check knowledge base
    for (const item of KNOWLEDGE_BASE) {
      if (item.keywords.some(keyword => lowerText.includes(keyword))) {
        return item.answer;
      }
    }
    
    return DEFAULT_ANSWER;
  };

  const handleSend = (textOverride = null) => {
    const textToSend = typeof textOverride === 'string' ? textOverride : inputValue;
    if (!textToSend.trim()) return;

    // Add user message
    const userMessage = { role: "user", content: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate network delay for bot
    setTimeout(() => {
      const botResponse = { role: "bot", content: getBotResponse(userMessage.content) };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  const handleNewChat = () => {
    setMessages([{ role: "bot", content: "Hi there! I'm TNS AI ✨ How can I help you today?" }]);
    setInputValue("");
    setIsTyping(false);
  };

  const handleDownloadChat = () => {
    const chatText = messages.map(m => `${m.role === 'bot' ? 'TNS AI' : 'You'}: ${m.content}`).join('\n\n');
    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'TNS_Chat_History.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-5 md:right-8 w-[320px] sm:w-[340px] h-[500px] bg-white dark:bg-dark-900 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-gray-200 dark:border-dark-700 flex flex-col overflow-hidden z-50 transition-colors duration-300"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-cyan to-brand-blue px-4 py-3 flex items-center justify-between shadow-md relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm border border-white/20 shadow-inner">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-[14px] tracking-tight leading-tight">TNS AI Assistant</h3>
                  <p className="text-white/80 text-[10px] font-medium tracking-wide">ALWAYS ONLINE</p>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                <button 
                  onClick={handleDownloadChat}
                  title="Download Chat"
                  className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors text-white"
                >
                  <Download className="w-[18px] h-[18px]" />
                </button>
                <button 
                  onClick={handleNewChat}
                  title="New Chat"
                  className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors text-white"
                >
                  <RotateCcw className="w-[18px] h-[18px]" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  title="Close"
                  className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 bg-gray-50 dark:bg-dark-950 flex flex-col gap-4 transition-colors duration-300 scroll-smooth">
              {messages.map((msg, index) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={index}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-end gap-2`}
                >
                  {msg.role === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-brand-cyan flex items-center justify-center flex-shrink-0 mb-1">
                      <Bot className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                  
                  <div 
                    className={`px-4 py-2.5 rounded-2xl max-w-[80%] text-[14px] leading-relaxed shadow-sm ${
                      msg.role === "user" 
                        ? "bg-brand-blue text-white rounded-br-sm" 
                        : "bg-white dark:bg-dark-900 text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-dark-700 rounded-bl-sm transition-colors duration-300"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {msg.role === "user" && (
                    <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-dark-800 flex items-center justify-center flex-shrink-0 mb-1">
                      <User className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400" />
                    </div>
                  )}
                </motion.div>
              ))}
              
              {/* Suggested Questions */}
              {messages.length === 1 && !isTyping && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col gap-2 mt-2 ml-1"
                >
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Suggested questions:</p>
                  <div className="flex flex-col gap-2 items-start">
                    {SUGGESTED_QUESTIONS.map((q, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(q)}
                        className="text-left text-[13px] px-3.5 py-2 rounded-xl bg-white dark:bg-dark-900 border border-brand-cyan/40 text-brand-cyan hover:bg-brand-cyan hover:text-white dark:hover:text-white transition-colors duration-300 shadow-sm"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {isTyping && (
                <div className="flex justify-start items-end gap-2">
                  <div className="w-6 h-6 rounded-full bg-brand-cyan flex items-center justify-center flex-shrink-0 mb-1">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="px-4 py-3.5 rounded-2xl bg-white dark:bg-dark-900 border border-gray-100 dark:border-dark-700 rounded-bl-sm flex items-center gap-1 shadow-sm transition-colors duration-300">
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500" />
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500" />
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-gray-500" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-dark-900 border-t border-gray-200 dark:border-dark-700 transition-colors duration-300 relative z-10">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-gray-100 dark:bg-dark-800 text-gray-900 dark:text-white px-5 py-3 rounded-full text-[14px] focus:outline-none focus:ring-2 focus:ring-brand-cyan/50 transition-all border border-transparent dark:border-dark-700"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim() || isTyping}
                  className="w-11 h-11 rounded-full bg-brand-cyan text-white flex items-center justify-center hover:bg-[#00bfe6] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-cyan/20 flex-shrink-0"
                >
                  <Send className="w-[18px] h-[18px] ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 group z-50 flex items-center shadow-[0_0_30px_rgba(0,212,255,0.3)] rounded-full"
          >
            <div className="bg-gradient-to-tr from-brand-blue to-brand-cyan p-[2px] rounded-full">
              <div className="bg-gradient-to-tr from-brand-blue to-brand-cyan flex flex-col items-center justify-center w-[76px] h-[76px] rounded-full text-white gap-1">
                <Sparkles className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-black tracking-wider text-[10px] drop-shadow-sm uppercase leading-none">TNS AI</span>
              </div>
            </div>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
