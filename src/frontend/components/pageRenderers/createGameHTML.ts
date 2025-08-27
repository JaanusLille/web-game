import { fetchHTML } from "../utils/fetchHTML";

export async function prepareGameHTML(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML("game");
    
    return tempDiv;
}