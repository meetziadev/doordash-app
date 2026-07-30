export const radius = {
  none: 0,
  badge: 2,
  tab: 6,
  input: 7,
  button: 9,
  panel: 10,
  summary: 11,
  review: 18,
  card: 20,
  screen: 30,
  pill: 27,
  circle: 62,
  full: 9999,
} as const;

export type RadiusType = typeof radius;
