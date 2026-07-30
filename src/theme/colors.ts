export const colors = {
  primary: {
    white: '#FFFFFF',
    black: '#000000',
  },
  neutrals: {
    offWhite: '#F8F7F7',
    lightGray: '#F0F0F0',
    mutedGray: '#D9D9D9',
    mediumGray: '#848484',
    darkGray: '#191C1F', // Gray/900
    gray600: '#5F6C72', // Gray/600
    gray900: '#191C1F',
    placeholderGray: '#909090',
  },
  accents: {
    pastelPink: '#FFC8DD',
    darkBrown: '#311515',
    green: '#008E1F',
    greenLight: '#01AB31',
    red: '#F50404',
  },
  transparency: {
    bodyText: 'rgba(0, 0, 0, 0.6)',
    placeholder: 'rgba(0, 0, 0, 0.45)',
    divider: 'rgba(0, 0, 0, 0.12)',
    profileBorder: 'rgba(0, 0, 0, 0.14)',
    inputBorder: 'rgba(0, 0, 0, 0.2)',
    mutedText: 'rgba(0, 0, 0, 0.54)',
    semiDarkText: 'rgba(0, 0, 0, 0.7)',
    ratingBorder: 'rgba(0, 0, 0, 0.22)',
    activeBorder: 'rgba(0, 0, 0, 0.28)',
  },
  border: {
    light: 'rgba(0, 0, 0, 0.12)',
    profile: 'rgba(0, 0, 0, 0.14)',
    medium: 'rgba(0, 0, 0, 0.2)',
  },
  background: {
    primary: '#FFFFFF',
    secondary: '#F8F7F7',
    profilePanel: '#FBFBFB',
  }
} as const;

export type ColorsType = typeof colors;
