import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Cpu, Bot, User, Trash2, MessageSquare, Terminal } from 'lucide-react';

const presetSuggestions = [
  "Review my resume's cloud keywords",
  "Suggest action verbs for database scale migrations",
  "How to highlight Kubernetes architectures on a junior resume?",
  "Standard DevOps technical interview questions"
];

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "System connection established. I am ResumeX Core Assistant. Ask me how to optimize your resume keywords, structure docker files, or stand out in DevOps interviews." }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (text) => {
    if (!text.trim()) return;

    const newMessages = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      // Connect to Express backend chatbot routing which calls Gemini APIs
      const response = await fetch('http://localhost:5000/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      if (response.ok) {
        const data = await response.json();
        setIsTyping(false);
        setMessages([...newMessages, { role: 'assistant', content: data.response }]);
        return;
      }
    } catch (err) {
      console.log('Backend not available, using dynamic fallback simulation...');
    }

    // Dynamic fallback simulation when backend is off or API key is absent
    setTimeout(() => {
      setIsTyping(false);
      let response = "";
      if (text.toLowerCase().includes("keyword") || text.toLowerCase().includes("cloud")) {
        response = "To optimize cloud keywords: (1) Clearly separate provisioning logic (Terraform, Pulumi) from deployment runtimes (Kubernetes, ECS). (2) Quantify availability and performance impacts, e.g. 'Maintained 99.99% system availability via AWS CloudFront clustering.'";
      } else if (text.toLowerCase().includes("verb") || text.toLowerCase().includes("migrate")) {
        response = "Instead of passive language like 'helped build' or 'worked on', utilize strong technical verbs: 'Orchestrated structural transition', 'Spearheaded migration layer', 'Synthesized CI/CD deployment pipelines'.";
      } else if (text.toLowerCase().includes("interview") || text.toLowerCase().includes("question")) {
        response = "Common DevOps interview focuses: (1) Explain Terraform state locking & backend options. (2) How does Kubernetes schedule Pods (Scheduler, Kubelet). (3) Describe dynamic Blue/Green vs Canary deployments.";
      } else {
        response = "Excellent question. DevOps recruitment focuses deeply on metrics, infrastructure-as-code consistency, and overall container management. Ensure your resume highlights quantifiable availability (SLOs/SLAs) and pipeline time savings.";
      }
      setMessages([...newMessages, { role: 'assistant', content: response }]);
    }, 1200);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      
      {/* Sidebar for Chat History */}
      <div className="hidden lg:flex flex-col w-64 glass-card p-4 justify-between h-full shrink-0">
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-glass-border pb-3">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">Operations Log</span>
            <button onClick={() => setMessages([messages[0]])} className="text-slate-500 hover:text-red-400">
              <Trash2 size={14} />
            </button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2 p-2.5 bg-slate-800/40 border border-slate-700/60 rounded-xl cursor-pointer text-xs text-white">
              <MessageSquare size={14} className="text-primary" />
              <span className="truncate">Career Optimization Session</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900/60 border border-glass-border px-3 py-1.5 rounded-lg text-xs text-slate-400 font-mono">
          <Terminal size={14} className="text-accent animate-pulse" />
          <span>SYS_GEMINI_AGENT: SECURE</span>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col glass-card h-full overflow-hidden">
        
        {/* Chat window */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'
                }`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>

                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-secondary/15 text-white border border-secondary/20 rounded-tr-none'
                    : 'bg-slate-800/50 text-slate-300 border border-slate-700/50 rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Bot size={16} />
                </div>
                <div className="bg-slate-800/50 text-slate-400 border border-slate-700/50 p-4 rounded-2xl rounded-tl-none text-sm flex gap-1.5 items-center">
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={chatEndRef} />
        </div>

        {/* Suggestions overlay for empty-ish chats */}
        {messages.length === 1 && (
          <div className="px-6 pb-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {presetSuggestions.map((sug, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(sug)}
                className="text-left p-3 bg-slate-900/40 border border-slate-800 hover:border-primary/40 rounded-xl text-xs text-slate-400 hover:text-white transition duration-300"
              >
                {sug}
              </button>
            ))}
          </div>
        )}

        {/* Input Bar */}
        <div className="p-4 border-t border-glass-border bg-slate-900/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(input);
            }}
            className="flex gap-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about optimizing your technical resume..."
              className="flex-1 glass-input py-2.5"
            />
            <button type="submit" className="btn-primary p-3 flex items-center justify-center shrink-0">
              <Send size={16} />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default ChatbotPage;
