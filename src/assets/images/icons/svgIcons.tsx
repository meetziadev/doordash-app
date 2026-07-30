import React from 'react';
import Svg, { Path, Circle, Rect, SvgProps } from 'react-native-svg';

export interface IconProps extends SvgProps {
  size?: number;
  color?: string;
}

// 1. Search magnifying glass icon
export const SearchIcon: React.FC<IconProps> = ({ size = 16, color = 'black', ...props }) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 9 9"
    fill="none"
    {...props}
  >
    <Path
      d="M8.85181 8.14476L6.87537 6.16758C7.46797 5.39538 7.74464 4.42669 7.64925 3.45801C7.55387 2.48933 7.09357 1.59321 6.36174 0.951412C5.6299 0.309617 4.68133 -0.0297854 3.70845 0.00205341C2.73556 0.0338922 1.81121 0.434588 1.12291 1.12286C0.434609 1.81113 0.0338938 2.73543 0.0020535 3.70828C-0.0297868 4.68112 0.309632 5.62964 0.951456 6.36144C1.59328 7.09324 2.48945 7.55352 3.45817 7.6489C4.42689 7.74428 5.39563 7.46762 6.16786 6.87505L8.14596 8.85348C8.19242 8.89993 8.24757 8.93678 8.30827 8.96192C8.36897 8.98706 8.43402 9 8.49972 9C8.56542 9 8.63047 8.98706 8.69117 8.96192C8.75187 8.93678 8.80702 8.89993 8.85347 8.85348C8.89993 8.80702 8.93678 8.75188 8.96192 8.69118C8.98706 8.63049 9 8.56544 9 8.49974C9 8.43405 8.98706 8.36899 8.96192 8.3083C8.93678 8.24761 8.89993 8.19246 8.85347 8.146L8.85181 8.14476ZM1.00723 3.83708C1.00723 3.27738 1.17321 2.73024 1.48417 2.26487C1.79514 1.7995 2.23713 1.43678 2.75425 1.22259C3.27137 1.00841 3.84039 0.952366 4.38936 1.06156C4.93833 1.17075 5.4426 1.44027 5.83838 1.83604C6.23417 2.23181 6.5037 2.73605 6.6129 3.28499C6.7221 3.83394 6.66605 4.40293 6.45185 4.92003C6.23766 5.43712 5.87493 5.87909 5.40953 6.19005C4.94414 6.501 4.39698 6.66697 3.83725 6.66697C3.08692 6.6662 2.36754 6.3678 1.83698 5.83726C1.30641 5.30672 1.008 4.58737 1.00723 3.83708Z"
      fill={color}
    />
  </Svg>
);

// 2. Long Arrow pointing right (Shop Now button)
export const ArrowRightLongIcon: React.FC<IconProps> = ({ size = 23, color = 'black', ...props }) => {
  const height = (size * 8) / 23;
  return (
    <Svg
      width={size}
      height={height}
      viewBox="0 0 23 8"
      fill="none"
      {...props}
    >
      <Path
        d="M22.8503 4.12524C23.0499 3.92564 23.0499 3.60202 22.8503 3.40242L19.5976 0.149728C19.398 -0.0498735 19.0744 -0.0498735 18.8748 0.149728C18.6752 0.349329 18.6752 0.672947 18.8748 0.872548L21.7661 3.76383L18.8748 6.65511C18.6752 6.85471 18.6752 7.17833 18.8748 7.37793C19.0744 7.57753 19.398 7.57753 19.5976 7.37793L22.8503 4.12524ZM0 3.76383L-3.53711e-10 4.27494L22.4889 4.27494L22.4889 3.76383L22.4889 3.25272L3.53711e-10 3.25272L0 3.76383Z"
        fill={color}
      />
    </Svg>
  );
};

