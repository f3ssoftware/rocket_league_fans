import { HITBOXES, type Hitbox } from "@/data/types";

/** Length, width, and height in unreal units, from the published preset table. */
export const hitboxDimensions: Record<
  Hitbox,
  { length: number; width: number; height: number }
> = {
  octane: { length: 118.01, width: 84.2, height: 36.16 },
  dominus: { length: 127.93, width: 83.28, height: 31.3 },
  breakout: { length: 131.49, width: 80.52, height: 30.3 },
  hybrid: { length: 127.02, width: 82.19, height: 34.16 },
  plank: { length: 128.82, width: 84.67, height: 29.39 },
  merc: { length: 120.72, width: 76.71, height: 41.66 },
};

export function isHitbox(value: string): value is Hitbox {
  return (HITBOXES as readonly string[]).includes(value);
}
