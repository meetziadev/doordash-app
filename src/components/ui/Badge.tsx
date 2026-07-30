import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius, spacing } from '../../theme';
import { Text } from './Text';

export interface BadgeProps {
  count?: number;
  text?: string;
  style?: ViewStyle;
  variant?: 'primary' | 'success' | 'error';
}

export const Badge: React.FC<BadgeProps> = ({
  count,
  text,
  style,
  variant = 'error',
}) => {
  const displayVal = text || (count !== undefined && count > 99 ? '99+' : count);
  const isDot = displayVal === undefined;

  const badgeStyle: ViewStyle[] = [
    styles.badge,
    isDot ? styles.dot : styles.standard,
    variant === 'primary' ? styles.primary : variant === 'success' ? styles.success : styles.error,
  ];

  return (
    <View style={[badgeStyle, style]}>
      {!isDot && (
        <Text variant="captionSmall" color={colors.primary.white} style={styles.text}>
          {displayVal}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
  },
  standard: {
    minWidth: 16,
    height: 16,
    borderRadius: radius.tab,
    paddingHorizontal: spacing.xxs,
  },
  primary: {
    backgroundColor: colors.primary.black,
  },
  success: {
    backgroundColor: colors.accents.green,
  },
  error: {
    backgroundColor: colors.accents.red,
  },
  text: {
    fontSize: 8,
    lineHeight: 10,
    textAlign: 'center',
    fontWeight: '700',
  },
});
