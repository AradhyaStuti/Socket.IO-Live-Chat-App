
# Socket.IO Live Chat App

A simple real-time chat application built with **Node.js**, **Express**, **Socket.IO**, and **EJS**. Users can join the chat, send messages, and see messages in real-time without refreshing the page.

---

## Features

* Real-time chat using **Socket.IO**
* Dynamic message display
* Clean and responsive UI
* Built with **Express** and **EJS**

---

## Technologies Used

* **Node.js** – JavaScript runtime
* **Express** – Web framework
* **Socket.IO** – Real-time communication
* **EJS** – Template engine
* **HTML/CSS/JS** – Frontend

---

## Installation

1. **Clone the repository**

2. **Install dependencies**
   Make sure you have Node.js and npm installed. Then run:

```bash
npm install
```

3. **Run the application**

```bash
npm start
```

4. **Open in browser**
   Visit [http://localhost:3000](http://localhost:3000) to see the chat app.

---

## Project Structure

```
.
├── index.js           # Main server file
├── package.json       # Node.js dependencies
├── package-lock.json  # Exact dependency versions
├── node_modules/      # Installed packages
└── views/
    └── index.ejs      # Frontend template
```

---

## How It Works

1. Users visit the root URL `/` and see the chat interface.
2. Socket.IO establishes a real-time connection between client and server.
3. When a user sends a message:

   * The client emits `chatMessage` to the server.
   * The server broadcasts the message to all connected clients.
4. New messages appear instantly in the chat window.

---

## License

This project is open source and free to use.

