import { StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '../theme';

export const globalStyles = StyleSheet.create({
  // Flex Utilities
  flex1: {
    flex: 1,
  } as ViewStyle,
  
  flexGrow: {
    flexGrow: 1,
  } as ViewStyle,

  // Alignment Utilities
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  column: {
    flexDirection: 'column',
  } as ViewStyle,

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  rowAround: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  } as ViewStyle,

  // Screen Containers
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  } as ViewStyle,

  containerSecondary: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  } as ViewStyle,

  safeAreaContainer: {
    flex: 1,
    backgroundColor: colors.background.primary,
  } as ViewStyle,

  contentContainer: {
    padding: spacing.md,
  } as ViewStyle,

  absoluteFill: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  } as ViewStyle,

  divider: {
    height: 1,
    backgroundColor: colors.border.light,
    width: '100%',
  } as ViewStyle,
});

export type GlobalStylesType = typeof globalStyles;
