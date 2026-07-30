import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable, StyleProp } from 'react-native';
import { colors, radius, shadows, spacing } from '../../theme';

export interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  shadow?: boolean;
  padding?: keyof typeof spacing;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  onPress,
  shadow = false,
  padding = 'md',
}) => {
  const cardStyle: any[] = [
    styles.card,
    { padding: spacing[padding] },
    shadow ? styles.shadow : null,
  ];

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={({ pressed }) => [cardStyle, style, pressed && styles.pressed]}>
        {children}
      </Pressable>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.primary,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  shadow: {
    ...shadows.reviewCard,
  },
  pressed: {
    opacity: 0.9,
  },
});
