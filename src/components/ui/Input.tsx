import React from 'react';
import { View, TextInput as RNTextInput, StyleSheet, ViewStyle, TextStyle, TextInputProps } from 'react-native';
import { colors, spacing, radius, typography } from '../../theme';
import { Text } from './Text';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle,
  inputStyle,
  icon,
  ...props
}) => {
  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text variant="bodySmallBold" color={colors.neutrals.placeholderGray} style={styles.label}>
          {label}
        </Text>
      )}
      <View style={[styles.inputWrapper, error ? styles.inputWrapperError : null]}>
        {icon && <View style={styles.iconWrapper}>{icon}</View>}
        <RNTextInput
          style={[styles.input, inputStyle]}
          placeholderTextColor={colors.transparency.placeholder}
          {...props}
        />
      </View>
      {error && (
        <Text variant="captionSmall" color={colors.accents.red} style={styles.errorText}>
          {error}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
    width: '100%',
  },
  label: {
    marginBottom: spacing.xxs,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: radius.input,
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.md,
    height: 36,
  },
  inputWrapperError: {
    borderColor: colors.accents.red,
  },
  iconWrapper: {
    marginRight: spacing.xs,
  },
  input: {
    flex: 1,
    height: '100%',
    color: colors.primary.black,
    fontFamily: typography.families.sans,
    fontSize: typography.sizes.body,
  },
  errorText: {
    marginTop: spacing.xxs,
  },
});
