import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { router } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { colors, spacing, radius, typography } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Text } from '../../components/ui';

// Google Brand Icon SVG
const GoogleSvg = () => (
  <Svg width="20" height="20" viewBox="0 0 24 24">
    <Path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <Path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <Path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <Path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </Svg>
);

// Facebook Brand Icon SVG
const FacebookSvg = () => (
  <Svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF">
    <Path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </Svg>
);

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

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleLogin = () => {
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
            <Text style={styles.topRightText}>Not registered? </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={() => router.replace('/(auth)/register' as any)}>
              <Text style={styles.topRightLink}>Create an account</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Title Section (Left Aligned) */}
        <View style={styles.titleSection}>
          <Text style={styles.welcomeText}>Welcome back! 👋</Text>
          <Text variant="sectionTitle" style={styles.mainTitle}>Login to your account</Text>
        </View>

        {/* Form Inputs */}
        <View style={styles.formSection}>
          
          {/* Email field */}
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

          {/* Password field */}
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

          {/* Login Button */}
          <TouchableOpacity activeOpacity={0.8} onPress={handleLogin} style={styles.loginBtn}>
            <Text style={styles.loginBtnText}>Login</Text>
          </TouchableOpacity>

          {/* Forget Password link */}
          <TouchableOpacity activeOpacity={0.8} style={styles.forgetPwdLinkWrapper}>
            <Text style={styles.forgetPwdLinkText}>Forget Password?</Text>
          </TouchableOpacity>

          {/* Or Divider */}
          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Or</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Sign in */}
          <Text style={styles.socialLabel}>Login using</Text>
          <View style={styles.socialRow}>
            <TouchableOpacity activeOpacity={0.8} style={styles.googleCard}>
              <GoogleSvg />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.8} style={styles.facebookCard}>
              <FacebookSvg />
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
    marginBottom: spacing.xxl,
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
    textDecorationLine: 'underline',
  },
  titleSection: {
    alignSelf: 'flex-start',
    marginBottom: spacing.xl * 1.2,
  },
  welcomeText: {
    fontFamily: typography.families.sans,
    fontSize: 12,
    color: '#888888',
    marginBottom: 4,
  },
  mainTitle: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary.black,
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
  loginBtn: {
    backgroundColor: colors.primary.black,
    borderRadius: 6,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.md,
  },
  loginBtnText: {
    color: colors.primary.white,
    fontFamily: typography.families.sansSecondary,
    fontSize: 12,
    fontWeight: '700',
  },
  forgetPwdLinkWrapper: {
    alignSelf: 'flex-start',
    marginBottom: spacing.xl,
  },
  forgetPwdLinkText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 10,
    color: '#0055FF',
    textDecorationLine: 'underline',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  dividerText: {
    fontFamily: typography.families.sans,
    fontSize: 10,
    color: '#A0A0A0',
    marginHorizontal: spacing.sm,
  },
  socialLabel: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 10,
    fontWeight: '700',
    color: '#444444',
    marginBottom: spacing.sm,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  googleCard: {
    width: 38,
    height: 38,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: colors.primary.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  facebookCard: {
    width: 38,
    height: 38,
    borderRadius: 6,
    backgroundColor: '#1877F2',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
});
