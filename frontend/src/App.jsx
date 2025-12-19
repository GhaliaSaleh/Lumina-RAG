import { useState } from 'react';
import { Upload, FileText, Send, Loader2, Bot, User } from 'lucide-react';

function App() {

  const [hasFile, setHasFile] = useState(false);     
  const [isLoading, setIsLoading] = useState(false); 
  const [fileName, setFileName] = useState("");       
  const [input, setInput] = useState("");            
  const [isTyping, setIsTyping] = useState(false);   
  
  const [messages, setMessages] = useState([
    { role: 'system', content: "Hello! I'm Lumina. Upload a PDF to start chatting." }
  ]);


  const handleUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsLoading(true); 

    const formData = new FormData();
    formData.append("file", file);

    try {
      // الاتصال بالـ Backend
      const response = await fetch("http://127.0.0.1:8000/upload", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setHasFile(true);      
        setFileName(file.name); 
      } else {
        alert("Server Error: Failed to process file.");
      }
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Network Error: Is the backend server running?");
    } finally {
      setIsLoading(false); 
    }
  };


  const sendMessage = async () => {
    if (!input.trim()) return; 

 
    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    
    setInput("");      
    setIsTyping(true); 

    try {
      const response = await fetch("http://127.0.0.1:8000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMessage.content }),
      });

      const data = await response.json();

      const botMessage = { 
        role: 'ai', 
        content: data.answer,
        sources: data.sources 
      };
      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.log(error);
      setMessages(prev => [...prev, { role: 'ai', content: "⚠️ Error connecting to Lumina Brain." }]);
    } finally {
      setIsTyping(false);
    }
  };


  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-4 font-sans selection:bg-blue-500/30">
      
      {/* Header Section */}
      <div className="mb-10 text-center space-y-3 animate-fade-in-down">
        <h1 className="text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
          Lumina
        </h1>
        <p className="text-zinc-400 text-sm font-light tracking-wide">
          Advanced RAG System • Powered by Llama 3
        </p>
      </div>

      {!hasFile ? (
        <div className="w-full max-w-xl perspective-1000">
          <div className="relative border-2 border-dashed border-zinc-800 bg-zinc-900/20 rounded-3xl p-16 flex flex-col items-center justify-center hover:border-blue-500/50 hover:bg-zinc-900/40 transition-all duration-500 group overflow-hidden">
            
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"></div>

            <div className="relative z-10 w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 shadow-2xl group-hover:scale-110 transition-transform duration-300">
              {isLoading ? (
                <Loader2 className="w-10 h-10 text-blue-400 animate-spin" />
              ) : (
                <Upload className="w-10 h-10 text-zinc-500 group-hover:text-blue-400 transition-colors" />
              )}
            </div>
            
            <h3 className="relative z-10 text-2xl font-bold mb-3 text-zinc-100">Upload Document</h3>
            <p className="relative z-10 text-zinc-500 text-sm text-center max-w-xs mb-8 leading-relaxed">
              Drag & drop your PDF here, or click to browse.
              <br/>AI processing happens securely.
            </p>

            <div className="relative z-10 px-6 py-2 bg-zinc-800 rounded-full text-xs text-zinc-400 border border-zinc-700">
              Supported: .PDF only
            </div>

            <input 
              type="file" 
              accept=".pdf" 
              onChange={handleUpload}
              disabled={isLoading}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
          </div>
        </div>
      ) : (
        <div className="w-full max-w-4xl flex flex-col h-[700px] bg-zinc-900/40 border border-zinc-800 rounded-3xl backdrop-blur-xl shadow-2xl overflow-hidden animate-fade-in-up">
          
          {/* Top Bar */}
          <div className="p-4 border-b border-zinc-800/50 flex items-center justify-between bg-zinc-900/60">
            <div className="flex items-center gap-3 px-2">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <span className="block text-sm font-semibold text-zinc-200">{fileName}</span>
                <span className="block text-[10px] text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                  Online & Ready
                </span>
              </div>
            </div>
            <button 
              onClick={() => { setHasFile(false); setMessages([]); }}
              className="px-4 py-2 text-xs font-medium text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
            >
              End Session
            </button>
          </div>

          <div className="flex-1 p-6 overflow-y-auto space-y-6 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
            {messages.map((msg, index) => (
              <div key={index} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fade-in`}>
                
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border ${
                  msg.role === 'ai' 
                  ? 'bg-blue-600/10 border-blue-500/20 text-blue-400' 
                  : 'bg-zinc-800 border-zinc-700 text-zinc-400'
                }`}>
                  {msg.role === 'ai' ? <Bot size={20} /> : <User size={20} />}
                </div>

                <div className={`p-5 rounded-2xl max-w-[80%] shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-tr-none' 
                    : 'bg-zinc-800/80 border border-zinc-700/50 text-zinc-200 rounded-tl-none'
                }`}>
                  <p className="text-sm leading-7 whitespace-pre-wrap font-light">{msg.content}</p>
                  
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                      <span className="text-[10px] text-zinc-400 opacity-70">Sources:</span>
                      {msg.sources.map((src, i) => (
                        <span key={i} className="text-[10px] bg-black/30 px-2 py-1 rounded text-blue-300 border border-blue-500/20">
                          Page {src.page + 1}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-4 ml-2">
                <div className="w-10 h-10 rounded-full bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                  <Bot size={20} className="text-blue-400" />
                </div>
                <div className="bg-zinc-800/50 p-4 rounded-2xl rounded-tl-none border border-zinc-700/50 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-75"></div>
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce delay-150"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-5 bg-zinc-900/80 border-t border-zinc-800 backdrop-blur-md">
            <div className="flex gap-3 relative">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask Lumina anything about your document..." 
                className="flex-1 bg-zinc-950 border border-zinc-800/80 rounded-2xl pl-5 pr-14 py-4 text-sm text-zinc-200 focus:outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-zinc-600 shadow-inner"
              />
              <button 
                onClick={sendMessage}
                disabled={!input.trim() || isTyping}
                className="absolute right-2 top-2 bottom-2 aspect-square bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-lg shadow-blue-900/20"
              >
                <Send size={18} />
              </button>
            </div>
            <div className="text-center mt-3">
              <p className="text-[10px] text-zinc-600">Lumina can make mistakes. Always check the source pages.</p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default App;