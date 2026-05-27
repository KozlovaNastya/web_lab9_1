# Real-Time WebSocket Chat

This update introduces real-time, bidirectional communication to the project using **Socket.IO**. The application now features a "Named Users Chat" where users can communicate instantly without refreshing the page.

## New Features

- **Real-Time Messaging**: Messages are delivered instantly to all connected users using WebSockets.
- **User Identification**: A simple authorization step where users enter their name before joining the chat.
- **Presence Notifications**: Automatic alerts when a user joins or leaves the conversation.
- **Cloud Deployment**: Fully configured for deployment on the **Render** platform.

## Technical Highlights

### Backend (server.js & Socket.IO)
- **HTTP Wrapper**: The Express app is wrapped in a Node.js `http` server to support WebSocket handshakes.
- **Event Handling**: Implemented custom event listeners:
  - `set username`: Stores the participant's name within the socket session.
  - `chat message`: Broadcasts incoming messages to all connected clients.
  - `disconnect`: Handles clean-up and notifies others when a user goes offline.
- **Dynamic Porting**: Updated to use `process.env.PORT` for compatibility with cloud environments.

### Frontend (chat.ejs)
- **Socket.IO Client**: Integrated the client-side library to establish a persistent connection to the server.
- **Dynamic UI**: A two-step interface (Login screen -> Chat room) managed via JavaScript.
- **DOM Manipulation**: Messages and system notifications are dynamically appended to the chat log in real-time.

### Deployment (Render)
- **Environment Ready**: Added `.gitignore` to exclude `node_modules` and keep the repository clean.
- **CI/CD**: Configured for automatic deployment from GitHub to Render's Web Service.

## Project Structure
- `server.js`: The heart of the app, managing both Express routes and WebSocket logic.
- `views/chat.ejs`: The dedicated template for the chat interface.
- `public/`: Contains static assets like CSS for styling the chat bubbles and layout.

## How to Run Locally
1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Start the Server**:
   ```bash
   npm start
   ```
3. **Open the Chat**:
   Navigate to `http://localhost:3000/chat` in multiple browser tabs to simulate a conversation.

## How to Test on Cloud
1. Visit the live URL provided by **Render**.
2. Enter your name and send a message.
3. Share the link with a friend or open it in an Incognito window to see the real-time interaction in action!
