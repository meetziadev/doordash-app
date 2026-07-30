import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { colors, spacing, radius, typography } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Header, Input, Button, Text } from '../../components/ui';
import { ChevronLeftThinIcon } from '../../assets/images/icons/svgIcons';

export default function CheckoutScreen() {
  // Form values state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [province, setProvince] = useState('');
  const [postalCode, setPostalCode] = useState('');

  // Choice options state
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');

  // Simple validation state
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handlePayNow = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!email.trim() || !email.includes('@')) newErrors.email = 'Valid email is required';
    if (!phone.trim()) newErrors.phone = 'Phone number is required';
    if (!address.trim()) newErrors.address = 'Street address is required';
    if (!city.trim()) newErrors.city = 'City is required';
    if (!province.trim()) newErrors.province = 'Province is required';
    if (!postalCode.trim()) newErrors.postalCode = 'Postal code is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Go to success order screen (replace so back button won't return to form)
    router.replace('/(tabs)/success');
  };

  return (
    <SafeAreaContainer>
      <Header
        title="Checkout"
        leftIcon={<ChevronLeftThinIcon size={15} color={colors.primary.black} />}
        onLeftPress={() => router.back()}
      />

      <ScreenContainer scrollable style={styles.screenContainer} contentContainerStyle={styles.content}>
        {/* Contact Information */}
        <View style={styles.section}>
          <Text variant="sectionTitle" color={colors.primary.black} style={styles.sectionTitle}>
            Contact Information
          </Text>
          <Input
            placeholder="Full Name"
            value={fullName}
            onChangeText={(t) => {
              setFullName(t);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
            }}
            error={errors.fullName}
          />
          <Input
            placeholder="Email Address"
            value={email}
            onChangeText={(t) => {
              setEmail(t);
              if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
            }}
            error={errors.email}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Input
            placeholder="Phone Number"
            value={phone}
            onChangeText={(t) => {
              setPhone(t);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
            }}
            error={errors.phone}
            keyboardType="phone-pad"
          />
        </View>

        {/* Shipping Address */}
        <View style={styles.section}>
          <Text variant="sectionTitle" color={colors.primary.black} style={styles.sectionTitle}>
            Shipping Address
          </Text>
          <Input
            placeholder="Street Address"
            value={address}
            onChangeText={(t) => {
              setAddress(t);
              if (errors.address) setErrors((prev) => ({ ...prev, address: '' }));
            }}
            error={errors.address}
          />
          <View style={styles.rowInputs}>
            <View style={{ flex: 1, marginRight: spacing.xs }}>
              <Input
                placeholder="City"
                value={city}
                onChangeText={(t) => {
                  setCity(t);
                  if (errors.city) setErrors((prev) => ({ ...prev, city: '' }));
                }}
                error={errors.city}
              />
            </View>
            <View style={{ flex: 1, marginLeft: spacing.xs }}>
              <Input
                placeholder="Province"
                value={province}
                onChangeText={(t) => {
                  setProvince(t);
                  if (errors.province) setErrors((prev) => ({ ...prev, province: '' }));
                }}
                error={errors.province}
              />
            </View>
          </View>
          <Input
            placeholder="Postal Code"
            value={postalCode}
            onChangeText={(t) => {
              setPostalCode(t);
              if (errors.postalCode) setErrors((prev) => ({ ...prev, postalCode: '' }));
            }}
            error={errors.postalCode}
            keyboardType="numeric"
          />
        </View>

        {/* Delivery Method */}
        <View style={styles.section}>
          <Text variant="sectionTitle" color={colors.primary.black} style={styles.sectionTitle}>
            Delivery Method
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setDeliveryMethod('standard')}
            style={styles.optionRow}
          >
            <View style={styles.checkboxContainer}>
              <View style={[styles.checkboxOutline, deliveryMethod === 'standard' && styles.checkboxActive]} />
            </View>
            <View style={styles.optionLabel}>
              <Text variant="bodyBold" color={colors.primary.black} style={styles.optionText}>
                Standard Delivery (3-5 days)
              </Text>
              <Text variant="captionSmall" color={colors.transparency.bodyText}>
                Free shipping on all items
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text variant="sectionTitle" color={colors.primary.black} style={styles.sectionTitle}>
            Payment Method
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setPaymentMethod('card')}
            style={styles.optionRow}
          >
            <View style={styles.checkboxContainer}>
              <View style={[styles.checkboxOutline, paymentMethod === 'card' && styles.checkboxActive]} />
            </View>
            <View style={styles.optionLabel}>
              <Text variant="bodyBold" color={colors.primary.black} style={styles.optionText}>
                Credit / Debit Card
              </Text>
              <Text variant="captionSmall" color={colors.transparency.bodyText}>
                Visa, MasterCard, Amex
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Submit Action CTA */}
        <Button
          title="Pay Now"
          onPress={handlePayNow}
          style={styles.payBtn}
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
    paddingBottom: spacing.xxl,
  },
  section: {
    marginTop: spacing.md,
  },
  sectionTitle: {
    marginBottom: spacing.md,
    fontFamily: typography.families.sans,
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  rowInputs: {
    flexDirection: 'row',
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: radius.input,
    backgroundColor: colors.background.primary,
    marginBottom: spacing.xs,
  },
  checkboxContainer: {
    width: 20,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  checkboxOutline: {
    width: 14,
    height: 14,
    borderRadius: radius.circle,
    borderWidth: 1,
    borderColor: colors.border.medium,
  },
  checkboxActive: {
    backgroundColor: colors.primary.black,
    borderColor: colors.primary.black,
  },
  optionLabel: {
    flex: 1,
    marginLeft: spacing.xs,
  },
  optionText: {
    fontSize: 8,
    lineHeight: 12,
  },
  payBtn: {
    marginTop: spacing.xl,
    width: '100%',
  },
});
