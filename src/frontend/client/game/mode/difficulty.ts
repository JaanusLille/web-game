let singleplayerDifficulty: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 = 1;

export function setSingleplayerDifficulty(difficulty: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10) {
  singleplayerDifficulty = difficulty;
}

export function getSingleplayerDifficulty(): 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 {
  return singleplayerDifficulty;
}
