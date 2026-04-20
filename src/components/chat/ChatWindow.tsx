/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getSocket } from "@/lib/socket";
import { useAuthStore, useChatStore } from "@/store";
import { ImageIcon, Paperclip, Send } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

interface ChatWindowProps {
    conversationId: string;
}

export function ChatWindow({ conversationId }: ChatWindowProps) {
    const { user } = useAuthStore();
    const { messages, isTyping, addMessage, setTyping } = useChatStore();
    const [newMessage, setNewMessage] = useState("");
    const [isSending, setIsSending] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const typingTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

    const conversationMessages = useMemo(
        () => messages[conversationId] || [],
        [messages, conversationId],
    );

    useEffect(() => {
        const socket = getSocket();

        const onMessage = (payload: any) => {
            if (payload?.conversationId === conversationId) {
                addMessage(conversationId, payload);
            }
        };

        const onTyping = (payload: any) => {
            if (payload?.conversationId === conversationId) {
                setTyping(conversationId, !!payload.isTyping);
            }
        };

        socket.on("chat:message", onMessage);
        socket.on("chat:typing", onTyping);
        socket.emit("chat:history", { conversationId });

        return () => {
            socket.off("chat:message", onMessage);
            socket.off("chat:typing", onTyping);
        };
    }, [conversationId, addMessage, setTyping]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [conversationMessages]);

    const handleSend = async () => {
        if (!newMessage.trim() || isSending) return;

        setIsSending(true);
        const message = {
            id: Date.now().toString(),
            conversationId,
            senderId: user?.id || "",
            content: newMessage.trim(),
            createdAt: new Date().toISOString(),
            read: false,
        };

        addMessage(conversationId, message);
        getSocket().emit("chat:send", message);
        setNewMessage("");
        setTyping(conversationId, false);
        setIsSending(false);
    };

    const handleTyping = (value: string) => {
        setNewMessage(value);
        setTyping(conversationId, true);
        getSocket().emit("chat:typing", {
            conversationId,
            isTyping: true,
        });

        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }
        typingTimeoutRef.current = setTimeout(() => {
            setTyping(conversationId, false);
            getSocket().emit("chat:typing", {
                conversationId,
                isTyping: false,
            });
        }, 1000);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="flex flex-col h-125 bg-white rounded-lg border">
            <div className="p-4 border-b bg-gray-50">
                <h3 className="font-semibold">Chat</h3>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {conversationMessages.length === 0 ? (
                    <p className="text-center text-gray-500 py-8">
                        No messages yet. Start the conversation!
                    </p>
                ) : (
                    conversationMessages.map((message) => (
                        <div
                            key={message.id}
                            className={`flex ${message.senderId === user?.id ? "justify-end" : "justify-start"}`}
                        >
                            <div
                                className={`max-w-[70%] rounded-lg p-3 ${message.senderId === user?.id ? "bg-blue-600 text-white" : "bg-gray-100"}`}
                            >
                                <p>{message.content}</p>
                                <p
                                    className={`text-xs mt-1 ${message.senderId === user?.id ? "text-blue-200" : "text-gray-500"}`}
                                >
                                    {new Date(
                                        message.createdAt,
                                    ).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}
                                </p>
                            </div>
                        </div>
                    ))
                )}

                {isTyping[conversationId] && (
                    <div className="text-gray-500 text-sm">Typing...</div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="shrink-0">
                        <Paperclip className="h-5 w-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="shrink-0">
                        <ImageIcon className="h-5 w-5" />
                    </Button>
                    <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => handleTyping(e.target.value)}
                        onKeyPress={handleKeyPress}
                        className="flex-1"
                    />
                    <Button
                        onClick={handleSend}
                        size="icon"
                        disabled={isSending || !newMessage.trim()}
                    >
                        <Send className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}

interface ChatListProps {
    onSelectConversation: (id: string) => void;
    selectedId?: string;
}

export function ChatList({ onSelectConversation, selectedId }: ChatListProps) {
    const { conversations } = useChatStore();

    return (
        <div className="bg-white rounded-lg border divide-y">
            {conversations.length === 0 ? (
                <p className="p-4 text-center text-gray-500">
                    No conversations yet
                </p>
            ) : (
                conversations.map((conv) => (
                    <button
                        key={conv.id}
                        onClick={() => onSelectConversation(conv.id)}
                        className={`w-full p-4 text-left hover:bg-gray-50 transition ${selectedId === conv.id ? "bg-blue-50" : ""}`}
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                <span className="font-medium">U</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="font-medium truncate">
                                    Conversation {conv.id}
                                </p>
                                <p className="text-sm text-gray-500 truncate">
                                    {conv.lastMessage?.content || "No messages"}
                                </p>
                            </div>
                            {conv.unreadCount > 0 && (
                                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                                    {conv.unreadCount}
                                </span>
                            )}
                        </div>
                    </button>
                ))
            )}
        </div>
    );
}
