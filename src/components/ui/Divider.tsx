import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, spacing } from '../../theme';

export interface DividerProps {
  style?: ViewStyle;
  vertical?: boolean;
  margin?: keyof typeof spacing;
}

export const Divider: React.FC<DividerProps> = ({
  style,
  vertical = false,
  margin = 'none',
}) => {
  const marginSize = spacing[margin];

  const dividerStyle = [
    vertical ? styles.vertical : styles.horizontal,
    !vertical && { marginVertical: marginSize },
    vertical && { marginHorizontal: marginSize },
    style,
  ];

  return <View style={dividerStyle} />;
};

const styles = StyleSheet.create({
  horizontal: {
    height: 1,
    backgroundColor: colors.border.light,
    width: '100%',
  },
  vertical: {
    width: 1,
    height: '100%',
    backgroundColor: colors.border.light,
  },
});
