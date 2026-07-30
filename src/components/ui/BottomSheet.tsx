import React from 'react';
import { Modal as RNModal, View, StyleSheet, Pressable, ViewStyle } from 'react-native';
import { colors, spacing, radius, shadows } from '../../theme';

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  contentStyle?: ViewStyle;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  visible,
  onClose,
  children,
  contentStyle,
}) => {
  return (
    <RNModal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <View style={styles.flexEnd}>
          <Pressable style={[styles.content, contentStyle]}>
            <View style={styles.handle} />
            {children}
          </Pressable>
        </View>
      </Pressable>
    </RNModal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  flexEnd: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: colors.background.primary,
    borderTopLeftRadius: radius.screen,
    borderTopRightRadius: radius.screen,
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    width: '100%',
    ...shadows.floatingHeader,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border.medium,
    borderRadius: radius.badge,
    alignSelf: 'center',
    marginBottom: spacing.md,
  },
});
