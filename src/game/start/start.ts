import type { Player } from "../../player/player";
import type { GameState } from "../../state/game-state";

import { inputCommandOnGameStart } from "../../effect/input-command";
import { startGame } from "../../effect/start-game";
import { DetermineFirstPlayer } from "../../effect/start-game/first-active-player";
import { startGameFlow } from "../game-flow";

/**
 * ゲームの初期状態を生成する
 * @param players ゲーム参加プレイヤー
 * @param determineFirstPlayer 同一機動時の先行プレイヤー決定関数
 * @returns ゲーム初期状態
 */
export function start(
  players: [Player, Player],
  determineFirstPlayer: DetermineFirstPlayer,
): GameState[] {
  return startGameFlow(startGame(players, determineFirstPlayer), [
    (state) => [state],
    (state) => [inputCommandOnGameStart(state)],
  ]);
}
