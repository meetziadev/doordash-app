import React from 'react';
import { Pressable, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, spacing, radius } from '../../theme';
import { Text } from './Text';

export interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle | ViewStyle[];
}

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  onPress,
  style,
}) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.selected : styles.unselected,
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text
        variant="bodySmallBold"
        color={selected ? colors.primary.white : colors.primary.black}
      >
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.md,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: radius.tab,
    borderWidth: 1,
    marginRight: spacing.xs,
  },
  selected: {
    backgroundColor: colors.primary.black,
    borderColor: colors.primary.black,
  },
  unselected: {
    backgroundColor: colors.background.primary,
    borderColor: colors.border.medium,
  },
  pressed: {
    opacity: 0.8,
  },
});
