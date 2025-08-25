import { goBack } from "../utils/pageHistory";

export function initGlobalListeners() {
    const app = document.getElementById('app');

    app?.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;

        if (target.classList.contains('back-btn')) {
            goBack();
        }
        
    });
}
// Start game comes here too I assume