// 3. Thin Chevron pointing right
export const ChevronRightIcon: React.FC<IconProps> = ({ size = 15, color = 'black', ...props }) => {
  const width = (size * 10) / 15;
  return (
    <Svg
      width={width}
      height={size}
      viewBox="0 0 10 15"
      fill="none"
      {...props}
    >
      <Path
        d="M0.77589 0.77589L9.05172 7.5L0.77589 14.2241"
        stroke={color}
        strokeWidth="1.55172"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

// 4. Circle Right Arrow Button (Gray background)
export const ArrowRightCircleIcon: React.FC<IconProps> = ({ size = 19, color = '#626262', ...props }) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 19 19"
    fill="none"
    {...props}
  >
    <Circle cx="9.5" cy="9.5" r="9.5" fill="#E9E9E9" />
    <Path
      d="M13.3536 10.3536C13.5488 10.1583 13.5488 9.84171 13.3536 9.64645L10.1716 6.46447C9.97631 6.2692 9.65973 6.2692 9.46447 6.46447C9.2692 6.65973 9.2692 6.97631 9.46447 7.17157L12.2929 10L9.46447 12.8284C9.2692 13.0237 9.2692 13.3403 9.46447 13.5355C9.65973 13.7308 9.97631 13.7308 10.1716 13.5355L13.3536 10.3536ZM5 10V10.5L13 10.5V10V9.5L5 9.5V10Z"
      fill={color}
    />
  </Svg>
);

// 5. Circle Left Arrow Button (Gray background - rotated 180 degrees)
export const ArrowLeftCircleIcon: React.FC<IconProps> = ({ size = 19, color = '#626262', ...props }) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 19 19"
    fill="none"
    {...props}
  >
    <Circle cx="9.5" cy="9.5" r="9.5" fill="#E9E9E9" />
    <Path
      d="M13.3536 10.3536C13.5488 10.1583 13.5488 9.84171 13.3536 9.64645L10.1716 6.46447C9.97631 6.2692 9.65973 6.2692 9.46447 6.46447C9.2692 6.65973 9.2692 6.97631 9.46447 7.17157L12.2929 10L9.46447 12.8284C9.2692 13.0237 9.2692 13.3403 9.46447 13.5355C9.65973 13.7308 9.97631 13.7308 10.1716 13.5355L13.3536 10.3536ZM5 10V10.5L13 10.5V10V9.5L5 9.5V10Z"
      fill={color}
      transform="rotate(180 9.5 9.5)"
    />
  </Svg>
);

// 6. Notification Bell Icon (Gray background with Bell symbol)
export const BellIcon: React.FC<IconProps> = ({ size = 32, color = '#626262', ...props }) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    {...props}
  >
    <Circle cx="16" cy="16" r="16" fill="#F4F4F4" />
    <Path
      d="M16 8C13.24 8 11 10.24 11 13V18L9 20V21H23V20L21 18V13C21 10.24 18.76 8 16 8Z"
      fill={color}
    />
    <Path
      d="M14 23C14 24.1 14.9 25 16 25C17.1 25 18 24.1 18 23H14Z"
      fill={color}
    />
  </Svg>
);

