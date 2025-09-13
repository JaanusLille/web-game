import type { Player } from "../player-client";
import { getSingleplayerDifficulty } from "../mode/difficulty";
import { runAI_Level1 } from "./aiLevel1";
import { runAI_Level2 } from "./aiLevel2";
import { runAI_Level3 } from "./aiLevel3";
import { runAI_Level4 } from "./aiLevel4";
import { runAI_Level5 } from "./aiLevel5";
import { runAI_Level6 } from "./aiLevel6";
import { runAI_Level7 } from "./aiLevel7";
import { runAI_Level8 } from "./aiLevel8";
import { runAI_Level9 } from "./aiLevel9";
import { runAI_Level10 } from "./aiLevel10";

export function updateAIPlayer(ai: Player, delta: number) {
  const level = getSingleplayerDifficulty();

  switch (level) {
    case 1: return runAI_Level1(ai, delta);
    case 2: return runAI_Level2(ai, delta);
    case 3: return runAI_Level3(ai, delta);
    case 4: return runAI_Level4(ai, delta);
    case 5: return runAI_Level5(ai, delta);
    case 6: return runAI_Level6(ai, delta);
    case 7: return runAI_Level7(ai, delta);
    case 8: return runAI_Level8(ai, delta);
    case 9: return runAI_Level9(ai, delta);
    case 10: return runAI_Level10(ai, delta);
    default: return runAI_Level1(ai, delta); 
  }
}
