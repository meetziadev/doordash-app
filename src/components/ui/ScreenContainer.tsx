import React from 'react';
import { ScrollView, StyleSheet, ViewStyle, ScrollViewProps } from 'react-native';
import { colors, spacing } from '../../theme';

export interface ScreenContainerProps extends ScrollViewProps {
  children: React.ReactNode;
  style?: ViewStyle;
  contentContainerStyle?: ViewStyle;
  scrollable?: boolean;
}

export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  style,
  contentContainerStyle,
  scrollable = true,
  ...props
}) => {
  if (!scrollable) {
    return (
      <ScrollView
        scrollEnabled={false}
        style={[styles.container, style]}
        contentContainerStyle={[styles.contentContainerNonScrollable, contentContainerStyle]}
        {...props}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <ScrollView
      style={[styles.container, style]}
      contentContainerStyle={[styles.contentContainerScrollable, contentContainerStyle]}
      showsVerticalScrollIndicator={false}
      {...props}
    >
      {children}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  contentContainerScrollable: {
    flexGrow: 1,
  },
  contentContainerNonScrollable: {
    flex: 1,
  },
});
