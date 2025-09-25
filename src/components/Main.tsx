'use client'

import React, { useState } from 'react'
import { MessageCircle, User, Users, Menu, Search, Send } from 'lucide-react'
import Image from 'next/image'
import hacker from "../img/hacker-cybercriminal-laptop-icons-600nw-2267869515.webp"
import accepted from "../img/checkmark.png"
import mountaion from "../img/pexels-eberhardgross-1021808.jpg"

const users = [
  { name: "Nasriddinov Ozodbek", role: "Full Stack Developer", img: hacker, lastSeen: "8:43", online: true },
  { name: "Sarah Johnson", role: "UI/UX Designer", img: hacker, lastSeen: "10:21", online: true },
  { name: "Mike Chen", role: "Backend Developer", img: hacker, lastSeen: "Yesterday", online: false },
  { name: "Emily Davis", role: "Project Manager", img: hacker, lastSeen: "9:15", online: true },
  { name: "Alex Rodriguez", role: "DevOps Engineer", img: hacker, lastSeen: "2 days ago", online: false },
]

function Main() {
  const [activeUser, setActiveUser] = useState(null)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSend = () => {
    if (!input.trim()) return
    const newMessage = { text: input, sender: "me", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    setMessages([...messages, newMessage])
    setInput("")
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend()
  }

  return (
    <div className="h-screen flex bg-gradient-to-br from-gray-900 to-blue-900">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-20 lg:w-80" : "w-20"} transition-all duration-300 bg-gray-900 bg-opacity-80 backdrop-blur-lg border-r border-gray-700 flex flex-col`}>
        <div className="p-4 border-b border-gray-700">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="flex items-center gap-3 text-white hover:bg-gray-800 p-2 rounded-lg transition-colors"
          >
            <Menu className="w-6 h-6" />
            {sidebarOpen && <span className="text-lg font-semibold">Messages</span>}
          </button>
        </div>

        <nav className="p-4 border-b border-gray-700">
          <div className="flex justify-around lg:justify-start lg:gap-8">
            <button className="flex flex-col items-center group p-2 rounded-lg hover:bg-gray-800 transition-colors">
              <MessageCircle className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />
              {sidebarOpen && <span className="text-xs mt-1 text-gray-300">Chats</span>}
            </button>
            <button className="flex flex-col items-center group p-2 rounded-lg hover:bg-gray-800 transition-colors">
              <User className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />
              {sidebarOpen && <span className="text-xs mt-1 text-gray-300">Personal</span>}
            </button>
            <button className="flex flex-col items-center group p-2 rounded-lg hover:bg-gray-800 transition-colors">
              <Users className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />
              {sidebarOpen && <span className="text-xs mt-1 text-gray-300">Groups</span>}
            </button>
          </div>
        </nav>

        {/* Search and Users List */}
        <div className="flex-1 overflow-hidden">
          {sidebarOpen && (
            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          <div className="overflow-y-auto h-full pb-4">
            {filteredUsers.map((user, index) => (
              <div
                key={index}
                onClick={() => { setActiveUser(user); setMessages([]) }}
                className={`flex items-center gap-3 p-3 mx-2 rounded-xl cursor-pointer transition-all hover:bg-gray-800 ${
                  activeUser?.name === user.name ? 'bg-blue-900 bg-opacity-30' : ''
                }`}
              >
                <div className="relative">
                  <Image 
                    src={user.img} 
                    alt={user.name} 
                    className="w-12 h-12 rounded-full object-cover border-2 border-gray-600"
                  />
                  {user.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900" />
                  )}
                </div>
                
                {sidebarOpen && (
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <h3 className="text-white font-semibold truncate">{user.name}</h3>
                      <span className="text-xs text-gray-400">{user.lastSeen}</span>
                    </div>
                    <p className="text-gray-400 text-sm truncate">{user.role}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        {activeUser ? (
          <div className="bg-gray-900 bg-opacity-80 backdrop-blur-lg border-b border-gray-700 p-4">
            <div className="flex items-center gap-3">
              <Image 
                src={activeUser.img} 
                alt={activeUser.name} 
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <h2 className="text-white font-semibold">{activeUser.name}</h2>
                <p className="text-gray-400 text-sm">{activeUser.role} • {activeUser.online ? 'Online' : 'Offline'}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-gray-900 bg-opacity-80 backdrop-blur-lg border-b border-gray-700 p-4">
            <h2 className="text-white font-semibold">Select a chat</h2>
          </div>
        )}

        <div 
          className="flex-1 overflow-hidden bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${mountaion.src})` }}
        >
          <div className="h-full bg-black bg-opacity-40 backdrop-blur-sm">
            {activeUser ? (
              <div className="h-full flex flex-col">
                {/* Messages Container */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="text-center text-white">
                        <MessageCircle className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                        <p className="text-lg">No messages yet</p>
                        <p className="text-gray-400">Start a conversation with {activeUser.name}</p>
                      </div>
                    </div>
                  ) : (
                    messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md rounded-2xl p-3 ${
                            msg.sender === "me"
                              ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-br-none"
                              : "bg-gray-700 bg-opacity-90 text-white rounded-bl-none"
                          }`}
                        >
                          <p className="text-sm">{msg.text}</p>
                          <span className={`text-xs mt-1 block ${msg.sender === "me" ? "text-blue-200" : "text-gray-400"}`}>
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="p-4 border-t border-gray-700 bg-gray-900 bg-opacity-60">
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        type="text"
                        placeholder="Type a message..."
                        className="w-full bg-gray-800 border border-gray-700 rounded-xl pl-4 pr-12 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                      />
                      <button
                        onClick={handleSend}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-400 transition-colors"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full">
                <div className="text-center text-white">
                  <MessageCircle className="w-24 h-24 mx-auto mb-6 text-gray-400 opacity-60" />
                  <h3 className="text-2xl font-bold mb-2">Welcome to Messages</h3>
                  <p className="text-gray-300 max-w-md">Select a conversation from the sidebar to start chatting</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Main