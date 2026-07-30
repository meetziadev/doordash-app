import { TextStyle } from 'react-native';

export const typography = {
  families: {
    serif: 'Adamina',
    sans: 'Arial',
    sansSecondary: 'Satoshi',
    system: 'SF UI Text',
  },
  sizes: {
    micro: 9,
    tiny: 10,
    captionSmall: 11,
    caption: 12,
    bodySmall: 13,
    bodyMedium: 14,
    body: 15,
    subtitleSmall: 16,
    subtitle: 18,
    title: 20,
  },
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  lineHeights: {
    tiny: 14,
    caption: 16,
    body: 20,
    title: 24,
    heading: 28,
  },
} as const;

export type TypographyType = typeof typography;

export const fontStyles = {
  statusBarTime: {
    fontFamily: typography.families.system,
    fontWeight: typography.weights.semibold,
    fontSize: typography.sizes.title,
    lineHeight: typography.lineHeights.title,
    letterSpacing: -0.0333,
  } as TextStyle,
  
  headerTitle: {
    fontFamily: typography.families.serif,
    fontWeight: typography.weights.regular,
    fontSize: typography.sizes.title,
    lineHeight: typography.lineHeights.title,
  } as TextStyle,
  
  sectionTitle: {
    fontFamily: typography.families.serif,
    fontWeight: typography.weights.regular,
    fontSize: typography.sizes.subtitleSmall,
  } as TextStyle,
  
  bodyRegular: {
    fontFamily: typography.families.sans,
    fontWeight: typography.weights.regular,
    fontSize: typography.sizes.body,
    lineHeight: typography.lineHeights.body,
  } as TextStyle,
  
  bodyBold: {
    fontFamily: typography.families.sans,
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.body,
    lineHeight: typography.lineHeights.body,
  } as TextStyle,
  
  bodySmall: {
    fontFamily: typography.families.sans,
    fontWeight: typography.weights.regular,
    fontSize: typography.sizes.bodySmall,
  } as TextStyle,

  bodySmallBold: {
    fontFamily: typography.families.sans,
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.bodySmall,
  } as TextStyle,

  captionSmall: {
    fontFamily: typography.families.sansSecondary,
    fontWeight: typography.weights.regular,
    fontSize: typography.sizes.captionSmall,
  } as TextStyle,

  ratingScore: {
    fontFamily: typography.families.sansSecondary,
    fontWeight: typography.weights.regular,
    fontSize: typography.sizes.tiny,
  } as TextStyle,
};
