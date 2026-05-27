"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Send,
  Plus,
  MessageSquare,
  Compass,
  ArrowRight,
  RefreshCw,
  Video,
  Volume2,
  Trash2,
  ChevronDown
} from "lucide-react";
import { aiResponses } from "@/lib/constants";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

interface Conversation {
  id: string;
  title: string;
  category: string;
}

const mockConversations: Conversation[] = [
  { id: "conv_1", title: "Anime Montage transition ideas", category: "Anime Edit Concepts" },
  { id: "conv_2", title: "Caption hooks for YouTube Shorts", category: "Caption Hooks" },
  { id: "conv_3", title: "Teal & Orange grading setup", category: "Color Grading" }
];

const initialMessages: Message[] = [
  {
    id: "msg_1",
    role: "user",
    content: "Hey! I'm working on a Demon Slayer edit and need some fresh ideas for the Zenitsu lightning speed scenes. Any ideas?",
    timestamp: "10:30 AM"
  },
  {
    id: "msg_2",
    role: "assistant",
    content: "For lightning-fast scenes like Zenitsu's, try using a **velocity ramp montage** combined with **glitch transitions** at the impact frame. You can also offset the color channels (RGB split) during the frame of the sword slice to give it a high-energy static feel. Let me know if you want detailed steps on how to set this up in Premiere or Resolve!",
    timestamp: "10:31 AM"
  }
];

