export function getPlayerName(): string | null {
    const returnedName = localStorage.getItem("playerName");
    if (returnedName) {
        return returnedName;
    } else {
        return "Player"
    }
}

export function setPlayerName(name: string): void {
    localStorage.setItem("playerName", name);
}