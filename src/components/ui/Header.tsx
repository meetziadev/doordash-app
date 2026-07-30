import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
import { colors, spacing, typography, shadows } from '../../theme';
import { Text } from './Text';

export interface HeaderProps {
  title: string;
  leftIcon?: React.ReactNode;
  onLeftPress?: () => void;
  rightIcon?: React.ReactNode;
  onRightPress?: () => void;
  style?: ViewStyle;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  leftIcon,
  onLeftPress,
  rightIcon,
  onRightPress,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.left}>
        {leftIcon && (
          <Pressable onPress={onLeftPress} style={styles.iconButton}>
            {leftIcon}
          </Pressable>
        )}
      </View>
      <View style={styles.titleWrapper}>
        <Text variant="headerTitle" style={styles.title}>
          {title}
        </Text>
      </View>
      <View style={styles.right}>
        {rightIcon && (
          <Pressable onPress={onRightPress} style={styles.iconButton}>
            {rightIcon}
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.layoutMargin,
    ...shadows.floatingHeader,
  },
  left: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  titleWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.primary.black,
    textAlign: 'center',
  },
  right: {
    width: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  iconButton: {
    padding: spacing.xs,
  },
});
