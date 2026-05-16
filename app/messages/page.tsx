"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { messages, chatMessages } from "@/data/mockData";
import type { Message } from "@/data/mockData";

export default function MessagesPage() {
  const [selected, setSelected] = useState<Message>(messages[0]);
  const [newMessage, setNewMessage] = useState("");

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <div className="max-w-7xl w-full mx-auto px-6 py-8 flex-1 flex flex-col">
          <h1 className="font-display font-bold text-2xl text-on-surface mb-6">
            Messages
          </h1>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-[320px_1fr] gap-0 border border-outline-variant rounded-xl overflow-hidden bg-surface-container-lowest min-h-[600px]">
            {/* Thread list */}
            <aside className="border-r border-outline-variant overflow-y-auto">
              {messages.map((msg) => (
                <button
                  key={msg.id}
                  id={`thread-${msg.id}`}
                  onClick={() => setSelected(msg)}
                  className={[
                    "w-full flex items-start gap-3 px-4 py-4 border-b border-outline-variant text-left hover:bg-surface-container-low transition-colors",
                    selected.id === msg.id ? "bg-surface-container-low" : "",
                  ].join(" ")}
                >
                  <div className="relative shrink-0">
                    <img
                      src={msg.avatar}
                      alt={msg.sender}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    {msg.unread && (
                      <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-primary rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-sm ${msg.unread ? "font-bold text-on-surface" : "font-medium text-on-surface-variant"}`}
                      >
                        {msg.sender}
                      </span>
                      <span className="text-xs text-outline">{msg.time}</span>
                    </div>
                    <p className="text-xs text-primary font-medium truncate">
                      {msg.itemTitle}
                    </p>
                    <p className="text-xs text-on-surface-variant truncate mt-0.5">
                      {msg.preview}
                    </p>
                  </div>
                </button>
              ))}
            </aside>

            {/* Chat panel */}
            <div className="flex flex-col">
              {/* Header */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant">
                <img
                  src={selected.avatar}
                  alt={selected.sender}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-on-surface">
                    {selected.sender}
                  </p>
                  <p className="text-xs text-primary">
                    Re: {selected.itemTitle}
                  </p>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {chatMessages.map((chat) => (
                  <div
                    key={chat.id}
                    className={`flex ${chat.isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={[
                        "max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm",
                        chat.isMe
                          ? "bg-primary text-white rounded-br-sm"
                          : "bg-surface-container text-on-surface rounded-bl-sm",
                      ].join(" ")}
                    >
                      <p>{chat.content}</p>
                      <p
                        className={`text-xs mt-1 ${chat.isMe ? "text-white/60" : "text-outline"}`}
                      >
                        {chat.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <form
                id="messages-send-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setNewMessage("");
                }}
                className="flex items-center gap-3 px-5 py-4 border-t border-outline-variant"
              >
                <input
                  id="messages-input"
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-outline-variant text-sm focus:outline-none focus:border-primary transition-colors"
                />
                <button
                  id="messages-send-btn"
                  type="submit"
                  className="px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-container transition-colors"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
