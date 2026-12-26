import { PlayerId } from "../../player/player";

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
