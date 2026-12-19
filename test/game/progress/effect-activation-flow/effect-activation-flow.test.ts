import { BatteryCommand } from "../../../../src/command/battery";
import { BurstCommand } from "../../../../src/command/burst";
import { PilotSkillCommand } from "../../../../src/command/pilot-skill";
import { EMPTY_GAME_STATE } from "../../../../src/empty/game-state";
import { EMPTY_PLAYER_STATE } from "../../../../src/empty/player";
import { PlayerCommand } from "../../../../src/game/command/player-command";
import { effectActivationFlow } from "../../../../src/game/progress/effect-activation-flow";
import { Burst } from "../../../../src/player/burst";
import { PlayerId } from "../../../../src/player/player";
import { GameState } from "../../../../src/state/game-state";
import { PlayerState } from "../../../../src/state/player-state";

/**
 * テストプレイヤーを生成する
 * @param playerId プレイヤーID
 * @param burst バースト
 */
const createPlayer = (
  playerId: PlayerId,
  burst: Burst = {
    type: "RecoverBattery",
    recoverBattery: 5,
    turnStartBatteryCorrect: 1,
  },
): PlayerState => ({
  ...EMPTY_PLAYER_STATE,
  playerId,
  armdozer: {
    ...EMPTY_PLAYER_STATE.armdozer,
    burst,
  },
});

/** バッテリーコマンド */
const BATTERY_COMMAND: BatteryCommand = {
  type: "BATTERY_COMMAND",
  battery: 1,
};

/** バーストコマンド */
const BURST_COMMAND: BurstCommand = {
  type: "BURST_COMMAND",
};

/** パイロットスキルコマンド */
const PILOT_SKILL_COMMAND: PilotSkillCommand = {
  type: "PILOT_SKILL_COMMAND",
};

/** 攻撃側でも最後に効果が適用されるバースト */
const SHOULD_ACTIVATE_LAST_BURST: Burst = {
  type: "EffectClear",
  recoverBattery: 2,
};

test("攻撃側だけが効果発動した場合、防御側は何もせずにフローが進む", () => {
  const attacker = createPlayer("attacker");
  const defender = createPlayer("defender");
  const state: GameState = {
    ...EMPTY_GAME_STATE,
    players: [defender, attacker],
    activePlayerId: attacker.playerId,
  };
  const commands: [PlayerCommand, PlayerCommand] = [
    { playerId: attacker.playerId, command: BURST_COMMAND },
    { playerId: defender.playerId, command: BATTERY_COMMAND },
  ];
  const result = effectActivationFlow(state, commands);
  expect(result).toMatchSnapshot();
});

test("防御側だけが効果発動した場合、攻撃側はなにもせずにフローが進む", () => {
  const attacker = createPlayer("attacker");
  const defender = createPlayer("defender");
  const state: GameState = {
    ...EMPTY_GAME_STATE,
    players: [defender, attacker],
    activePlayerId: attacker.playerId,
  };
  const commands: [PlayerCommand, PlayerCommand] = [
    { playerId: attacker.playerId, command: BATTERY_COMMAND },
    { playerId: defender.playerId, command: PILOT_SKILL_COMMAND },
  ];
  const result = effectActivationFlow(state, commands);
  expect(result).toMatchSnapshot();
});

test("攻撃側、防御側の両方で効果を発動した場合、攻撃、防御の順番で効果を適用する", () => {
  const attacker = createPlayer("attacker");
  const defender = createPlayer("defender");
  const state: GameState = {
    ...EMPTY_GAME_STATE,
    players: [defender, attacker],
    activePlayerId: attacker.playerId,
  };
  const commands: [PlayerCommand, PlayerCommand] = [
    { playerId: attacker.playerId, command: BURST_COMMAND },
    { playerId: defender.playerId, command: PILOT_SKILL_COMMAND },
  ];
  const result = effectActivationFlow(state, commands);
  expect(result).toMatchSnapshot();
});

test("攻撃側、防御側の両方で効果を発動しても、攻撃側が最後に効果適用されるバーストの場合は、防御→攻撃の順で効果を適用する", () => {
  const attacker = createPlayer("attacker", SHOULD_ACTIVATE_LAST_BURST);
  const defender = createPlayer("defender");
  const state: GameState = {
    ...EMPTY_GAME_STATE,
    players: [defender, attacker],
    activePlayerId: attacker.playerId,
  };
  const commands: [PlayerCommand, PlayerCommand] = [
    { playerId: attacker.playerId, command: BURST_COMMAND },
    { playerId: defender.playerId, command: PILOT_SKILL_COMMAND },
  ];
  const result = effectActivationFlow(state, commands);
  expect(result).toMatchSnapshot();
});

test("攻撃側、防御側の両方で効果を発動し、攻撃側・防御側が最後に効果適用されるバーストの場合は、防御→攻撃の順で効果を適用する", () => {
  const attacker = createPlayer("attacker", SHOULD_ACTIVATE_LAST_BURST);
  const defender = createPlayer("defender", SHOULD_ACTIVATE_LAST_BURST);
  const state: GameState = {
    ...EMPTY_GAME_STATE,
    players: [defender, attacker],
    activePlayerId: attacker.playerId,
  };
  const commands: [PlayerCommand, PlayerCommand] = [
    { playerId: attacker.playerId, command: BURST_COMMAND },
    { playerId: defender.playerId, command: PILOT_SKILL_COMMAND },
  ];
  const result = effectActivationFlow(state, commands);
  expect(result).toMatchSnapshot();
});
