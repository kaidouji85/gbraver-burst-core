import { Command } from "../../../command/command";
import { Burst } from "../../../player/burst";
import { PilotSkill } from "../../../player/pilot/pilot-skill";
import { PlayerState } from "../../../state/player-state";

/**
 * 選択したコマンドに応じた発動するべき効果を取得する
 * @param player プレイヤーステート
 * @param command 選択したコマンド
 * @returns 発動する効果、効果発動がないコマンドの場合はnullを返す
 */
export const getActivateEffect = (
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
