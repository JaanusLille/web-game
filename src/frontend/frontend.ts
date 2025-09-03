import { initModalListeners } from "./components/listeners/screenModals";
import { initGlobalListeners } from "./components/listeners/globalListeners";
import { renderPage } from "./components/utils/renderPage";
import { playSong } from "./client/game/utils/sound";

//Application entrypoint

//This will be inside a separate function to determine whether the player wants to play singleplayer or multiplayer,
// and then attach the required systems to facilitate either option(local backend with mock sockets or real backend with real sockets)
initGlobalListeners();
initModalListeners();

renderPage('landing-page', false);
playSong("src/assets/sounds/Asian Drums.mp3", { loop: true, volume: 1 });
