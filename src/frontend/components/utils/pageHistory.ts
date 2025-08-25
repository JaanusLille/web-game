import { socket } from "../../client/network/socket";
import { renderPage } from "../../frontend";

export const pageHistory: string[] = [];

export function goBack() {

    socket.off()
    
    if (pageHistory.length > 1) {
        pageHistory.pop();

        const previousPage = pageHistory[pageHistory.length-1];
        renderPage(previousPage, false);
    } else {
        renderPage('front-page', false);
    }
}