import { Text as RNText, TextStyle, TextProps, StyleProp } from 'react-native';
import { colors, typography, fontStyles } from '../../theme';

export interface TextComponentProps extends TextProps {
  variant?: keyof typeof fontStyles;
  color?: string;
  align?: TextStyle['textAlign'];
  weight?: keyof typeof typography.weights;
  style?: StyleProp<TextStyle>;
  children?: React.ReactNode;
}

export const Text: React.FC<TextComponentProps> = ({
  variant = 'bodyRegular',
  color = colors.transparency.bodyText,
  align = 'left',
  weight,
  style,
  children,
  ...props
}) => {
  const baseStyle = fontStyles[variant] || fontStyles.bodyRegular;
  
  const textStyle: TextStyle = {
    ...baseStyle,
    color,
    textAlign: align,
    ...(weight ? { fontWeight: typography.weights[weight] } : {}),
  };

  return (
    <RNText style={[textStyle, style]} {...props}>
      {children}
    </RNText>
  );
};
