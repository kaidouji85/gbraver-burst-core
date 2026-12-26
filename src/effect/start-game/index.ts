import { Player, PlayerId } from "../../player/player";
import { GameStateX } from "../../state/game-state";
import { createPlayerState } from "../../state/player-state/create-player-state";
import { getFirstTurnPlayer } from "./first-turn-payer";
import { StartGame } from "./start-game";

/**
 * 機動が同じだった場合に、どちらのプレイヤーが先行になるのかを判定する関数
 * @param playerIds 先行を判定する2人のプレイヤーID
 * @returns 先行になるプレイヤーID
 */
export type GetFirstActivePlayerBySameSpeed = (playerIds: [PlayerId, PlayerId]) => PlayerId;

/** デフォルトの同一機動時の先行プレイヤー決定関数 */
const defaultGetFirstActivePlayer: GetFirstActivePlayerBySameSpeed = ([playerIdA, playerIdB]) =>
  Math.random() < 0.5 ? playerIdA : playerIdB;

/**
 * プレイヤー情報を受け取り、初期ゲームステートを生成する
 * @param players ゲーム参加プレイヤー
 * @param getFirstActivePlayerBySameSpeed 機動が同じ場合に先行プレイヤーを決定する関数
 * @returns 初期ゲームステート
 */
export function startGame(
  players: [Player, Player],
  getFirstActivePlayerBySameSpeed: GetFirstActivePlayerBySameSpeed = defaultGetFirstActivePlayer,
): GameStateX<StartGame> {
  const playerStates = players.map((v) => createPlayerState(v));
  const firstActivePlayerIdBySameSpeed = getFirstActivePlayerBySameSpeed([
    playerStates[0].playerId,
    playerStates[1].playerId,
  ]);
  return {
    players: playerStates,
    activePlayerId: getFirstTurnPlayer(
      playerStates[0],
      playerStates[1],
      firstActivePlayerIdBySameSpeed,
    ),
    effect: {
      name: "StartGame",
    },
  };
}
