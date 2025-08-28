import { connectSocket } from "./client/network/socket";
import { initModalListeners } from "./components/utils/screenModals";
import { initGlobalListeners } from "./components/events/globalListeners";
import { renderPage } from "./components/utils/renderPage";

//Application entrypoint

//This will be inside a separate function to determine whether the player wants to play singleplayer or multiplayer,
// and then attach the required systems to facilitate either option(local backend with mock sockets or real backend with real sockets)
connectSocket()

initGlobalListeners();
initModalListeners();

renderPage('front-page', true);

