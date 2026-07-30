import { ViewStyle } from 'react-native';

export const shadows = {
  none: {
    shadowOpacity: 0,
    elevation: 0,
  } as ViewStyle,
  
  // Custom multi-layer shadow representation optimized for mobile
  floatingHeader: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 23,
    elevation: 10,
  } as ViewStyle,
  
  reviewCard: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  } as ViewStyle,
  
  buttonShadow: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  } as ViewStyle,
} as const;

// Web-compatible shadow strings (useful for React Native Web)
export const webShadows = {
  floatingHeader: '0px 10px 23px 0px rgba(0, 0, 0, 0.1), 0px 41px 41px 0px rgba(0, 0, 0, 0.09), 0px 93px 56px 0px rgba(0, 0, 0, 0.05)',
  reviewCard: '0px 2px 4px 0px rgba(0, 0, 0, 0.05)',
  buttonShadow: '0px 4px 6px 0px rgba(0, 0, 0, 0.12)',
} as const;

export type ShadowsType = typeof shadows;
