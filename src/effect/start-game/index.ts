import { Player } from "../../player/player";
import { GameStateX } from "../../state/game-state";
import { createPlayerState } from "../../state/player-state/create-player-state";
import { DetermineFirstPlayer, getFirstActivePlayerId } from "./first-active-player";
import { StartGame } from "./start-game";

/**
 * プレイヤー情報を受け取り、初期ゲームステートを生成する
 * @param players ゲーム参加プレイヤー
 * @param determineFirstPlayer 同一機動の際に先行プレイヤーを決定する関数
 * @returns 初期ゲームステート
 */
export function startGame(
  players: [Player, Player],
  determineFirstPlayer: DetermineFirstPlayer,
): GameStateX<StartGame> {
  const playerStates = players.map((v) => createPlayerState(v));
  return {
    players: playerStates,
    activePlayerId: getFirstActivePlayerId(
      [playerStates[0], playerStates[1]],
      determineFirstPlayer,
    ),
    effect: { name: "StartGame" },
  };
}
