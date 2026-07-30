export const opacity = {
  none: 0,
  divider: 0.12,
  border: 0.2,
  placeholder: 0.45,
  secondaryText: 0.6,
  semiDark: 0.7,
  high: 0.92,
  solid: 1,
} as const;

export type OpacityType = typeof opacity;
