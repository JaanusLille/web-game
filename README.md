# Sumo Showdown: The Last One Standing

!(https://i.imgur.com/your-image-url.png)

A frantic, real-time multiplayer game where you control a sumo wrestler and fight to be the last one in the ring. Push, dodge, and outmaneuver your opponents to become the ultimate champion! This game was created to provide a fun, engaging, and competitive experience for up to four players using only standard web technologies, with a special focus on performance and seamless real-time interaction.

---

## ✨ Features

- **Real-time Multiplayer:** Engage in simultaneous, real-time combat against 2 to 4 players. There are no turns—everyone can act at the same time.
- **DOM-Based Graphics:** Experience a jank-free 60 FPS gameplay rendered entirely using **DOM elements**, sidestepping the use of the canvas element while maintaining smooth, responsive animation.
- **Player Hosting System:** One player acts as the host, with full control over the game session. The host can manage players, select maps, and start the game. If the host leaves, the game ends.
- **Keyboard Controls:** Use your keyboard to control your sumo wrestler with smooth, responsive, and lag-free input.
- **Dynamic UI:** See all other players and their scores updated in real-time. The game timer keeps track of each round's duration.
- **In-game Menu:** Pause, resume, or quit the game at any time with an intuitive menu. A message is broadcast to all players when a host takes action.
- **Sound Effects:** Enhance your experience with custom sound effects for key game events, such as starting a round or pushing an opponent out of the ring.
- **Settings Menu:** Adjust in-game volume for sound effects and background music to your liking.
- **Winning Conditions:** The last player remaining in the ring is declared the winner!
- **Unused Feature:** A session browser has been implemented but is currently unused; only one game can run at a time. This feature is a foundation for future development.

---

## 💻 Technologies Used

- **Frontend:**
  - **TypeScript:** Provides a robust, type-safe environment for building a complex and maintainable game client.
  - **HTML & CSS:** Used exclusively for all rendering and visual elements, leveraging the power of the DOM.
- **Backend:**
  - **Node.js:** A fast and scalable JavaScript runtime for the game server.
  - **Socket.IO:** Powers the real-time, low-latency communication between the client and server, ensuring smooth and responsive multiplayer gameplay.

---

## 🎮 How to Play

1.  **Launch the Server:** The server must first be hosted either locally or online.
2.  **Join the Game:** Players navigate to the server's URL in their web browser.
3.  **Choose a Name:** Each player selects a unique name to join the game lobby.
4.  **Host Actions:** Once all players are in the lobby, the host can start the game, change maps, or kick players. The host can also add test players for easy solo testing.
5.  **Let the Battle Begin!** Use your mouse and keyboard to control your sumo wrestler. The objective is simple: push all other players out of the circular ring to be the last one standing!

---

## 🔧 Performance and Optimization

To ensure a smooth gaming experience, special care was taken to prevent "jank" and maintain a constant 60 FPS. The game relies on **`requestAnimationFrame`** for rendering, ensuring animations are synchronized with the browser's refresh rate. For optimization we made sure to
keep the rendering clean, by removing unused and duplicate resources, thus keeping memory usage low and as efficient as possible.
