export function getPlayerName(): string | null {
    return localStorage.getItem("playerName");
}

export function setPlayerName(name: string): void {
    localStorage.setItem("playerName", name);
}