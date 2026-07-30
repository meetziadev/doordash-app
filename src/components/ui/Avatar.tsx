import React from 'react';
import { View, Image, StyleSheet, ViewStyle, ImageSourcePropType, StyleProp, ImageStyle } from 'react-native';
import { colors, radius, sizes } from '../../theme';
import { Text } from './Text';

export interface AvatarProps {
  source?: ImageSourcePropType;
  name?: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
}

export const Avatar: React.FC<AvatarProps> = ({
  source,
  name,
  size = sizes.avatarSize,
  style,
}) => {
  const containerStyle: ViewStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
  };

  if (source) {
    return (
      <Image
        source={source}
        style={[containerStyle as ImageStyle, style as ImageStyle]}
      />
    );
  }

  // Placeholder fallback with initials
  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'U';

  return (
    <View style={[styles.placeholder, containerStyle, style]}>
      <Text variant="bodyBold" color={colors.primary.black} style={styles.initialsText}>
        {initials}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  placeholder: {
    backgroundColor: colors.neutrals.offWhite,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  initialsText: {
    fontSize: 12,
  },
});
