import { getFirstActivePlayerId } from "../../../src/effect/start-game/first-active-player";
import { EMPTY_ARMDOZER_STATE } from "../../../src/empty/armdozer";
import { EMPTY_PILOT_STATE } from "../../../src/empty/pilot";
import { PlayerState } from "../../../src/state/player-state";

/**
 * テストプレイヤーを生成するヘルパー関数
 * @param playerId プレイヤーID
 * @param speed 機動値
 * @returns テスト用プレイヤーオブジェクト
 */
const createPlayer = (playerId: string, speed: number): PlayerState => ({
  playerId,
  pilot: EMPTY_PILOT_STATE,
  armdozer: { ...EMPTY_ARMDOZER_STATE, speed },
});

test("機動力が高いプレイヤーが先行する（配列1番目のプレイヤーが先行）", () => {
  const player1 = createPlayer("player1", 2200);
  const player2 = createPlayer("player2", 2000);
  const dummyDetermine = () => "";
  expect(getFirstActivePlayerId([player1, player2], dummyDetermine)).toBe("player1");
});

test("機動力が高いプレイヤーが先行する（配列2番目のプレイヤーが先行）", () => {
  const player1 = createPlayer("player1", 2000);
  const player2 = createPlayer("player2", 2200);
  const dummyDetermine = () => "";
  expect(getFirstActivePlayerId([player1, player2], dummyDetermine)).toBe("player2");
});

test("機動力が同じ場合は、関数で決定される", () => {
  const player1 = createPlayer("player1", 2000);
  const player2 = createPlayer("player2", 2000);
  const dummyDetermine = () => "player2";
  expect(getFirstActivePlayerId([player1, player2], dummyDetermine)).toBe("player2");
});
