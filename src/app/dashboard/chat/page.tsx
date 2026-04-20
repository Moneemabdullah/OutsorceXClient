/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { ChatList, ChatWindow } from "@/components/chat/ChatWindow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { connectSocket, disconnectSocket, getSocket } from "@/lib/socket";
import { useAuthStore, useChatStore } from "@/store";
import { useEffect, useState } from "react";

export default function ChatPage() {
    const { setConversations } = useChatStore();
    const { user } = useAuthStore();
    const [selectedConversation, setSelectedConversation] = useState<
        string | null
    >(null);

    useEffect(() => {
        if (!user?.id) {
            return;
        }

        connectSocket(user.id);
        const socket = getSocket();

        const handleConversations = (payload: any) => {
            const list = Array.isArray(payload?.conversations)
                ? payload.conversations
                : [];
            setConversations(list as any);
        };

        socket.on("conversations:list", handleConversations);
        socket.emit("conversations:list");

        return () => {
            socket.off("conversations:list", handleConversations);
            disconnectSocket();
        };
    }, [setConversations, user?.id]);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Messages</h1>
                <p className="text-gray-600">Manage your conversations</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Chat</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="md:col-span-1">
                            <ChatList
                                onSelectConversation={setSelectedConversation}
                                selectedId={selectedConversation || undefined}
                            />
                        </div>
                        <div className="md:col-span-2">
                            {selectedConversation ? (
                                <ChatWindow
                                    conversationId={selectedConversation}
                                />
                            ) : (
                                <div className="h-125 flex items-center justify-center bg-gray-50 rounded-lg border">
                                    <p className="text-gray-500">
                                        Select a conversation to start messaging
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
