import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/lib/axios';
import { io, Socket } from 'socket.io-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Send, User as UserIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Chat() {
  const { user } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [contacts, setContacts] = useState<any[]>([]);
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize socket and fetch contacts
  useEffect(() => {
    if (!user) return;

    // Connect to Socket.io server
    const newSocket = io(import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:5000');
    setSocket(newSocket);

    newSocket.on('connect', () => {
      newSocket.emit('join', user.id);
    });

    newSocket.on('newMessage', (message: any) => {
      // If the message is from the currently selected contact, add it to the view
      setMessages((prev) => {
        // Simple check to ensure we only append if it belongs to the active chat
        if (selectedContact && (message.senderId === selectedContact._id || message.receiverId === selectedContact._id)) {
          return [...prev, message];
        }
        return prev;
      });
      
      // Update contacts list to bubble up the contact (in a real app, you'd sort them)
      toast(`New message received`, { icon: '💬' });
    });

    // Fetch contacts
    const fetchContacts = async () => {
      try {
        const { data } = await api.get('/messages/contacts');
        setContacts(data.data.contacts);
      } catch (error) {
        console.error('Failed to load contacts');
      }
    };
    fetchContacts();

    return () => {
      newSocket.disconnect();
    };
  }, [user, selectedContact]);

  // Fetch messages when a contact is selected
  useEffect(() => {
    if (!selectedContact) return;
    
    const fetchMessages = async () => {
      try {
        const { data } = await api.get(`/messages/${selectedContact._id}`);
        setMessages(data.data.messages);
        scrollToBottom();
      } catch (error) {
        toast.error('Failed to load messages');
      }
    };
    fetchMessages();
  }, [selectedContact]);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedContact || !socket || !user) return;

    const messageData = {
      senderId: user.id,
      receiverId: selectedContact._id,
      content: newMessage,
    };

    // Emit via socket
    socket.emit('sendMessage', messageData);

    // Optimistically add to UI
    setMessages(prev => [...prev, { ...messageData, _id: Date.now().toString(), createdAt: new Date().toISOString() }]);
    setNewMessage('');
  };

  return (
    <div className="container mx-auto px-4 pt-24 h-screen pb-4 flex flex-col">
      <div className="bg-white dark:bg-slate-900 border rounded-2xl shadow-sm flex-1 flex overflow-hidden">
        
        {/* Contacts Sidebar */}
        <div className="w-1/3 border-r flex flex-col">
          <div className="p-4 border-b">
            <h2 className="font-bold text-lg">Messages</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {contacts.length === 0 ? (
              <div className="p-4 text-center text-muted-foreground text-sm">No conversations yet.</div>
            ) : (
              contacts.map(contact => (
                <div 
                  key={contact._id} 
                  onClick={() => setSelectedContact(contact)}
                  className={`p-4 border-b cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-3 ${selectedContact?._id === contact._id ? 'bg-slate-50 dark:bg-slate-800 border-l-4 border-l-purple-600' : ''}`}
                >
                  <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center shrink-0">
                    {contact.profileImage ? (
                      <img src={contact.profileImage} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <UserIcon className="w-5 h-5 text-slate-500" />
                    )}
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="font-semibold truncate">{contact.name}</h4>
                    <p className="text-xs text-muted-foreground truncate capitalize">{contact.role}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-slate-50/50 dark:bg-slate-950/50">
          {selectedContact ? (
            <>
              <div className="p-4 border-b bg-white dark:bg-slate-900 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
                  {selectedContact.profileImage ? (
                    <img src={selectedContact.profileImage} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon className="w-5 h-5 text-slate-500" />
                  )}
                </div>
                <div>
                  <h3 className="font-bold">{selectedContact.name}</h3>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, idx) => {
                  const isMe = msg.senderId === user?.id;
                  return (
                    <div key={msg._id || idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${isMe ? 'bg-purple-600 text-white rounded-br-none' : 'bg-white dark:bg-slate-800 border rounded-bl-none'}`}>
                        <p>{msg.content}</p>
                        <span className={`text-[10px] mt-1 block ${isMe ? 'text-purple-200' : 'text-slate-400'}`}>
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 border-t">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input 
                    placeholder="Type your message..." 
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit" size="icon" className="shrink-0 bg-purple-600 hover:bg-purple-700 text-white">
                    <Send className="w-4 h-4" />
                  </Button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground flex-col gap-4">
              <div className="w-20 h-20 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center">
                <Send className="w-8 h-8 text-slate-400" />
              </div>
              <p>Select a contact to start messaging</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
