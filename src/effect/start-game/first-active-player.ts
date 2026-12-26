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

/**
 * 同一機動だった場合に、先行プレイヤーを決定する関数
 * @param playerId1 1人目のプレイヤーID
 * @param playerId2 2人目のプレイヤーID
 * @returns 先行プレイヤーのID
 */
export type DetermineFirstPlayer = (playerId1: PlayerId, playerId2: PlayerId) => PlayerId;

/**
 * デフォルトの先行プレイヤー決定関数
 * @param playerId1 1人目のプレイヤーID
 * @param playerId2 2人目のプレイヤーID
 * @returns 先行プレイヤーのIDをランダムに決定
 */
export const defaultDetermineFirstPlayer: DetermineFirstPlayer = (playerId1, playerId2) =>
  Math.random() < 0.5 ? playerId1 : playerId2;

/**
 * 先行プレイヤーのIDを取得する
 * @param players ゲームに参加するプレイヤー
 * @param determineFirstPlayer
 * @returns
 */
export const getFirstActivePlayerId = (
  players: [PlayerState, PlayerState],
  determineFirstPlayer: DetermineFirstPlayer,
): PlayerId =>
  getFasterPlayerId(players[0], players[1]) ??
  determineFirstPlayer(players[0].playerId, players[1].playerId);
