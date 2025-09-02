//chat feature comming soon

// Import WebSocket library
const WebSocket = require("ws");

// Create WebSocket server on port 8080
const wss = new WebSocket.Server({ port: 8080 });

console.log("✅ WebSocket server running on ws://localhost:8080");

// Listen for connections
wss.on("connection", (ws) => {
  console.log("🔗 New client connected");

  // When a message is received
  ws.on("message", (message) => {
    console.log(`📩 Received: ${message}`);

    // Broadcast the message to all clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(`Echo: ${message}`);
      }
    });
  });

  // When client disconnects
  ws.on("close", () => {
    console.log("❌ Client disconnected");
  });
});
