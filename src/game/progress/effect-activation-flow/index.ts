import { BurstCommand } from "../../../command/burst";
import { PilotSkillCommand } from "../../../command/pilot-skill";
import { inputCommand } from "../../../effect/input-command";
import { Burst } from "../../../player/burst";
import { PilotSkill } from "../../../player/pilot/pilot-skill";
import { GameState } from "../../../state/game-state";
import { PlayerState } from "../../../state/player-state";
import { PlayerCommand, PlayerCommandX } from "../../command/player-command";
import { activateEffectOrNot } from "./activate-effect-or-not";
import { sortCommandByAttackerFirst } from "./sort-command-by-attacker-first";

/**
 * プレイヤーが発動する効果を取得する
 * @param player プレイヤー
 * @param command 選択したコマンド
 * @returns 発動する効果
 */
const getActivateEffect = (
  player: PlayerState,
  command: PlayerCommandX<BurstCommand | PilotSkillCommand>,
): Burst | PilotSkill =>
  command.command.type === "BURST_COMMAND"
    ? player.armdozer.burst
    : player.pilot.skill;

/**
 * 攻撃ターンでも後から効果を発動するべきか否かを判定する
 * @param effect 攻撃側が発動する効果
 * @returns 判定結果、trueで後から効果を発動する
 */
const shouldActivateLast = (effect: Burst | PilotSkill) =>
  effect.type === "EffectClear";

/**
 * 効果発動フロー
 * 現状ではバースト、パイロットスキルを想定している
 * @param lastState 最後の状態
 * @param commands コマンド
 * @returns 更新されたゲームの状態
 */
export function effectActivationFlow(
  lastState: GameState,
  commands: [PlayerCommand, PlayerCommand],
): GameState[] {
  const orderedCommands = sortCommandByAttackerFirst(commands, lastState);
  const initial = { state: lastState, history: [] };
  const stateActivatedEffect = orderedCommands.reduce(
    (ac: { state: GameState; history: GameState[] }, command) => {
      const done = activateEffectOrNot(ac.state, command);
      const state = done ?? ac.state;
      const history = done ? [...ac.history, done] : ac.history;
      return { state, history };
    },
    initial,
  );

  return [
    ...stateActivatedEffect.history,
    inputCommand({
      lastState: stateActivatedEffect.state,
      noChoices: commands.filter((c) => c.command.type === "BATTERY_COMMAND"),
    }),
  ];
}
