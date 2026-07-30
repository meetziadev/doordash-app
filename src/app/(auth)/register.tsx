import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { colors, spacing, radius, typography } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Text } from '../../components/ui';

// Eye Icon (Visible) SVG
const EyeOpenSvg = () => (
  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5F6C72" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <Path d="M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
  </Svg>
);

// Eye Icon (Hidden) SVG
const EyeClosedSvg = () => (
  <Svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#5F6C72" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <Path d="M1 1l22 22" />
  </Svg>
);

// Chevron Left Back Icon SVG
const ChevronLeftIcon = () => (
  <Svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M15 18l-6-6 6-6" />
  </Svg>
);

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const handleRegister = () => {
    router.replace('/(tabs)' as any);
  };

  return (
    <SafeAreaContainer style={styles.safeArea}>
      <ScreenContainer scrollable style={styles.container} contentContainerStyle={styles.content}>
        
        {/* Top Header Navigation Row */}
        <View style={styles.topHeaderRow}>
          <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(auth)/landing' as any)} style={styles.backBtn}>
            <ChevronLeftIcon />
          </TouchableOpacity>
          <View style={styles.topRightCol}>
            <Text style={styles.topRightText}>Already registered? </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(auth)/login' as any)}>
              <Text style={styles.topRightLink}>Login Here</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Section */}
        <View style={styles.formSection}>
          
          {/* Name Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Name</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Please enter your Name"
                placeholderTextColor="#A0A0A0"
                style={styles.textInput}
              />
            </View>
          </View>

          {/* Email Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Please enter your email"
                placeholderTextColor="#A0A0A0"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.textInput}
              />
            </View>
          </View>

          {/* Password Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Enter password"
                placeholderTextColor="#A0A0A0"
                secureTextEntry={!passwordVisible}
                style={styles.textInput}
              />
              <TouchableOpacity activeOpacity={0.8} onPress={() => setPasswordVisible(!passwordVisible)} style={styles.eyeBtn}>
                {passwordVisible ? <EyeOpenSvg /> : <EyeClosedSvg />}
              </TouchableOpacity>
            </View>
          </View>

          {/* Comfirm Password Field (Misspelling matches Figma) */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Comfirm Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                placeholder="Enter password"
                placeholderTextColor="#A0A0A0"
                secureTextEntry={!confirmVisible}
                style={styles.textInput}
              />
              <TouchableOpacity activeOpacity={0.8} onPress={() => setConfirmVisible(!confirmVisible)} style={styles.eyeBtn}>
                {confirmVisible ? <EyeOpenSvg /> : <EyeClosedSvg />}
              </TouchableOpacity>
            </View>
          </View>

          {/* Sign Up button */}
          <TouchableOpacity activeOpacity={0.8} onPress={handleRegister} style={styles.signUpBtn}>
            <Text style={styles.signUpBtnText}>Sign Up</Text>
          </TouchableOpacity>

          {/* Bottom redirection status link */}
          <View style={styles.bottomLinkRow}>
            <Text style={styles.bottomLinkText}>Successfully Registered </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(auth)/login' as any)}>
              <Text style={styles.bottomLinkActive}>Click Here To Login</Text>
            </TouchableOpacity>
          </View>

        </View>

      </ScreenContainer>
    </SafeAreaContainer>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  content: {
    paddingHorizontal: spacing.layoutMargin * 1.5,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  topHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xxl * 1.5,
  },
  backBtn: {
    padding: spacing.xs,
    marginLeft: -spacing.xs,
  },
  topRightCol: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  topRightText: {
    fontFamily: typography.families.sans,
    fontSize: 10,
    color: '#555555',
  },
  topRightLink: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 10,
    fontWeight: '700',
    color: '#0055FF',
  },
  formSection: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 10,
    fontWeight: '700',
    color: '#444444',
    marginBottom: spacing.xs - 2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    height: 40,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: spacing.sm,
  },
  textInput: {
    flex: 1,
    height: '100%',
    color: colors.primary.black,
    fontFamily: typography.families.sans,
    fontSize: 10,
    padding: 0,
  },
  eyeBtn: {
    padding: spacing.xxs,
  },
  signUpBtn: {
    backgroundColor: colors.primary.black,
    borderRadius: 6,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  signUpBtnText: {
    color: colors.primary.white,
    fontFamily: typography.families.sansSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  bottomLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  bottomLinkText: {
    fontFamily: typography.families.sans,
    fontSize: 10,
    color: colors.primary.black,
  },
  bottomLinkActive: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 10,
    fontWeight: '700',
    color: '#0055FF',
  },
});
