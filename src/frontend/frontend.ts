import { connectSocket } from "./client/network/socket";
import { initModalListeners } from "./components/listeners/screenModals";
import { initGlobalListeners } from "./components/listeners/globalListeners";
import { renderPage } from "./components/utils/renderPage";

//Application entrypoint

//This will be inside a separate function to determine whether the player wants to play singleplayer or multiplayer,
// and then attach the required systems to facilitate either option(local backend with mock sockets or real backend with real sockets)
initGlobalListeners();
initModalListeners();

connectSocket()

renderPage('front-page', true);
