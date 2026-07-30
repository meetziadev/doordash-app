import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { router } from 'expo-router';
import { colors, spacing, radius, typography } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Header, Input, Card, Button, Divider, Text, SearchBar } from '../../components/ui';
import { ChevronLeftThinIcon, TrashIcon, PromoIcon, SuccessCheckIcon, SearchIcon, BellIcon, OrderTicketIcon, CalendarIcon, TruckIcon } from '../../assets/images/icons/svgIcons';
import { cartStore } from '../../utils/cartStore';

interface CartItem {
  id: string;
  title: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  source: any;
}

// Hamburger SVG Menu Icon Component
const MenuIcon = () => (
  <View style={styles.hamburger}>
    <View style={styles.hamburgerLine} />
    <View style={[styles.hamburgerLine, { width: 16 }]} />
    <View style={styles.hamburgerLine} />
  </View>
);

export default function CartScreen() {
  // 1. Navigation / Step State
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [searchQuery, setSearchQuery] = useState('');

  // 2. Interactive Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(cartStore.getCartItems());

  useEffect(() => {
    return cartStore.subscribe(() => {
      setCartItems([...cartStore.getCartItems()]);
    });
  }, []);

  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(false);

  // Checkout Form values state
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
  const [errors, setErrors] = useState<Record<string, string>>({});

  // 3. State Mutators
  const handleIncrease = useCallback((id: string) => {
    cartStore.updateQuantity(id, 1);
  }, []);

  const handleDecrease = useCallback((id: string) => {
    cartStore.updateQuantity(id, -1);
  }, []);

  const handleDelete = useCallback((id: string) => {
    cartStore.removeFromCart(id);
  }, []);

  const handleApplyPromo = useCallback(() => {
    if (promoCode.trim().toUpperCase() === 'ZARA20') {
      setAppliedPromo(true);
    }
  }, [promoCode]);

  // 4. Computed Totals
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }, [cartItems]);

  const discount = useMemo(() => {
    return subtotal * 0.2;
  }, [subtotal]);

  const deliveryFee = 0;

  const total = useMemo(() => {
    return subtotal - discount + deliveryFee;
  }, [subtotal, discount]);

  // Form submission pay action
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

    setStep('success');
  };

  const handleContinueShopping = () => {
    cartStore.clearCart();
    setStep('cart');
    router.replace('/(tabs)' as any);
  };

  // 5. Conditional Step Rendering
  if (step === 'checkout') {
    return (
      <SafeAreaContainer>
        <Header
          title="Checkout"
          leftIcon={<ChevronLeftThinIcon size={15} color={colors.primary.black} />}
          onLeftPress={() => setStep('cart')}
        />
        <ScreenContainer scrollable style={styles.screenContainer} contentContainerStyle={styles.content}>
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

          <Button
            title="Pay Now"
            onPress={handlePayNow}
            style={styles.payBtn}
          />
        </ScreenContainer>
      </SafeAreaContainer>
    );
  }

  if (step === 'success') {
    return (
      <SafeAreaContainer>
        <ScreenContainer scrollable={false} style={styles.screenContainer} contentContainerStyle={styles.successContent}>
          <View style={styles.successWrapper}>
            {/* Green Checkmark Circle */}
            <SuccessCheckIcon size={80} color="#2ECC71" style={styles.successCheckIcon} />

            {/* Success Headlines */}
            <Text variant="bodyBold" color={colors.primary.black} style={styles.successTitle}>
              Ordered Placed Successfully
            </Text>
            <Text variant="bodyRegular" align="center" color={colors.transparency.bodyText} style={styles.successDescription}>
              Thank you for shopping with us. Your order has been received and is being processed.
            </Text>

            {/* Horizontal Details Panel Card */}
            <View style={styles.orderSummaryCard}>
              {/* Order Number */}
              <View style={styles.summaryItem}>
                <OrderTicketIcon size={22} color="#5F6C72" />
                <View style={styles.summaryTextColumn}>
                  <Text style={styles.summaryItemLabel}>Order Number</Text>
                  <Text style={styles.summaryItemValue}>#ZARA-785412</Text>
                </View>
              </View>

              <View style={styles.summaryCardVerticalDivider} />

              {/* Order Date */}
              <View style={styles.summaryItem}>
                <CalendarIcon size={22} color="#5F6C72" />
                <View style={styles.summaryTextColumn}>
                  <Text style={styles.summaryItemLabel}>Order Date</Text>
                  <Text style={styles.summaryItemValue}>10 JULY,2026</Text>
                </View>
              </View>

              <View style={styles.summaryCardVerticalDivider} />

              {/* Estimated Delivery */}
              <View style={styles.summaryItem}>
                <TruckIcon size={22} color="#5F6C72" />
                <View style={styles.summaryTextColumn}>
                  <Text style={styles.summaryItemLabel}>Estimated Delivery</Text>
                  <Text style={styles.summaryItemValue}>15-18 JULY,2026</Text>
                </View>
              </View>
            </View>
          </View>

          <Button
            title="Continue Shopping"
            onPress={handleContinueShopping}
            style={styles.continueBtn}
          />
        </ScreenContainer>
      </SafeAreaContainer>
    );
  }

  // Default Step: Cart Items list
  return (
    <SafeAreaContainer>
      <Header
        title="Mobile App"
        leftIcon={<MenuIcon />}
        onLeftPress={() => {}}
        rightIcon={<BellIcon size={32} />}
        onRightPress={() => {}}
      />

      <ScreenContainer scrollable style={styles.screenContainer} contentContainerStyle={styles.content}>
        {/* Search Input bar */}
        <View style={styles.searchSection}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            icon={<SearchIcon size={12} color={colors.transparency.placeholder} />}
          />
        </View>

        {/* Small Breadcrumbs indicator */}
        <View style={styles.breadcrumbRow}>
          <Text style={styles.breadcrumbText}>Home </Text>
          <Text style={styles.breadcrumbSeparator}>&gt; </Text>
          <Text style={styles.breadcrumbActive}>Cart</Text>
        </View>

        {/* Your Cart title in Serif */}
        <Text variant="sectionTitle" color={colors.primary.black} style={styles.cartTitle}>
          Your cart
        </Text>

        {cartItems.length === 0 ? (
          <View style={styles.emptyState}>
            <Text variant="headerTitle" style={styles.emptyTitle}>Your cart is empty</Text>
            <Button
              title="Shop Now"
              onPress={() => router.replace('/(tabs)' as any)}
              style={styles.emptyCTA}
            />
          </View>
        ) : (
          <>
            <View style={styles.itemsList}>
              {cartItems.map((item, idx) => (
                <View key={item.id}>
                  <View style={styles.itemCard}>
                    <View style={styles.itemImageContainer}>
                      <Image source={item.source} style={styles.itemImage} />
                    </View>

                    <View style={styles.itemDetails}>
                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.title}
                      </Text>
                      <Text variant="captionSmall" color={colors.transparency.bodyText} style={styles.itemMeta}>
                        Size: {item.size}
                      </Text>
                      <Text variant="captionSmall" color={colors.transparency.bodyText} style={styles.itemMeta}>
                        Color: {item.color}
                      </Text>

                      <Text variant="bodyBold" color={colors.primary.black} style={styles.itemPrice}>
                        Rs {item.price.toLocaleString()}
                      </Text>
                    </View>

                    <View style={styles.itemActions}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => handleDelete(item.id)}
                        style={styles.deleteButton}
                      >
                        <TrashIcon size={15} />
                      </TouchableOpacity>

                      <View style={styles.quantityBox}>
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() => handleDecrease(item.id)}
                          style={styles.qtyBtn}
                        >
                          <Text style={styles.qtySymbol}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtyValue}>{item.quantity}</Text>
                        <TouchableOpacity
                          activeOpacity={0.7}
                          onPress={() => handleIncrease(item.id)}
                          style={styles.qtyBtn}
                        >
                          <Text style={styles.qtySymbol}>+</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                  {idx < cartItems.length - 1 && <Divider style={styles.itemDivider} />}
                </View>
              ))}
            </View>

            <Divider style={styles.sectionDivider} />

            <View style={styles.promoSection}>
              <View style={styles.promoInputWrapper}>
                <PromoIcon size={16} color={colors.neutrals.placeholderGray} />
                <TextInput
                  value={promoCode}
                  onChangeText={setPromoCode}
                  placeholder="Add promo code"
                  placeholderTextColor={colors.transparency.placeholder}
                  style={styles.promoInput}
                  autoCapitalize="characters"
                />
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleApplyPromo}
                  style={styles.promoApplyButton}
                >
                  <Text variant="bodyBold" color={colors.primary.white} style={styles.promoApplyText}>
                    Apply
                  </Text>
                </TouchableOpacity>
              </View>
              {appliedPromo && (
                <Text variant="captionSmall" color={colors.accents.green} style={styles.promoSuccessText}>
                  Promo code 'ZARA20' applied successfully (20% off)!
                </Text>
              )}
            </View>

            <View style={styles.summarySection}>
              <Text variant="sectionTitle" color={colors.primary.black} style={styles.summaryHeader}>
                Order Summary
              </Text>

              <View style={styles.summaryRow}>
                <Text variant="bodyRegular" color={colors.transparency.bodyText}>Subtotal</Text>
                <Text variant="bodyBold" color={colors.primary.black}>Rs {subtotal.toLocaleString()}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text variant="bodyRegular" color={colors.transparency.bodyText}>Discount (-20%)</Text>
                <Text variant="bodyBold" color={colors.accents.red}>-Rs {discount.toLocaleString()}</Text>
              </View>

              <View style={styles.summaryRow}>
                <Text variant="bodyRegular" color={colors.transparency.bodyText}>Delivery Fee</Text>
                <Text variant="bodyBold" color={colors.accents.green}>
                  {deliveryFee === 0 ? 'Free' : `Rs ${deliveryFee}`}
                </Text>
              </View>

              <Divider style={styles.summaryDivider} />

              <View style={[styles.summaryRow, styles.totalRow]}>
                <Text variant="bodyRegular" color={colors.primary.black}>Total</Text>
                <Text variant="bodyBold" color={colors.primary.black} style={styles.totalPrice}>
                  Rs {total.toLocaleString()}
                </Text>
              </View>

              <Button
                title="Go to Checkout"
                onPress={() => setStep('checkout')}
                style={styles.checkoutBtn}
              />
            </View>
          </>
        )}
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
  successContent: {
    paddingHorizontal: spacing.layoutMargin,
    paddingVertical: spacing.xxl,
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  emptyTitle: {
    marginBottom: spacing.md,
  },
  emptyCTA: {
    width: 150,
  },
  itemsList: {
    marginTop: spacing.md,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  itemImageContainer: {
    width: 87,
    height: 68,
    borderRadius: radius.card,
    overflow: 'hidden',
    backgroundColor: colors.neutrals.offWhite,
  },
  itemImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  itemDetails: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  itemName: {
    fontFamily: typography.families.sansSecondary,
    fontWeight: typography.weights.bold,
    fontSize: 8,
    color: colors.primary.black,
    marginBottom: 2,
  },
  itemMeta: {
    fontSize: 6,
    color: colors.transparency.bodyText,
    marginBottom: 1,
  },
  itemPrice: {
    fontSize: 8,
    color: colors.primary.black,
    marginTop: 4,
  },
  itemActions: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 68,
  },
  deleteButton: {
    padding: spacing.xxs,
  },
  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: 70,
    height: 20,
    backgroundColor: colors.neutrals.mutedGray,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xs,
  },
  qtyBtn: {
    width: 16,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtySymbol: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.black,
  },
  qtyValue: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 6,
    color: colors.primary.black,
  },
  itemDivider: {
    backgroundColor: colors.border.light,
  },
  sectionDivider: {
    marginVertical: spacing.md,
  },
  promoSection: {
    marginBottom: spacing.lg,
  },
  promoInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutrals.lightGray,
    borderRadius: radius.circle,
    paddingLeft: spacing.md,
    height: 32,
    width: '100%',
    overflow: 'hidden',
  },
  promoInput: {
    flex: 1,
    height: '100%',
    color: colors.primary.black,
    fontFamily: typography.families.sans,
    fontSize: typography.sizes.bodySmall,
    marginLeft: spacing.xs,
  },
  promoApplyButton: {
    backgroundColor: colors.primary.black,
    height: '100%',
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  promoApplyText: {
    fontSize: 8,
    lineHeight: 10,
  },
  promoSuccessText: {
    marginTop: spacing.xs,
    fontSize: 8,
  },
  summarySection: {
    backgroundColor: colors.background.primary,
  },
  summaryHeader: {
    marginBottom: spacing.md,
    fontFamily: typography.families.sans,
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  summaryDivider: {
    marginVertical: spacing.sm,
    backgroundColor: colors.border.light,
  },
  totalRow: {
    marginBottom: spacing.lg,
  },
  totalPrice: {
    fontSize: 10,
  },
  checkoutBtn: {
    width: '100%',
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
  successWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingTop: 40,
  },
  successTitle: {
    marginTop: spacing.md,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: typography.families.sansSecondary,
    fontWeight: '700',
  },
  successCheckIcon: {
    marginBottom: spacing.xs,
  },
  successDescription: {
    marginTop: spacing.sm,
    fontSize: 10,
    lineHeight: 16,
    paddingHorizontal: spacing.md,
    color: colors.transparency.bodyText,
  },
  orderSummaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: colors.border.light,
    borderRadius: 14,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.background.primary,
    marginTop: spacing.xl * 1.5,
    width: '100%',
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 2,
  },
  summaryTextColumn: {
    marginLeft: spacing.xs,
    flex: 1,
  },
  summaryItemLabel: {
    fontSize: 7,
    fontFamily: typography.families.sans,
    color: colors.neutrals.placeholderGray,
    marginBottom: 2,
  },
  summaryItemValue: {
    fontSize: 8,
    fontFamily: typography.families.sansSecondary,
    fontWeight: '700',
    color: colors.primary.black,
  },
  summaryCardVerticalDivider: {
    width: 1,
    height: 32,
    backgroundColor: colors.border.light,
    marginHorizontal: 4,
  },
  continueBtn: {
    width: '100%',
  },
  hamburger: {
    width: 20,
    height: 14,
    justifyContent: 'space-between',
  },
  hamburgerLine: {
    width: 20,
    height: 2.2,
    backgroundColor: colors.primary.black,
    borderRadius: 2,
  },
  searchSection: {
    paddingHorizontal: spacing.layoutMargin,
    marginTop: spacing.md,
  },
  breadcrumbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.layoutMargin,
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  breadcrumbText: {
    fontFamily: typography.families.sans,
    fontSize: 9,
    color: colors.neutrals.placeholderGray,
  },
  breadcrumbSeparator: {
    fontFamily: typography.families.sans,
    fontSize: 9,
    color: colors.neutrals.placeholderGray,
    marginHorizontal: 4,
  },
  breadcrumbActive: {
    fontFamily: typography.families.sans,
    fontSize: 9,
    fontWeight: '700',
    color: colors.primary.black,
  },
  cartTitle: {
    paddingHorizontal: spacing.layoutMargin,
    fontFamily: typography.families.serif,
    fontSize: 18,
    color: colors.primary.black,
    marginBottom: spacing.md,
  },
});
