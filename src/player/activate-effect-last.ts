import { z } from "zod";

/** 効果を最後に発動するか */
export type ActivateEffectLast = Readonly<{
  /** 自分ターンでも効果を最後に発動するか否か、trueで最後に発動する */
  shouldActivateEffectLast: boolean;
}>;

/** ActivateEffectLast zodスキーマ */
export const ActivateEffectLastSchema = z.object({
  shouldActivateEffectLast: z.boolean(),
});
