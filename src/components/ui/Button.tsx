import { TouchableOpacity, ActivityIndicator, StyleSheet, ViewStyle, TextStyle, View, StyleProp } from 'react-native';
import { colors, spacing, radius, shadows, typography } from '../../theme';
import { Text } from './Text';

export interface ButtonProps {
  onPress: () => void;
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'text' | 'shopNow';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  onPress,
  title,
  variant = 'primary',
  size = 'large',
  loading = false,
  disabled = false,
  style,
  textStyle,
  icon,
}) => {
  const isShopNow = variant === 'shopNow';
  const isOutline = variant === 'outline';
  const isText = variant === 'text';
  const isSecondary = variant === 'secondary';

  const containerStyles: ViewStyle[] = [styles.base];
  const labelStyles: TextStyle[] = [];

  // Size Styling
  if (size === 'small') {
    containerStyles.push(styles.sizeSmall);
    labelStyles.push(styles.textSmall);
  } else if (size === 'medium') {
    containerStyles.push(styles.sizeMedium);
    labelStyles.push(styles.textMedium);
  } else {
    containerStyles.push(styles.sizeLarge);
    labelStyles.push(styles.textLarge);
  }

  // Variant Styling
  if (isShopNow) {
    containerStyles.push(styles.shopNow);
    labelStyles.push(styles.textShopNow);
  } else if (isOutline) {
    containerStyles.push(styles.outline);
    labelStyles.push(styles.textOutline);
  } else if (isText) {
    containerStyles.push(styles.textBtn);
    labelStyles.push(styles.textBtnLabel);
  } else if (isSecondary) {
    containerStyles.push(styles.secondary);
    labelStyles.push(styles.textSecondary);
  } else {
    containerStyles.push(styles.primary);
    labelStyles.push(styles.textPrimary);
  }

  // Disabled Style
  if (disabled || loading) {
    containerStyles.push(styles.disabled);
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      disabled={disabled || loading}
      style={[containerStyles, style]}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={isOutline || isText || isShopNow ? colors.primary.black : colors.primary.white}
        />
      ) : (
        <View style={styles.content}>
          <Text
            variant="bodyBold"
            style={[
              { color: isOutline || isText || isShopNow ? colors.primary.black : colors.primary.white },
              labelStyles,
              textStyle,
            ]}
          >
            {title}
          </Text>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginLeft: spacing.xs,
  },
  sizeSmall: {
    paddingVertical: spacing.xxs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.tab,
  },
  sizeMedium: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.button,
  },
  sizeLarge: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
  },
  primary: {
    backgroundColor: colors.primary.black,
    ...shadows.buttonShadow,
  },
  secondary: {
    backgroundColor: colors.neutrals.offWhite,
    borderWidth: 1,
    borderColor: colors.border.medium,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary.black,
  },
  textBtn: {
    backgroundColor: 'transparent',
  },
  shopNow: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary.black,
    borderRadius: radius.button,
    width: 173,
    height: 28,
  },
  textSmall: {
    fontSize: typography.sizes.captionSmall,
  },
  textMedium: {
    fontSize: typography.sizes.bodySmall,
  },
  textLarge: {
    fontSize: typography.sizes.body,
  },
  textPrimary: {
    color: colors.primary.white,
  },
  textSecondary: {
    color: colors.primary.black,
  },
  textOutline: {
    color: colors.primary.black,
  },
  textBtnLabel: {
    color: colors.primary.black,
    textDecorationLine: 'underline',
  },
  textShopNow: {
    color: colors.primary.black,
    fontWeight: typography.weights.bold,
  },
  disabled: {
    opacity: 0.5,
  },
});
