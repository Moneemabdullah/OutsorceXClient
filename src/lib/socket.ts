import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const getSocket = (): Socket => {
    if (!socket) {
        socket = io(
            process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:5000",
            {
                autoConnect: false,
                withCredentials: true,
            },
        );
    }
    return socket;
};

export const connectSocket = (userId: string): void => {
    const socketInstance = getSocket();
    if (!socketInstance.connected) {
        socketInstance.auth = { userId };
        socketInstance.connect();
    }
};

export const disconnectSocket = (): void => {
    if (socket?.connected) {
        socket.disconnect();
    }
};

export default getSocket;
