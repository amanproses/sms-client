# Real-Time Chat Implementation with Socket.io

This implementation provides a WhatsApp-like real-time chat system using Socket.io for your LMS Admin application.

## 🚀 Features Implemented

### ✅ Real-Time Messaging

- **Instant message delivery** using WebSocket connections
- **Message status indicators** (sent, delivered, read)
- **Typing indicators** with animated dots
- **Online/offline status** for users
- **Message grouping** by date with separators

### ✅ WhatsApp-like UI/UX

- **Message bubbles** with different styles for sent/received
- **User avatars** and online status indicators
- **File and image sharing** capabilities
- **Responsive design** that works on all devices
- **Connection status** indicators

### ✅ Advanced Features

- **Room-based messaging** for private conversations
- **Message persistence** (ready for database integration)
- **Typing indicators** with user names
- **File upload** support (images and documents)
- **Message timestamps** with smart formatting

## 📁 Files Created/Modified

### Core Chat System

- `src/services/socketService.ts` - Socket.io client service
- `src/context/chatContext.tsx` - React context for chat state management
- `src/components/messages/components/MessageBubble.tsx` - Message display component
- `src/components/messages/components/TypingIndicator.tsx` - Typing animation component
- `src/components/messages/components/ChatArea.tsx` - Enhanced chat interface (modified)
- `src/components/messages/index.tsx` - Main messages component (modified)

### Server

- `server/socket-server.js` - Socket.io server implementation
- `server/package.json` - Server dependencies

## 🛠️ Setup Instructions

### 1. Install Client Dependencies

```bash
# In your main project directory
npm install socket.io-client date-fns
```

### 2. Setup Socket.io Server

```bash
# Navigate to server directory
cd server

# Install server dependencies
npm install

# Start the server
npm start
# OR for development with auto-restart
npm run dev
```

### 3. Environment Configuration

Add to your `.env.local` file:

```env
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

### 4. Start Your Next.js Application

```bash
# In your main project directory
npm run dev
```

## 🔧 How It Works

### Connection Flow

1. **User Authentication**: When a user logs in, the chat system connects to the Socket.io server
2. **Room Management**: Each conversation creates a unique room (e.g., `user1_user2`)
3. **Real-time Updates**: Messages, typing indicators, and status updates are broadcast in real-time

### Message Flow

1. **Send Message**: User types and sends a message
2. **Server Processing**: Server receives message and broadcasts to room participants
3. **Delivery Confirmation**: Server sends delivery confirmation to sender
4. **Read Receipts**: When recipient views message, read receipt is sent

### Key Components

#### SocketService (`src/services/socketService.ts`)

- Singleton service managing WebSocket connections
- Handles connection, disconnection, and reconnection logic
- Provides methods for sending messages, joining rooms, etc.

#### ChatContext (`src/context/chatContext.tsx`)

- React context providing chat state management
- Manages messages, rooms, online users, and typing indicators
- Provides hooks for components to interact with chat system

#### MessageBubble (`src/components/messages/components/MessageBubble.tsx`)

- Renders individual messages with WhatsApp-like styling
- Supports text, image, and file message types
- Shows message status (sent, delivered, read)

#### Enhanced ChatArea (`src/components/messages/components/ChatArea.tsx`)

- Main chat interface with real-time capabilities
- Handles message sending, file uploads, and typing indicators
- Shows connection status and online indicators

## 🎨 UI Features

### Message Bubbles

- **Sent messages**: Blue bubbles aligned to the right
- **Received messages**: Gray bubbles aligned to the left
- **Status indicators**: Check marks for delivery and read status
- **Timestamps**: Smart time formatting (today, yesterday, full date)

### Typing Indicators

- **Animated dots** when someone is typing
- **User identification** showing who is typing
- **Auto-hide** after 1 second of inactivity

### Online Status

- **Green dot** indicator for online users
- **Real-time updates** when users go online/offline
- **Connection status** in chat header

### File Sharing

- **Image preview** in chat bubbles
- **File download** links for documents
- **Attachment menu** with image and file options

## 🔌 Socket Events

### Client → Server

- `joinedRoom` - Join a chat room
- `disconnect` - Leave a chat room
- `send_message` - Send a message
- `typing` - Send typing indicator
- `mark_message_read` - Mark message as read

### Server → Client

- `message` - Receive new message
- `user_online_status` - User online/offline status
- `user_typing` - Typing indicator from other users
- `message_delivered` - Message delivery confirmation
- `message_read` - Message read confirmation

## 🗄️ Database Integration (Next Steps)

To make this production-ready, you'll need to:

1. **Store Messages**: Save messages to your database
2. **Chat History**: Load previous messages when joining rooms
3. **User Management**: Link chat users to your existing user system
4. **File Storage**: Implement proper file upload and storage
5. **Push Notifications**: Add notifications for offline users

### Example Database Schema

```sql
-- Messages table
CREATE TABLE messages (
  id VARCHAR(255) PRIMARY KEY,
  room_id VARCHAR(255) NOT NULL,
  sender_id VARCHAR(255) NOT NULL,
  receiver_id VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  message_type ENUM('text', 'image', 'file') DEFAULT 'text',
  is_delivered BOOLEAN DEFAULT FALSE,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Chat rooms table
CREATE TABLE chat_rooms (
  id VARCHAR(255) PRIMARY KEY,
  participant_1 VARCHAR(255) NOT NULL,
  participant_2 VARCHAR(255) NOT NULL,
  last_message_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🚀 Usage

1. **Navigate to Messages**: Go to the Messages page in your application
2. **Select Conversation**: Choose a contribution and then a requester
3. **Start Chatting**: Type messages and see real-time delivery
4. **File Sharing**: Click the attachment button to share files
5. **See Status**: Watch typing indicators and online status

## 🔧 Customization

### Styling

- Modify `MessageBubble.tsx` for different message styles
- Update colors in `ChatArea.tsx` for your brand
- Customize typing animation in `TypingIndicator.tsx`

### Features

- Add emoji support in message input
- Implement message reactions
- Add voice message support
- Create group chat functionality

## 🐛 Troubleshooting

### Connection Issues

- Check if Socket.io server is running on port 3001
- Verify NEXT_PUBLIC_SOCKET_URL environment variable
- Check browser console for connection errors

### Message Not Sending

- Ensure user is authenticated and connected
- Check if room ID is properly generated
- Verify server logs for errors

### Styling Issues

- Check if Tailwind CSS classes are properly loaded
- Verify component imports are correct
- Check for CSS conflicts

## 📱 Mobile Responsiveness

The chat interface is fully responsive and works on:

- **Desktop**: Full three-panel layout
- **Tablet**: Collapsible sidebar with chat area
- **Mobile**: Stack layout with navigation

## 🔒 Security Considerations

For production deployment:

- Implement proper authentication middleware
- Add rate limiting for message sending
- Validate and sanitize all message content
- Use HTTPS for secure connections
- Implement proper CORS policies

This implementation provides a solid foundation for real-time chat functionality that can be extended and customized based on your specific requirements.
