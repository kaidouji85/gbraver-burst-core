import type { PlayerId } from "../../player/player";
import type { PlayerState } from "../../state/player-state";

/**
 * 先行ターンのプレイヤーを判定する
 * @param player1 1人目プレイヤーの状態
 * @param player2 2人目プレイヤーの状態
 * @param firstActivePlayerIdBySameSpeed 機動が同じ場合の先行プレイヤーID
 * @returns 先行プレイヤーのID
 */
export function getFirstTurnPlayer(
  player1: PlayerState,
  player2: PlayerState,
  firstActivePlayerIdBySameSpeed: PlayerId,
): PlayerId {
  if (player1.armdozer.speed === player2.armdozer.speed) {
    return firstActivePlayerIdBySameSpeed;
  }

  const isPlayer1Faster = player2.armdozer.speed < player1.armdozer.speed;
  return isPlayer1Faster ? player1.playerId : player2.playerId;
}
