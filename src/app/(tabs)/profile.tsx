import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { colors, spacing, radius, typography } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Header, SearchBar, Text } from '../../components/ui';
import { SearchIcon, BellIcon } from '../../assets/images/icons/svgIcons';

// Hamburger SVG Menu Icon Component
const MenuIcon = () => (
  <View style={styles.hamburger}>
    <View style={styles.hamburgerLine} />
    <View style={[styles.hamburgerLine, { width: 16 }]} />
    <View style={styles.hamburgerLine} />
  </View>
);

// Chevron Down Icon
const ChevronDownIcon = () => (
  <Svg width="10" height="10" viewBox="0 0 24 24" fill="none">
    <Path
      d="M6 9L12 15L18 9"
      stroke="#5F6C72"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// Calendar Mini Icon
const CalendarMiniIcon = () => (
  <Svg width="10" height="10" viewBox="0 0 24 24" fill="none">
    <Path
      d="M19 4H5C3.89 4 3 4.89 3 6V20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.89 20.1 4 19 4ZM19 20H5V10H19V20Z"
      fill="#5F6C72"
    />
  </Svg>
);

// Pure-CSS User Silhouette Avatar
const UserAvatarSilhouette = () => (
  <View style={styles.avatarCircle}>
    <View style={styles.avatarSilhouetteHead} />
    <View style={styles.avatarSilhouetteBody} />
  </View>
);

export default function ProfileScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  // Personal Information States
  const [fullName, setFullName] = useState('Ahmad');
  const [email, setEmail] = useState('ahmad@gmail.com');
  const [phone, setPhone] = useState('000-000-000');
  const [dob, setDob] = useState('10 JULY,2026');
  const [gender, setGender] = useState('Male');

  // Shipping Address States
  const [country, setCountry] = useState('Pakistan');
  const [city, setCity] = useState('Lahore');
  const [province, setProvince] = useState('Punjab');
  const [street, setStreet] = useState('Street 123');
  const [postalCode, setPostalCode] = useState('54000');

  // Password States
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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
          <Text style={styles.breadcrumbActive}>Profile</Text>
        </View>

        {/* Header Title */}
        <View style={styles.titleSection}>
          <Text variant="sectionTitle" color={colors.primary.black} style={styles.profileTitle}>
            Profile
          </Text>
          <Text style={styles.profileSubtitle}>
            Manage your personal information, address and security setting.
          </Text>
        </View>

        {/* User Card */}
        <View style={styles.userCard}>
          <UserAvatarSilhouette />
          <View style={styles.userCardDetails}>
            <Text style={styles.userCardName}>{fullName}</Text>
            <Text style={styles.userCardSub}>{email}</Text>
            <Text style={styles.userCardSub}>{phone}</Text>
          </View>
          <TouchableOpacity activeOpacity={0.8} style={styles.editProfileBtn}>
            <Text style={styles.editProfileBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* 1. Personal Information Section Card */}
        <View style={styles.formSectionCard}>
          <Text style={styles.formSectionHeader}>Personal Information</Text>

          <View style={styles.formRow}>
            <View style={[styles.inputWrapper, { marginRight: spacing.xs }]}>
              <TextInput
                value={fullName}
                onChangeText={setFullName}
                placeholder="Full Name"
                placeholderTextColor={colors.transparency.placeholder}
                style={styles.inputText}
              />
            </View>
            <View style={[styles.inputWrapper, { marginRight: spacing.xs }]}>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email Address"
                placeholderTextColor={colors.transparency.placeholder}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.inputText}
              />
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="Phone Number"
                placeholderTextColor={colors.transparency.placeholder}
                keyboardType="phone-pad"
                style={styles.inputText}
              />
            </View>
          </View>

          <View style={styles.formRow}>
            <View style={[styles.inputWrapper, { marginRight: spacing.xs }]}>
              <TextInput
                value={dob}
                onChangeText={setDob}
                placeholder="Date Of Birth"
                placeholderTextColor={colors.transparency.placeholder}
                style={styles.inputText}
              />
              <CalendarMiniIcon />
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                value={gender}
                onChangeText={setGender}
                placeholder="Gender"
                placeholderTextColor={colors.transparency.placeholder}
                style={styles.inputText}
              />
              <ChevronDownIcon />
            </View>
          </View>
        </View>

        {/* 2. Shipping Address Section Card */}
        <View style={styles.formSectionCard}>
          <Text style={styles.formSectionHeader}>Shipping Address</Text>

          <View style={styles.formRow}>
            <View style={[styles.inputWrapper, { marginRight: spacing.xs }]}>
              <TextInput
                value={country}
                onChangeText={setCountry}
                placeholder="Country"
                placeholderTextColor={colors.transparency.placeholder}
                style={styles.inputText}
              />
              <ChevronDownIcon />
            </View>
            <View style={[styles.inputWrapper, { marginRight: spacing.xs }]}>
              <TextInput
                value={city}
                onChangeText={setCity}
                placeholder="City"
                placeholderTextColor={colors.transparency.placeholder}
                style={styles.inputText}
              />
              <ChevronDownIcon />
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                value={province}
                onChangeText={setProvince}
                placeholder="Province"
                placeholderTextColor={colors.transparency.placeholder}
                style={styles.inputText}
              />
            </View>
          </View>

          <View style={styles.formRow}>
            <View style={[styles.inputWrapper, { marginRight: spacing.xs }]}>
              <TextInput
                value={street}
                onChangeText={setStreet}
                placeholder="Street"
                placeholderTextColor={colors.transparency.placeholder}
                style={styles.inputText}
              />
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                value={postalCode}
                onChangeText={setPostalCode}
                placeholder="Postal Code"
                placeholderTextColor={colors.transparency.placeholder}
                style={styles.inputText}
              />
              <ChevronDownIcon />
            </View>
          </View>
        </View>

        {/* 3. Change Password Section Card */}
        <View style={styles.formSectionCard}>
          <Text style={styles.formSectionHeader}>Change Password</Text>

          <View style={styles.formRow}>
            <View style={[styles.inputWrapper, { marginRight: spacing.xs }]}>
              <TextInput
                value={currentPassword}
                onChangeText={setCurrentPassword}
                placeholder="Current Password"
                placeholderTextColor={colors.transparency.placeholder}
                secureTextEntry
                style={styles.inputText}
              />
            </View>
            <View style={[styles.inputWrapper, { marginRight: spacing.xs }]}>
              <TextInput
                value={newPassword}
                onChangeText={setNewPassword}
                placeholder="New Password"
                placeholderTextColor={colors.transparency.placeholder}
                secureTextEntry
                style={styles.inputText}
              />
            </View>
            <View style={styles.inputWrapper}>
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Confirm New Password"
                placeholderTextColor={colors.transparency.placeholder}
                secureTextEntry
                style={styles.inputText}
              />
            </View>
          </View>

          {/* Action Row */}
          <View style={styles.actionRow}>
            <TouchableOpacity activeOpacity={0.8} style={styles.updatePasswordBtn}>
              <Text style={styles.updatePasswordBtnText}>Update Password</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScreenContainer>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    backgroundColor: colors.background.primary,
  },
  content: {
    paddingBottom: spacing.xxl,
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
  titleSection: {
    paddingHorizontal: spacing.layoutMargin,
    marginBottom: spacing.md,
  },
  profileTitle: {
    fontFamily: typography.families.serif,
    fontSize: 18,
    color: colors.primary.black,
    marginBottom: 4,
  },
  profileSubtitle: {
    fontFamily: typography.families.sans,
    fontSize: 9,
    color: colors.transparency.bodyText,
  },
  userCard: {
    marginHorizontal: spacing.layoutMargin,
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: 14,
    backgroundColor: colors.background.profilePanel,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarSilhouetteHead: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#A0A0A0',
    marginTop: 8,
  },
  avatarSilhouetteBody: {
    width: 30,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#A0A0A0',
    marginTop: 2,
  },
  userCardDetails: {
    flex: 1,
    marginLeft: spacing.md,
  },
  userCardName: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 12,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: 2,
  },
  userCardSub: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 10,
    color: colors.transparency.bodyText,
    marginBottom: 1,
  },
  editProfileBtn: {
    backgroundColor: colors.primary.black,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs - 2,
    height: 22,
    justifyContent: 'center',
  },
  editProfileBtnText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.white,
  },
  formSectionCard: {
    marginHorizontal: spacing.layoutMargin,
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: 14,
    backgroundColor: colors.background.primary,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  formSectionHeader: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: spacing.sm,
  },
  formRow: {
    flexDirection: 'row',
    marginBottom: spacing.xs,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: radius.input,
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.sm,
    height: 30,
  },
  inputText: {
    flex: 1,
    height: '100%',
    color: colors.primary.black,
    fontFamily: typography.families.sans,
    fontSize: 8,
    padding: 0,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: spacing.xs,
  },
  updatePasswordBtn: {
    backgroundColor: colors.primary.black,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    height: 26,
    justifyContent: 'center',
  },
  updatePasswordBtnText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.white,
  },
});
