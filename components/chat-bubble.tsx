"use client"

import { useState } from "react"
import { X, MessageCircle } from "lucide-react"

export default function ChatBubble() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Chat Bubble Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-96 h-[600px] bg-white rounded-2xl shadow-2xl border-2 border-green-200 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg">TravelWithAI Chat</h3>
              <p className="text-sm text-green-100">Trợ lý du lịch AI</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-green-500 p-1 rounded transition-colors"
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>

          {/* Chat Content - Botpress Iframe */}
          <div className="flex-1 overflow-y-auto chat-scrollbar">
            <iframe
              src="https://cdn.botpress.cloud/webchat/v3.3/shareable.html?configUrl=https://files.bpcontent.cloud/2025/10/28/10/20251028103331-H4TBRBCV.json"
              className="w-full h-full border-none"
              title="TravelWithAI Chatbot"
              allow="microphone; camera"
            />
          </div>
        </div>
      )}

      {/* Backdrop */}
      {isOpen && <div className="fixed inset-0 z-30 bg-black/20" onClick={() => setIsOpen(false)} />}
    </>
  )
}
