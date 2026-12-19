import { inputCommand } from "../../../effect/input-command";
import { GameState } from "../../../state/game-state";
import { PlayerCommand } from "../../command/player-command";
import { activateEffectOrNot } from "./activate-effect-or-not";
import { getActivateEffect } from "./get-activate-effect";
import { shouldActivateLast } from "./should-activate-last";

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
      ? attackerFirstCommands.toReversed()
      : attackerFirstCommands;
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
