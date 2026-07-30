import React, { useState } from 'react';
import { View, StyleSheet, Image, TouchableOpacity, TextInput } from 'react-native';
import { router } from 'expo-router';
import { colors, spacing, radius, typography } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Button, Text } from '../../components/ui';
import { TrustTruckIcon, TrustQualityIcon, TrustReturnsIcon, TrustSecureIcon } from '../../assets/images/icons/svgIcons';

export default function LandingScreen() {
  return (
    <SafeAreaContainer>
      <ScreenContainer scrollable style={styles.landingContainer} contentContainerStyle={styles.landingContent}>
        
        {/* 1. Banner Section */}
        <View style={styles.landingBanner}>
          {/* Absolute Top-Right Sign in/up buttons */}
          <View style={styles.bannerAuthRow}>
            <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(auth)/login' as any)} style={styles.signInBtn}>
              <Text style={styles.signInText}>Sign in</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(auth)/register' as any)} style={styles.signUpBtn}>
              <Text style={styles.signUpText}>Sign up</Text>
            </TouchableOpacity>
          </View>

          {/* Banner Images and Middle Column */}
          <View style={styles.bannerMainRow}>
            <Image
              source={require('../../assets/images/home/banner_left_model.png')}
              style={styles.bannerLeftImage}
            />

            <View style={styles.bannerCenterCol}>
              <Text style={styles.bannerSubtitle}>NEW ARRIVAL</Text>
              <Text style={styles.landingBannerTitle}>
                {"FASHION THAT\nDEFINES YOU"}
              </Text>
              <Text style={styles.landingBannerDesc}>
                {"Explore our latest collection crafted\nfor comfort, style and confidence"}
              </Text>
              <View style={styles.bannerActions}>
                <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(tabs)' as any)} style={styles.shopNowBtn}>
                  <Text style={styles.shopNowBtnText}>Shop Now</Text>
                </TouchableOpacity>
                <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(tabs)' as any)} style={styles.exploreCollBtn}>
                  <Text style={styles.exploreCollBtnText}>Explore Collection</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Image
              source={require('../../assets/images/home/banner_right_rack.png')}
              style={styles.bannerRightImage}
            />
          </View>
        </View>

        {/* 2. Trust Badges Section */}
        <View style={styles.badgesSection}>
          <View style={styles.badgeItem}>
            <TrustTruckIcon size={28} color={colors.primary.black} />
            <View style={styles.badgeTextCol}>
              <Text style={styles.badgeTitle}>Free Shipping</Text>
              <Text style={styles.badgeSubtitle}>
                {"Free delivery on all orders\nabove Rs 5,000"}
              </Text>
            </View>
          </View>

          <View style={styles.badgeItem}>
            <TrustQualityIcon size={28} color={colors.primary.black} />
            <View style={styles.badgeTextCol}>
              <Text style={styles.badgeTitle}>Premium Quality</Text>
              <Text style={styles.badgeSubtitle}>
                {"Finest fabrics and trusted\nquality you can rely on."}
              </Text>
            </View>
          </View>

          <View style={styles.badgeItem}>
            <TrustReturnsIcon size={28} color={colors.primary.black} />
            <View style={styles.badgeTextCol}>
              <Text style={styles.badgeTitle}>Easy Returns</Text>
              <Text style={styles.badgeSubtitle}>
                {"Hassle-free returns within\n7 days of delivery."}
              </Text>
            </View>
          </View>

          <View style={styles.badgeItem}>
            <TrustSecureIcon size={28} color={colors.primary.black} />
            <View style={styles.badgeTextCol}>
              <Text style={styles.badgeTitle}>Secure Payments</Text>
              <Text style={styles.badgeSubtitle}>
                {"100% secure payment\nwith multiple option."}
              </Text>
            </View>
          </View>
        </View>

        {/* 3. Everything you need, delivered Section */}
        <View style={styles.featureRowGray}>
          <View style={styles.featureTextCol}>
            <Text style={styles.featureTitle}>Everything you need, delivered.</Text>
            <Text style={styles.featureSubtitle}>Your favourite style, at your door</Text>
            <Text style={styles.featureDesc}>
              Discover the latest trends and timeless pieces from your favourite local brands, delivered right to your door steps.
            </Text>
          </View>
          <Image source={require('../../assets/images/home/everything_delivered.png')} style={styles.featureImageRight} />
        </View>

        {/* 4. Styled Delivered... Section */}
        <View style={styles.featureRowWhite}>
          <Image source={require('../../assets/images/home/styled_delivered.png')} style={styles.featureImageLeft} />
          <View style={styles.featureTextCol}>
            <Text style={styles.featureTitle}>Styled Delivered. Confidence at your door.</Text>
            <Text style={styles.featureDesc}>
              Discover professional clothing items picked to match your fit, delivered to your front door.
            </Text>
          </View>
        </View>

        {/* 5. Middle Background Banner Section */}
        <View style={styles.middleBannerContainer}>
          <Image source={require('../../assets/images/home/buyer_confidence.png')} style={styles.middleBannerBgImage} />
          <View style={styles.middleBannerOverlay}>
            <Text style={styles.middleBannerLabel}>LOOK GOOD,FEEL CONFIDENCE</Text>
            <Text style={styles.middleBannerTitle}>Premium Style, Delivered to you.</Text>
            <Text style={styles.middleBannerDesc}>
              Shop the latest fashion trends and get your favourite looks delivered right to your doorstep.
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(tabs)' as any)} style={styles.middleBannerBtn}>
              <Text style={styles.middleBannerBtnText}>Shop Collection</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 6. Fashion That Arrives in Style Section */}
        <View style={styles.featureRowWhite}>
          <View style={styles.featureTextCol}>
            <Text style={styles.featureTitle}>Fashion That Arrives in Style</Text>
            <Text style={styles.featureDesc}>
              Experience effortless shopping with curated collections, premium quality, and fast delivery
            </Text>
          </View>
          <Image source={require('../../assets/images/home/clothes_packaging.png')} style={styles.featureImageRight} />
        </View>

        {/* 7. Wardrobe Collection Row */}
        <View style={styles.wardrobeSection}>
          <Text style={styles.wardrobeLabel}>Everything You Need To</Text>
          <Text style={styles.wardrobeTitle}>Complete Your Wardrobe</Text>
          <Text style={styles.wardrobeSubtitle}>
            Discover timeless fashion designed for every style and every occasion.
          </Text>

          <View style={styles.wardrobeGrid}>
            <View style={styles.wardrobeCard}>
              <Image source={require('../../assets/images/home/womens_collection.png')} style={styles.wardrobeCardImage} />
              <View style={styles.wardrobeCardContent}>
                <Text style={styles.wardrobeCardTitle}>Women's Collection</Text>
                <Text style={styles.wardrobeCardDesc}>
                  Explore elegant dresses, tops, jeans, and every day essentials crafted for modern womens.
                </Text>
                <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(tabs)' as any)} style={styles.wardrobeBtn}>
                  <Text style={styles.wardrobeBtnText}>Shop Women</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.wardrobeCard}>
              <Image source={require('../../assets/images/home/mens_collection.png')} style={styles.wardrobeCardImage} />
              <View style={styles.wardrobeCardContent}>
                <Text style={styles.wardrobeCardTitle}>Men's Collection</Text>
                <Text style={styles.wardrobeCardDesc}>
                  Upgrade your wardrobe with premium shirts, jackets, trousers, denim and everyday classic.
                </Text>
                <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(tabs)' as any)} style={styles.wardrobeBtn}>
                  <Text style={styles.wardrobeBtnText}>Shop Men</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        {/* 8. Footer Section */}
        <View style={styles.footerSection}>
          {/* Newsletter Subscription Row */}
          <View style={styles.newsletterRightRow}>
            <View style={styles.newsletterPillInputWrapper}>
              <Text style={styles.newsletterEnvelopeIcon}>✉</Text>
              <TextInput
                placeholder="Enter your email address"
                placeholderTextColor="#909090"
                style={styles.newsletterPillInput}
              />
            </View>
            <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(tabs)' as any)} style={styles.subscribePillBtn}>
              <Text style={styles.subscribePillBtnText}>Subscribe</Text>
            </TouchableOpacity>
          </View>

          {/* Footer Navigation Columns Grid */}
          <View style={styles.footerGrid}>
            <View style={styles.footerCol}>
              <Text style={styles.footerColHeader}>Shop</Text>
              {['Men', 'Women', 'Kids', 'New Arrivals', 'Collections', 'Sale'].map((l) => (
                <Text key={l} style={styles.footerColLink}>{l}</Text>
              ))}
            </View>
            <View style={styles.footerCol}>
              <Text style={styles.footerColHeader}>Customer Care</Text>
              {['Contact Us', 'Shipping Information', 'Returns & Exchange', 'Order Tracking', "FAQ'S"].map((l) => (
                <Text key={l} style={styles.footerColLink}>{l}</Text>
              ))}
            </View>
            <View style={styles.footerCol}>
              <Text style={styles.footerColHeader}>About</Text>
              {['Our Story', 'Sustainability', 'Careers', 'Blog'].map((l) => (
                <Text key={l} style={styles.footerColLink}>{l}</Text>
              ))}
            </View>
            <View style={styles.footerCol}>
              <Text style={styles.footerColHeader}>Follow Us</Text>
              {['Instagram', 'Facebook', 'Youtube', 'TikTok', 'Pinterest'].map((l) => (
                <Text key={l} style={styles.footerColLink}>{l}</Text>
              ))}
            </View>
          </View>
        </View>

      </ScreenContainer>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  landingContainer: {
    backgroundColor: colors.background.primary,
  },
  landingContent: {
    paddingBottom: spacing.xxl,
  },
  landingBanner: {
    backgroundColor: '#F3F4F6',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.layoutMargin,
    position: 'relative',
    overflow: 'hidden',
  },
  bannerAuthRow: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.layoutMargin,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 10,
  },
  signInBtn: {
    backgroundColor: colors.primary.black,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs - 2,
    marginRight: spacing.xs,
    height: 24,
    justifyContent: 'center',
  },
  signInText: {
    color: colors.primary.white,
    fontFamily: typography.families.sansSecondary,
    fontSize: 9,
    fontWeight: '700',
  },
  signUpBtn: {
    backgroundColor: 'transparent',
    borderColor: colors.border.medium,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs - 2,
    height: 24,
    justifyContent: 'center',
  },
  signUpText: {
    color: colors.primary.black,
    fontFamily: typography.families.sansSecondary,
    fontSize: 9,
    fontWeight: '700',
  },
  bannerMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  bannerLeftImage: {
    width: 75,
    height: 150,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  bannerRightImage: {
    width: 75,
    height: 150,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  bannerCenterCol: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.xs,
  },
  bannerSubtitle: {
    fontFamily: typography.families.serif,
    fontSize: 8,
    color: colors.transparency.bodyText,
    marginBottom: 4,
  },
  landingBannerTitle: {
    fontFamily: typography.families.serif,
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary.black,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 6,
  },
  landingBannerDesc: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    color: colors.transparency.bodyText,
    textAlign: 'center',
    lineHeight: 12,
    marginBottom: spacing.md,
  },
  bannerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shopNowBtn: {
    backgroundColor: colors.primary.black,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginRight: spacing.xs,
    height: 28,
    justifyContent: 'center',
  },
  shopNowBtnText: {
    color: colors.primary.white,
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
  },
  exploreCollBtn: {
    backgroundColor: 'transparent',
    borderColor: colors.border.medium,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    height: 28,
    justifyContent: 'center',
  },
  exploreCollBtnText: {
    color: colors.primary.black,
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
  },
  badgesSection: {
    backgroundColor: colors.background.primary,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: colors.border.light,
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.layoutMargin,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  badgeItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  badgeTextCol: {
    marginLeft: spacing.xs + 2,
    flex: 1,
  },
  badgeTitle: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: 2,
  },
  badgeSubtitle: {
    fontFamily: typography.families.sans,
    fontSize: 8.5,
    color: colors.neutrals.darkGray,
    lineHeight: 12,
  },
  featureRowGray: {
    backgroundColor: '#F9F9F9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.layoutMargin,
    justifyContent: 'space-between',
  },
  featureRowWhite: {
    backgroundColor: colors.background.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.layoutMargin,
    justifyContent: 'space-between',
  },
  featureTextCol: {
    flex: 1.2,
    paddingRight: spacing.sm,
  },
  featureTitle: {
    fontFamily: typography.families.serif,
    fontSize: 14,
    color: colors.primary.black,
    lineHeight: 18,
    marginBottom: 4,
  },
  featureSubtitle: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: 6,
  },
  featureDesc: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    color: colors.transparency.bodyText,
    lineHeight: 12,
  },
  featureImageRight: {
    flex: 1,
    height: 120,
    resizeMode: 'cover',
    borderRadius: 8,
  },
  featureImageLeft: {
    flex: 1,
    height: 120,
    resizeMode: 'cover',
    borderRadius: 8,
    marginRight: spacing.md,
  },
  middleBannerContainer: {
    height: 180,
    position: 'relative',
  },
  middleBannerBgImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  middleBannerOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
  },
  middleBannerLabel: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.white,
    letterSpacing: 1,
    marginBottom: 4,
  },
  middleBannerTitle: {
    fontFamily: typography.families.serif,
    fontSize: 15,
    color: colors.primary.white,
    textAlign: 'center',
    marginBottom: 6,
  },
  middleBannerDesc: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 12,
    marginBottom: spacing.md,
  },
  middleBannerBtn: {
    backgroundColor: colors.primary.white,
    borderRadius: 0,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    height: 28,
    justifyContent: 'center',
  },
  middleBannerBtnText: {
    color: colors.primary.black,
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
  },
  wardrobeSection: {
    backgroundColor: '#F3F4F6',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.layoutMargin,
    alignItems: 'center',
  },
  wardrobeLabel: {
    fontFamily: typography.families.sans,
    fontSize: 7,
    color: colors.transparency.bodyText,
    marginBottom: 2,
  },
  wardrobeTitle: {
    fontFamily: typography.families.serif,
    fontSize: 16,
    color: colors.primary.black,
    marginBottom: 4,
  },
  wardrobeSubtitle: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    color: colors.transparency.bodyText,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  wardrobeGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  wardrobeCard: {
    width: '48%',
    borderWidth: 1,
    borderColor: colors.border.light,
    borderRadius: 8,
    backgroundColor: colors.background.primary,
    overflow: 'hidden',
  },
  wardrobeCardImage: {
    width: '100%',
    height: 100,
    resizeMode: 'cover',
  },
  wardrobeCardContent: {
    padding: spacing.sm,
    alignItems: 'center',
  },
  wardrobeCardTitle: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 9,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: 4,
  },
  wardrobeCardDesc: {
    fontFamily: typography.families.sans,
    fontSize: 7,
    color: colors.transparency.bodyText,
    textAlign: 'center',
    lineHeight: 10,
    marginBottom: spacing.sm,
    height: 40,
  },
  wardrobeBtn: {
    backgroundColor: colors.primary.black,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs - 2,
    height: 20,
    justifyContent: 'center',
  },
  wardrobeBtnText: {
    color: colors.primary.white,
    fontSize: 7,
    fontWeight: '700',
  },
  footerSection: {
    backgroundColor: colors.background.primary,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.layoutMargin,
  },
  newsletterRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: spacing.xl,
    paddingBottom: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  newsletterPillInputWrapper: {
    width: 180,
    height: 34,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    marginRight: spacing.xs,
    backgroundColor: colors.background.primary,
  },
  newsletterEnvelopeIcon: {
    fontSize: 12,
    color: '#909090',
    marginRight: spacing.xs,
  },
  newsletterPillInput: {
    flex: 1,
    fontSize: 9,
    color: colors.primary.black,
    padding: 0,
  },
  subscribePillBtn: {
    backgroundColor: '#000000',
    borderRadius: 24,
    paddingHorizontal: spacing.lg,
    height: 34,
    justifyContent: 'center',
  },
  subscribePillBtnText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  footerGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerCol: {
    flex: 1,
  },
  footerColHeader: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 12,
    fontWeight: '700',
    color: '#000000',
    marginBottom: spacing.sm,
  },
  footerColLink: {
    fontFamily: typography.families.sans,
    fontSize: 10,
    color: '#000000',
    marginBottom: 6,
  },
});
