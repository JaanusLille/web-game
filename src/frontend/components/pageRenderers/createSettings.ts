import { fetchHTML } from "../utils/fetchHTML";

export async function createSettings(): Promise<HTMLDivElement> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('settings');

    return tempDiv;
}