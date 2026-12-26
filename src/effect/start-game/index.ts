import { Player } from "../../player/player";
import { GameStateX } from "../../state/game-state";
import { createPlayerState } from "../../state/player-state/create-player-state";
import { DetermineFirstPlayer } from "./determin-first-player";
import { getFasterPlayerId } from "./get-faster-player-id";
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
  const activePlayerId =
    getFasterPlayerId(playerStates[0], playerStates[1]) ??
    determineFirstPlayer(playerStates[0].playerId, playerStates[1].playerId);
  return {
    players: playerStates,
    activePlayerId,
    effect: { name: "StartGame" },
  };
}
