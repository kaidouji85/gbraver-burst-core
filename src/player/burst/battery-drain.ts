import * as z from "zod";

import {
  ActivateEffectLast,
  ActivateEffectLastSchema,
} from "../activate-effect-last";
import {
  BurstRecoverBattery,
  BurstRecoverBatterySchema,
} from "./burst-recover-battery";

/** バッテリードレイン */
export type BatteryDrain = BurstRecoverBattery &
  ActivateEffectLast &
  Readonly<{
    type: "BatteryDrain";
    /** 相手のバッテリードレイン量、-2などマイナスで指定する */
    batteryDecrease: number;
  }>;

/** BatteryDrain zodスキーマ */
export const BatteryDrainSchema = BurstRecoverBatterySchema.extend(
  ActivateEffectLastSchema.shape,
).extend({
  type: z.literal("BatteryDrain"),
  batteryDecrease: z.number(),
});
