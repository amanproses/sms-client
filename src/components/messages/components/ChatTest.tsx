"use client";

import React, { useState, useEffect } from 'react';
import { useChatContext } from '@/context/chatContext';
import SocketService from '@/services/socketService';

const ChatTest: React.FC = () => {
  const [connectionStatus, setConnectionStatus] = useState<string>('Disconnected');
  const [serverHealth, setServerHealth] = useState<any>(null);
  const [testMessage, setTestMessage] = useState('');
  const [testResults, setTestResults] = useState<string[]>([]);

  const { isConnected, messages } = useChatContext();

  useEffect(() => {
    // Check connection status
    const checkConnection = setInterval(() => {
      const socketService = SocketService.getInstance();
      const connected = socketService.isConnected();
      setConnectionStatus(connected ? 'Connected' : 'Disconnected');
    }, 1000);

    return () => clearInterval(checkConnection);
  }, []);

  const checkServerHealth = async () => {
    try {
      const response = await fetch('http://localhost:3001/health');
      const data = await response.json();
      setServerHealth(data);
      addTestResult('✅ Server health check passed');
    } catch (error) {
      setServerHealth(null);
      addTestResult('❌ Server health check failed - Is the server running?');
    }
  };

  const testSocketConnection = () => {
    const socketService = SocketService.getInstance();
    const socket = socketService.getSocket();
    
    if (socket?.connected) {
      addTestResult('✅ Socket connection is active');
      
      // Test ping
      socket.emit('ping');
      socket.once('pong', () => {
        addTestResult('✅ Socket ping/pong test passed');
      });
      
    } else {
      addTestResult('❌ Socket not connected');
    }
  };

  const testMessageSending = () => {
    if (!testMessage.trim()) {
      addTestResult('❌ Please enter a test message');
      return;
    }

    const socketService = SocketService.getInstance();
    const testRoomId = 'test_room_123';
    
    try {
      socketService.sendMessage({
        roomId: testRoomId,
        receiverId: 'test_user',
        message: testMessage,
        bodyType: 'text'
      });
      
      addTestResult(`✅ Test message sent: "${testMessage}"`);
      setTestMessage('');
    } catch (error) {
      addTestResult(`❌ Failed to send test message: ${error}`);
    }
  };

  const addTestResult = (result: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${result}`]);
  };

  const clearResults = () => {
    setTestResults([]);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Chat System Test Panel</h2>
      
      {/* Connection Status */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Connection Status</h3>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className={`font-medium ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
            {connectionStatus}
          </span>
        </div>
        {isConnected && (
          <p className="text-sm text-gray-600 mt-1">
            Socket.io connection is active and ready for messaging
          </p>
        )}
      </div>

      {/* Server Health */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Server Health</h3>
          <button
            onClick={checkServerHealth}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
          >
            Check Health
          </button>
        </div>
        {serverHealth ? (
          <div className="text-sm text-gray-600">
            <p>Status: <span className="text-green-600 font-medium">{serverHealth.status}</span></p>
            <p>Connected Users: <span className="font-medium">{serverHealth.connectedUsers}</span></p>
            <p>Last Check: <span className="font-medium">{new Date(serverHealth.timestamp).toLocaleString()}</span></p>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Click "Check Health" to test server connection</p>
        )}
      </div>

      {/* Test Controls */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-3">Test Controls</h3>
        
        <div className="space-y-3">
          <button
            onClick={testSocketConnection}
            className="w-full px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Test Socket Connection
          </button>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={testMessage}
              onChange={(e) => setTestMessage(e.target.value)}
              placeholder="Enter test message..."
              className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
            />
            <button
              onClick={testMessageSending}
              className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
            >
              Send Test
            </button>
          </div>
        </div>
      </div>

      {/* Test Results */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-semibold">Test Results</h3>
          <button
            onClick={clearResults}
            className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
          >
            Clear
          </button>
        </div>
        <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm max-h-60 overflow-y-auto">
          {testResults.length === 0 ? (
            <p className="text-gray-500">No test results yet...</p>
          ) : (
            testResults.map((result, index) => (
              <div key={index} className="mb-1">
                {result}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Message Debug */}
      <div className="p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Message Debug</h3>
        <p className="text-sm text-gray-600 mb-2">
          Total rooms with messages: {Object.keys(messages).length}
        </p>
        {Object.keys(messages).length > 0 && (
          <div className="text-xs text-gray-500">
            <p>Rooms: {Object.keys(messages).join(', ')}</p>
          </div>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2 text-blue-800">Instructions</h3>
        <ol className="text-sm text-blue-700 space-y-1">
          <li>1. Ensure the socket server is running: <code className="bg-blue-100 px-1 rounded">cd server && npm run dev</code></li>
          <li>2. Check server health to verify the server is accessible</li>
          <li>3. Test socket connection to verify WebSocket functionality</li>
          <li>4. Send test messages to verify message handling</li>
          <li>5. Open browser dev tools to see detailed socket logs</li>
        </ol>
      </div>
    </div>
  );
};

export default ChatTest;
