import { burst } from "../../../effect/burst";
import { pilotSkill } from "../../../effect/pilot-skill";
import { GameState } from "../../../state/game-state";
import { PlayerCommand } from "../../command/player-command";

/**
 * コマンドに応じて 効果発動 or 何もしない
 * 何もしない場合はnullを返す
 * @param state 最新のゲームステート
 * @param command コマンド
 * @returns 更新結果
 */
export function activateEffectOrNot(
  state: GameState,
  command: PlayerCommand,
): GameState | null {
  switch (command.command.type) {
    case "BURST_COMMAND":
      return burst(state, command.playerId);
    case "PILOT_SKILL_COMMAND":
      return pilotSkill(state, command.playerId);
    default:
      return null;
  }
}
