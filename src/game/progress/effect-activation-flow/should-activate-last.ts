import { Burst } from "../../../player/burst";
import { PilotSkill } from "../../../player/pilot/pilot-skill";

/**
 * 攻撃ターンでも後から効果を発動するべきか否かを判定する
 * @param effect 攻撃側が発動する効果
 * @returns 判定結果、trueで後から効果を発動する
 */
export const shouldActivateLast = (effect: Burst | PilotSkill) =>
  effect.type === "EffectClear";
