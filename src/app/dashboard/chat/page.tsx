'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChatWindow, ChatList } from '@/components/chat/ChatWindow';
import { useChatStore } from '@/store';

export default function ChatPage() {
  const { setConversations } = useChatStore();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  
  const mockConversations = [
    { id: '1', participants: ['user1', 'user2'], lastMessage: { id: 'm1', conversationId: '1', senderId: 'user1', content: 'Hi, I am interested in your project', createdAt: '2024-01-15T10:00:00Z', read: false }, unreadCount: 2 },
    { id: '2', participants: ['user1', 'user3'], lastMessage: { id: 'm2', conversationId: '2', senderId: 'user1', content: 'Thanks for the update!', createdAt: '2024-01-14T15:00:00Z', read: true }, unreadCount: 0 },
  ];

  setConversations(mockConversations as any);

  return (
    <div className='space-y-6'>
      <div>
        <h1 className='text-2xl font-bold'>Messages</h1>
        <p className='text-gray-600'>Manage your conversations</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Chat</CardTitle>
        </CardHeader>
        <CardContent>
          <div className='grid md:grid-cols-3 gap-6'>
            <div className='md:col-span-1'>
              <ChatList 
                onSelectConversation={setSelectedConversation}
                selectedId={selectedConversation || undefined}
              />
            </div>
            <div className='md:col-span-2'>
              {selectedConversation ? (
                <ChatWindow conversationId={selectedConversation} />
              ) : (
                <div className='h-[500px] flex items-center justify-center bg-gray-50 rounded-lg border'>
                  <p className='text-gray-500'>Select a conversation to start messaging</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
