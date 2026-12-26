import { PlayerId } from "../../player/player";
import { PlayerState } from "../../state/player-state";

/**
 * 機動が高いプレイヤーを取得する
 * @param player1 1人目プレイヤーの状態
 * @param player2 2人目プレイヤーの状態
 * @returns 機動が高いプレイヤーのID、機動が一致した場合はnull
 */
export function getFasterPlayerId(player1: PlayerState, player2: PlayerState): PlayerId | null {
  if (player1.armdozer.speed === player2.armdozer.speed) {
    return null;
  }

  const isPlayer1Faster = player2.armdozer.speed < player1.armdozer.speed;
  return isPlayer1Faster ? player1.playerId : player2.playerId;
}
