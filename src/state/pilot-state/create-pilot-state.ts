import { PilotState } from ".";
import { Pilot } from "../../player/pilot";

/**
 * パイロットステートを生成する
 * @param origin パイロット情報
 * @returns 生成結果
 */
export function createPilotState(origin: Pilot): PilotState {
  return { ...origin, enableSkill: true };
}
