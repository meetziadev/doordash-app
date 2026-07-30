export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  
  // Semantic layout spacing tokens from the design spec
  layoutMargin: 16,
  itemGapSmall: 8,
  itemGapMedium: 12,
  sectionGap: 24,
  gridGap: 16,
} as const;

export type SpacingType = typeof spacing;
