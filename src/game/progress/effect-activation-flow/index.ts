import { Command } from "../../../command/command";
import { inputCommand } from "../../../effect/input-command";
import { Burst } from "../../../player/burst";
import { PilotSkill } from "../../../player/pilot/pilot-skill";
import { GameState } from "../../../state/game-state";
import { PlayerState } from "../../../state/player-state";
import { PlayerCommand } from "../../command/player-command";
import { activateEffectOrNot } from "./activate-effect-or-not";

/**
 * 選択したコマンドに応じた発動するべき効果を取得する
 * @param player プレイヤーステート
 * @param command 選択したコマンド
 * @returns 発動する効果、効果発動がないコマンドの場合はnullを返す
 */
const getActivateEffect = (
  player: PlayerState,
  command: Command,
): Burst | PilotSkill | null => {
  switch (command.type) {
    case "BURST_COMMAND":
      return player.armdozer.burst;
    case "PILOT_SKILL_COMMAND":
      return player.pilot.skill;
    default:
      return null;
  }
};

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
 * @param commands ゲームに参加しているプレイヤーが入力したコマンド
 * @returns 更新されたゲームの状態
 */
export function effectActivationFlow(
  lastState: GameState,
  commands: [PlayerCommand, PlayerCommand],
): GameState[] {
  const attacker = lastState.players.find(
    (v) => v.playerId === lastState.activePlayerId,
  );
  const attackerCommand = commands.find(
    (v) => v.playerId === lastState.activePlayerId,
  );
  const defenderCommand = commands.find(
    (v) => v.playerId !== lastState.activePlayerId,
  );
  if (!attacker || !attackerCommand || !defenderCommand) {
    throw new Error("invalid state history or commands");
  }

  const attackerEffect = getActivateEffect(attacker, attackerCommand.command);
  const attackerFirstCommands = [attackerCommand, defenderCommand];
  const orderedCommands =
    attackerEffect && shouldActivateLast(attackerEffect)
      ? attackerFirstCommands
      : attackerFirstCommands.toReversed();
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