export default function AiAssistantPage() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [activeConvId, setActiveConvId] = useState("conv_1");
  const [messages, setMessages] = useState<Record<string, Message[]>>({
    conv_1: initialMessages,
    conv_2: [
      { id: "msg_a", role: "user", content: "Can you help me write 3 engaging hooks for short videos?", timestamp: "Yesterday" },
      { id: "msg_b", role: "assistant", content: "Sure! Here's a quick one:\n\n1. \"Nobody talks about this editing technique...\"\n2. \"I spent 200 hours so you don't have to.\"\n3. \"Stop doing this in your edits (here's why).\"", timestamp: "Yesterday" }
    ],
    conv_3: []
  });

  const [inputMessage, setInputMessage] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Editing Tips");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeMessages = messages[activeConvId] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `msg_u_${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Update messages with user query
    setMessages(prev => ({
      ...prev,
      [activeConvId]: [...(prev[activeConvId] || []), userMsg]
    }));

    if (!textToSend) setInputMessage("");
    setIsTyping(true);

    // Simulate AI response stream
    setTimeout(() => {
      // Pick random response from the category
      const categoryResponses = aiResponses[selectedCategory] || aiResponses["Editing Tips"];
      const randomResponse = categoryResponses[Math.floor(Math.random() * categoryResponses.length)];

      const aiMsgId = `msg_a_${Date.now()}`;
      const aiMsg: Message = {
        id: aiMsgId,
        role: "assistant",
        content: "",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      // Set initial blank assistant message
      setMessages(prev => ({
        ...prev,
        [activeConvId]: [...(prev[activeConvId] || []), aiMsg]
      }));

      let currentText = "";
      let index = 0;
      const interval = setInterval(() => {
        if (index < randomResponse.length) {
          currentText += randomResponse[index];
          setMessages(prev => {
            const currentConvMessages = prev[activeConvId] || [];
            return {
              ...prev,
              [activeConvId]: currentConvMessages.map(m =>
                m.id === aiMsgId ? { ...m, content: currentText } : m
              )
            };
          });
          index += 2; // Stream slightly faster
        } else {
          clearInterval(interval);
          setIsTyping(false);
        }
      }, 15);
    }, 1000);
  };

  const handleNewChat = () => {
    const newId = `conv_${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      title: `New AI Chat - ${selectedCategory}`,
      category: selectedCategory
    };

    setConversations([newConv, ...conversations]);
    setMessages(prev => ({
      ...prev,
      [newId]: [
        {
          id: `msg_init_${Date.now()}`,
          role: "assistant",
          content: `Hi there! I'm your AI Creative Partner. I'm ready to give you suggestions on **${selectedCategory}**. Ask me anything!`,
          timestamp: "Just now"
        }
      ]
    }));
    setActiveConvId(newId);
  };

  const handleDeleteConversation = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (conversations.length <= 1) {
      alert("You need to keep at least one conversation.");
      return;
    }
    const index = conversations.findIndex(c => c.id === id);
    const updated = conversations.filter(c => c.id !== id);
    setConversations(updated);
    if (activeConvId === id) {
      const nextActive = updated[0]?.id || "";
      setActiveConvId(nextActive);
    }
  };

  const suggestionChips = [
    { text: "Give me editing tips", category: "Editing Tips" },
    { text: "Generate caption hooks", category: "Caption Hooks" },
    { text: "Anime edit ideas", category: "Anime Edit Concepts" }
  ];

  return (
    <div className="h-[calc(100vh-120px)] flex bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl overflow-hidden">
      
      {/* AI Chat Sidebar */}
      <div className="w-80 border-r border-[var(--border-color)] bg-[var(--surface)] flex flex-col hidden md:flex shrink-0">
        <div className="p-4 border-b border-[var(--border-color)]">
          <Button
            variant="gradient"
            className="w-full flex items-center justify-center gap-2"
            icon={<Plus className="h-4 w-4" />}
            onClick={handleNewChat}
          >
            New Chat
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <h4 className="text-[10px] font-bold text-[var(--muted-fg)] px-3 py-1 uppercase tracking-wider">
            Conversations
          </h4>
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setActiveConvId(conv.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all ${
                activeConvId === conv.id
                  ? "bg-violet-500/10 text-white border border-violet-500/20"
                  : "text-[var(--muted-fg)] hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <MessageSquare className="h-4 w-4 shrink-0 text-violet-400" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{conv.title}</p>
                <span className="text-[10px] text-[var(--muted-fg)] block mt-0.5">{conv.category}</span>
              </div>
              <button
                onClick={(e) => handleDeleteConversation(conv.id, e)}
                className="opacity-0 hover:opacity-100 group-hover:opacity-100 p-1 text-zinc-500 hover:text-red-400 rounded shrink-0 transition-opacity"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[var(--background)]">
        
        {/* Chat Header */}
        <div className="p-4 border-b border-[var(--border-color)] flex items-center justify-between bg-[var(--surface)]">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-violet-600/20 border border-violet-500/20 flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-violet-400 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">AI Assistant</h3>
              <p className="text-[10px] text-[var(--muted-fg)] flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
                Online & Active
              </p>
            </div>
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-[var(--muted-fg)] hidden sm:inline">Active Mode:</span>
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-1.5 pl-3 pr-8 text-xs font-semibold text-white focus:outline-none focus:border-violet-500 transition-colors"
              >
                {Object.keys(aiResponses).map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--muted-fg)] pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Messages List Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
          <AnimatePresence initial={false}>
            {activeMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 max-w-2xl ${
                  msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Avatar */}
                <div className={`h-8 w-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold border ${
                  msg.role === "user"
                    ? "bg-violet-600 border-violet-500 text-white"
                    : "bg-[var(--surface)] border-[var(--border-color)] text-violet-400"
                }`}>
                  {msg.role === "user" ? "U" : <Sparkles className="h-4.5 w-4.5" />}
                </div>

                {/* Content Bubble */}
                <div className={`p-4 rounded-2xl text-sm leading-relaxed space-y-2 ${
                  msg.role === "user"
                    ? "bg-violet-600 text-white rounded-tr-none shadow-lg shadow-violet-600/10"
                    : "bg-[var(--surface)] border border-[var(--border-color)] text-white rounded-tl-none"
                }`}>
                  <p className="whitespace-pre-line">{msg.content}</p>
                  <span className={`block text-[9px] text-right mt-1 ${
                    msg.role === "user" ? "text-violet-200" : "text-[var(--muted-fg)]"
                  }`}>
                    {msg.timestamp}
                  </span>
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 max-w-md mr-auto"
              >
                <div className="h-8 w-8 rounded-lg shrink-0 flex items-center justify-center border bg-[var(--surface)] border-[var(--border-color)] text-violet-400">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border-color)] text-white rounded-tl-none">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 rounded-full bg-violet-400 animate-bounce" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar Area */}
        <div className="p-4 border-t border-[var(--border-color)] bg-[var(--surface)] space-y-4">
          
          {/* Suggestion Chips */}
          <div className="flex flex-wrap gap-2">
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSelectedCategory(chip.category);
                  handleSend(chip.text);
                }}
                className="text-xs font-semibold px-3 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--background)] hover:border-violet-500 hover:text-white transition-all cursor-pointer flex items-center gap-1 text-[var(--muted-fg)]"
              >
                <Compass className="h-3 w-3" />
                {chip.text}
              </button>
            ))}
          </div>

          {/* Form */}
          <div className="flex gap-3">
            <textarea
              placeholder={`Ask the AI assistant for ${selectedCategory}...`}
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="flex-1 bg-[var(--background)] border border-[var(--border-color)] rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-violet-500 transition-colors h-11 resize-none"
            />
            <Button
              variant="gradient"
              className="h-11 w-11 flex items-center justify-center shrink-0 p-0"
              onClick={() => handleSend()}
              disabled={!inputMessage.trim()}
            >
              <Send className="h-4.5 w-4.5" />
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
}
