import React, { useRef, useState } from 'react';
import { View, ScrollView, TouchableOpacity, StyleSheet, NativeSyntheticEvent, NativeScrollEvent } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface SliderProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  itemWidth: number;
  gap?: number;
  contentContainerStyle?: any;
}

// Arrow Right Icon SVG
const ArrowRightIcon = () => (
  <Svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M5 12h14" />
    <Path d="M12 5l7 7-7 7" />
  </Svg>
);

// Arrow Left Icon SVG
const ArrowLeftIcon = () => (
  <Svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <Path d="M19 12H5" />
    <Path d="M12 19l-7-7 7-7" />
  </Svg>
);

export default function Slider<T>({
  items,
  renderItem,
  itemWidth,
  gap = 8,
  contentContainerStyle,
}: SliderProps<T>) {
  const scrollRef = useRef<ScrollView>(null);
  const [scrollX, setScrollX] = useState(0);
  const [contentWidth, setContentWidth] = useState(0);
  const [layoutWidth, setLayoutWidth] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    setScrollX(event.nativeEvent.contentOffset.x);
  };

  const handleNext = () => {
    const nextX = Math.min(scrollX + (itemWidth + gap) * 2, contentWidth - layoutWidth);
    scrollRef.current?.scrollTo({ x: nextX, animated: true });
  };

  const handlePrev = () => {
    const prevX = Math.max(scrollX - (itemWidth + gap) * 2, 0);
    scrollRef.current?.scrollTo({ x: prevX, animated: true });
  };

  const showNext = contentWidth > layoutWidth && scrollX + layoutWidth < contentWidth - 8;
  const showPrev = scrollX > 8;

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onContentSizeChange={(w) => setContentWidth(w)}
        onLayout={(e) => setLayoutWidth(e.nativeEvent.layout.width)}
        contentContainerStyle={[styles.scrollContent, { gap }, contentContainerStyle]}
      >
        {items.map((item, idx) => renderItem(item, idx))}
      </ScrollView>

      {/* Prev Button Overlay */}
      {showPrev && (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handlePrev}
          style={[styles.arrowBtn, styles.leftArrow]}
        >
          <ArrowLeftIcon />
        </TouchableOpacity>
      )}

      {/* Next Button Overlay */}
      {showNext && (
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleNext}
          style={[styles.arrowBtn, styles.rightArrow]}
        >
          <ArrowRightIcon />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    justifyContent: 'center',
  },
  scrollContent: {
    alignItems: 'center',
  },
  arrowBtn: {
    position: 'absolute',
    top: '50%',
    marginTop: -15,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EAEAEA',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 30,
  },
  leftArrow: {
    left: 2,
  },
  rightArrow: {
    right: 2,
  },
});
