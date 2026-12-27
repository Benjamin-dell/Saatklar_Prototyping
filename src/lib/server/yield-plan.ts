import { db } from './db';
import type { YieldRange } from '#lib/yield-estimates.ts';

export type YieldLine = {
  id: string; name: string; quantity: number; unit: 'area' | 'plant'; range: YieldRange;
};

export const plans = db.collection<{ _id: string; lines: YieldLine[] }>('yieldPlans');
