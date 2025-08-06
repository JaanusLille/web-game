import { fetchHTML } from "../utils/fetchHTML";

export async function createSingleplayerLobby(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');
        
    return tempDiv;
}