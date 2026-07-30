export const sizes = {
  statusBarHeight: 44,
  headerHeight: 64,
  designWidth: 375,
  
  buttonHeight: {
    small: 14,
    medium: 28,
    large: 32,
  },
  
  categoryIcon: {
    width: 34,
    height: 34,
  },
  
  productImage: {
    width: 100,
    height: 126,
  },
  
  avatarSize: 34,
  successIconSize: 70,
} as const;

export type SizesType = typeof sizes;
