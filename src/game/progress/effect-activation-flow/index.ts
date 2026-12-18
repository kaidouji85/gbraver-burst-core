import { inputCommand } from "../../../effect/input-command";
import { GameState } from "../../../state/game-state";
import { PlayerCommand } from "../../command/player-command";
import { activateEffectOrNot } from "./activate-effect-or-not";
import { sortCommandByAttackerFirst } from "./sort-command-by-attacker-first";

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
