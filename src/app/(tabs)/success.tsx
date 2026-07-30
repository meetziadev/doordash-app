import React from 'react';
import { View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { colors, spacing, radius, typography } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Button, Text } from '../../components/ui';
import { SuccessCheckIcon } from '../../assets/images/icons/svgIcons';

export default function SuccessScreen() {
  const handleContinueShopping = () => {
    // Navigate back to home screen and clear checkout stack
    router.replace('/(tabs)' as any);
  };

  return (
    <SafeAreaContainer>
      <ScreenContainer scrollable={false} style={styles.screenContainer} contentContainerStyle={styles.content}>
        <View style={styles.successWrapper}>
          {/* Visual success check icon */}
          <SuccessCheckIcon size={70} color={colors.accents.green} />

          <Text variant="headerTitle" color={colors.primary.black} style={styles.title}>
            Order Placed Successfully
          </Text>

          <Text variant="bodySmallBold" color={colors.accents.darkBrown} style={styles.orderNumber}>
            Order Number: #ZARA-785412
          </Text>

          <Text variant="bodyRegular" align="center" color={colors.transparency.bodyText} style={styles.description}>
            Your order has been placed successfully and will be processed soon. You will receive an email confirmation with tracking details once your package ships.
          </Text>

          <View style={styles.timelineBox}>
            <Text variant="captionSmall" color={colors.primary.black} style={styles.timelineLabel}>
              Estimated Delivery: 3-5 Working Days
            </Text>
          </View>
        </View>

        {/* Continue Shopping button at the bottom */}
        <Button
          title="Continue Shopping"
          onPress={handleContinueShopping}
          style={styles.continueBtn}
        />
      </ScreenContainer>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    backgroundColor: colors.background.primary,
  },
  content: {
    paddingHorizontal: spacing.layoutMargin,
    paddingVertical: spacing.xxl,
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  successWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingTop: 40,
  },
  title: {
    marginTop: spacing.xl,
    textAlign: 'center',
    fontSize: 15,
  },
  orderNumber: {
    marginTop: spacing.sm,
    fontSize: 10,
    letterSpacing: 0.5,
  },
  description: {
    marginTop: spacing.md,
    fontSize: 8,
    lineHeight: 14,
    paddingHorizontal: spacing.md,
  },
  timelineBox: {
    marginTop: spacing.xl,
    backgroundColor: colors.neutrals.offWhite,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.tab,
    borderWidth: 1,
    borderColor: colors.border.light,
  },
  timelineLabel: {
    fontSize: 8,
    fontWeight: '700',
  },
  continueBtn: {
    width: '100%',
  },
});
