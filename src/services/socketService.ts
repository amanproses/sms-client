import { NODE_API_URL } from "@/utils/constants";
import { io, Socket } from "socket.io-client";

class SocketService {
  public socket: Socket | null = null;
  private static instance: SocketService;

  private constructor() {}

  public static getInstance(): SocketService {
    if (!SocketService.instance) {
      SocketService.instance = new SocketService();
    }
    return SocketService.instance;
  }

  public connect(userId: string): void {
    if (this.socket?.connected) {
      return;
    }

    // Replace with your actual socket server URL
    // const SOCKET_URL: any = process.env.NEXT_PUBLIC_SOCKET_URL || {NODE_API_URL};
    const SOCKET_URL: any = NODE_API_URL;

    this.socket = io(SOCKET_URL, {
      // auth: {
      //   userId: userId,
      // },
      query: { userId },
      transports: ["websocket", "polling"],
    });
  }

  public disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  public onConnect(callback: () => void): void {
    if (this.socket) {
      // this.socket.off("connect"); // remove any old listeners
      this.socket.on("connect", callback);
    }
  }

  public joinRoom(roomId: any): void {
    if (this.socket) {
      this.socket.emit("joinRoom", roomId);
    }
  }

  public leaveRoom(roomId: string): void {
    if (this.socket) {
      this.socket.emit("leaveRoom", roomId); // ✅ Use custom event name
    }
  }
  public checkUserOnline(userId: string): void {
    if (this.socket) {
      this.socket.emit("checkUserOnline", userId);
    }
  }

  public sendMessage(data: {
    roomId: string;
    receiverId: string;
    message: string;
    bodyType: "text" | "image" | "file";
    timestamp?: Date;
  }) {
    if (this.socket) {
      this.socket.emit("send_message", {
        ...data,
        bodyType: data.bodyType || "text",
        timestamp: data.timestamp || new Date(),
      });
    }
  }

  public onMessage(data: any): void {
    if (this.socket) {
      this.socket.on("message", data);
    }
  }

  public onUserOnline(
    callback: (data: {
      userId: string;
      onlineUsersArray: string[];
      isOnline: boolean;
    }) => void,
  ): void {
    if (this.socket) {
      this.socket.on("user_online_status", callback);
    }
  }

  // 🔹 Listen for the initial full online user list
  public onOnlineUserList(callback: (list: string[]) => void): void {
    if (this.socket) {
      this.socket.on("online_users_list", callback);
    }
  }

  public onTyping(
    callback: (data: {
      userId: string;
      isTyping: boolean;
      roomId: string;
    }) => void,
  ): void {
    if (this.socket) {
      this.socket.on("user_typing", callback);
    }
  }

  public sendTyping(roomId: string, isTyping: boolean): void {
    if (this.socket) {
      this.socket.emit("typing", { roomId, isTyping });
    }
  }

  public onMessageDelivered(
    callback: (data: { messageId: string; deliveredAt: Date }) => void,
  ): void {
    if (this.socket) {
      this.socket.on("message_delivered", callback);
    }
  }

  public onMessageRead(
    callback: (data: { messageId: string; readAt: Date }) => void,
  ): void {
    if (this.socket) {
      this.socket.on("message_read", callback);
    }
  }

  public myCountUnreadMessage(
    callback: (data: { roomId: string; count: number }) => void,
  ): void {
    if (this.socket) {
      this.socket.on("myContributionsCount", callback);
    }
  }
  public onRequesterCount(
    callback: (data: { roomId: string; count: number }) => void,
  ): void {
    if (this.socket) {
      this.socket.on("requestsCount", callback);
    }
  }

  public markMessageAsRead(messageId: string, roomId: string): void {
    if (this.socket) {
      this.socket.emit("mark_message_read", { messageId, roomId });
    }
  }

  public getSocket(): Socket | null {
    return this.socket;
  }

  public isConnected(): boolean {
    return this.socket?.connected || false;
  }

  public onReconnect(callback: () => void) {
    if (!this.socket) return;
    this.socket.on("reconnect", callback);
  }

  // ✅ Listen for notification event
  public onNotification(callback: (data: any) => void) {
    if (!this.socket) return;
    this.socket.on("notification", callback);
  }

  // Optional cleanup if needed
  public offNotification(callback: (data: any) => void) {
    if (!this.socket) return;
    this.socket.off("notification", callback);
  }
}

export default SocketService;
