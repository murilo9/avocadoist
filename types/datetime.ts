/**
 * This lets we compare/sort tasks quickly with numeric operations,
 * but we'll need to normalize "date-only" ones to midnight in the local calendar.
 * Time-only defs are normalized to current date (somehow).
 */
export type DateTimeDef = {
  timestamp: number;
  hasTime: boolean;
  hasDate: boolean;
};