// 7. Red Trash bin icon (Cart item delete)
export const TrashIcon: React.FC<IconProps> = ({ size = 15, color = '#F50404', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      d="M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V7H6V19ZM8 9H16V19H8V9ZM15.5 4L14.5 3H9.5L8.5 4H5V6H19V4H15.5Z"
      fill={color}
    />
  </Svg>
);

// 8. Thin back chevron (Left navigation)
export const ChevronLeftThinIcon: React.FC<IconProps> = ({ size = 15, color = 'black', ...props }) => {
  const width = (size * 10) / 15;
  return (
    <Svg
      width={width}
      height={size}
      viewBox="0 0 10 15"
      fill="none"
      {...props}
    >
      <Path
        d="M9.22411 0.77589L0.948278 7.5L9.22411 14.2241"
        stroke={color}
        strokeWidth="1.55172"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

// 9. Promo coupon ticket icon
export const PromoIcon: React.FC<IconProps> = ({ size = 16, color = '#909090', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      d="M20 8.5C20 7.67 19.33 7 18.5 7H5.5C4.67 7 4 7.67 4 8.5C4 9.33 4.67 10 5.5 10C6.33 10 7 10.67 7 11.5C7 12.33 6.33 13 5.5 13C4.67 13 4 13.67 4 14.5C4 15.33 4.67 16 5.5 16H18.5C19.33 16 20 15.33 20 14.5C20 13.67 19.33 13 18.5 13C17.67 13 17 12.33 17 11.5C17 10.67 17.67 10 18.5 10C19.33 10 20 9.33 20 8.5Z"
      fill={color}
    />
  </Svg>
);

// 10. Order Success Checkmark circle icon
export const SuccessCheckIcon: React.FC<IconProps> = ({ size = 70, color = '#008E1F', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 70 70" fill="none" {...props}>
    <Circle cx="35" cy="35" r="33" stroke={color} strokeWidth="4" />
    <Path
      d="M22 35L30 43L48 25"
      stroke={color}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

// 11. Order Ticket Icon
export const OrderTicketIcon: React.FC<IconProps> = ({ size = 20, color = '#5F6C72', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      d="M14 2H6C4.89 2 4 2.9 4 4V20C4 21.1 4.89 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2ZM13 9V3.5L18.5 9H13ZM16 15H8V13H16V15ZM16 19H8V17H16V19ZM10 11H8V9H10V11Z"
      fill={color}
    />
  </Svg>
);

// 12. Calendar Icon
export const CalendarIcon: React.FC<IconProps> = ({ size = 20, color = '#5F6C72', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      d="M19 4H18V2H16V4H8V2H6V4H5C3.89 4 3.01 4.9 3.01 6L3 20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4ZM19 20H5V10H19V20ZM9 14H7V12H9V14ZM13 14H11V12H13V14ZM17 14H15V12H17V14ZM9 18H7V16H9V18ZM13 18H11V16H13V18ZM17 18H15V16H17V18Z"
      fill={color}
    />
  </Svg>
);

// 13. Delivery Truck Icon
export const TruckIcon: React.FC<IconProps> = ({ size = 20, color = '#5F6C72', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      d="M20 8H17V4H3C1.9 4 1 4.9 1 6V17H3C3 18.66 4.34 20 6 20C7.66 20 9 18.66 9 17H15C15 18.66 16.34 20 18 20C19.66 20 21 18.66 21 17H23V12L20 8ZM6 18.5C5.17 18.5 4.5 17.83 4.5 17C4.5 16.17 5.17 15.5 6 15.5C6.83 15.5 7.5 16.17 7.5 17C7.5 17.83 6.83 18.5 6 18.5ZM18 18.5C17.17 18.5 16.5 17.83 16.5 17C16.5 16.17 17.17 15.5 18 15.5C18.83 15.5 19.5 16.17 19.5 17C19.5 17.83 18.83 18.5 18 18.5ZM17 12H15V9H17V12ZM19.5 12H18V9.5H19.5V12Z"
      fill={color}
    />
  </Svg>
);

// 14. Trust Badge: Free Shipping (Truck Outline)
export const TrustTruckIcon: React.FC<IconProps> = ({ size = 28, color = '#191C1F', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none" {...props}>
    <Path
      d="M2.5 9.5H19.5V20.5H2.5V9.5Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <Path
      d="M19.5 13.5H25.5L28.5 16.5V20.5H19.5V13.5Z"
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <Circle cx="8" cy="22" r="2.5" stroke={color} strokeWidth="1.5" fill="#FFFFFF" />
    <Circle cx="23" cy="22" r="2.5" stroke={color} strokeWidth="1.5" fill="#FFFFFF" />
    <Path d="M6 13.5H11" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
  </Svg>
);

// 15. Trust Badge: Premium Quality (Badge/Ribbon Seal)
export const TrustQualityIcon: React.FC<IconProps> = ({ size = 28, color = '#191C1F', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none" {...props}>
    <Circle cx="16" cy="13.5" r="8.5" stroke={color} strokeWidth="1.5" />
    <Path d="M12.5 13.5L15 16L19.5 11" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M12 21L9.5 28L13.5 26L16 28L15 21" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M20 21L22.5 28L18.5 26L16 28" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// 16. Trust Badge: Easy Returns (Package Box with Circular Arrow)
export const TrustReturnsIcon: React.FC<IconProps> = ({ size = 28, color = '#191C1F', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none" {...props}>
    <Path d="M11 12L16 9L21 12L16 15L11 12Z" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
    <Path d="M11 12V18L16 21V15" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
    <Path d="M21 12V18L16 21" stroke={color} strokeWidth="1.3" strokeLinejoin="round" />
    <Path d="M7 15.5C5.8 19 7.5 24 13.5 25.5C19.5 27 24.5 23 24.5 17C24.5 11 19.5 7 13.5 7.5C10 7.8 7.2 9.5 5.8 11.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" />
    <Path d="M5.5 8L6 12L10 11.5" stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

// 17. Trust Badge: Secure Payments (Padlock)
export const TrustSecureIcon: React.FC<IconProps> = ({ size = 28, color = '#191C1F', ...props }) => (
  <Svg width={size} height={size} viewBox="0 0 32 32" fill="none" {...props}>
    <Rect x="8.5" y="14" width="15" height="12" rx="2" stroke={color} strokeWidth="1.5" />
    <Path d="M11.5 14V10C11.5 7.51472 13.5147 5.5 16 5.5C18.4853 5.5 20.5 7.51472 20.5 10V14" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    <Circle cx="16" cy="19" r="1.2" fill={color} />
    <Path d="M16 20.2V22" stroke={color} strokeWidth="1.4" strokeLinecap="round" />
  </Svg>
);



