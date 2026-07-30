import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Image, ImageBackground, TouchableOpacity, TextInput } from 'react-native';
import { colors, spacing, radius, typography, fontStyles } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Header, SearchBar, Card, Button, Avatar, Text, Divider } from '../../components/ui';
import {
  SearchIcon,
  ArrowRightLongIcon,
  ChevronRightIcon,
  ArrowRightCircleIcon,
  ArrowLeftCircleIcon,
  BellIcon,
  ChevronLeftThinIcon,
} from '../../assets/images/icons/svgIcons';
import { cartStore } from '../../utils/cartStore';
import Slider from '../../components/common/Slider';

// Local images downloaded directly from Figma design assets
const IMAGES = {
  categories: [
    { id: '1', name: 'Casual', source: require('../../assets/images/home/casual.png') },
    { id: '2', name: 'Litter Star Dress', source: require('../../assets/images/home/dress.png') },
    { id: '3', name: 'Pants', source: require('../../assets/images/home/pants.png') },
    { id: '4', name: 'T-Shirts', source: require('../../assets/images/home/tees.png') },
    { id: '5', name: 'Sweaters', source: require('../../assets/images/home/sweaters.png') },
    { id: '6', name: 'Plain Shirts', source: require('../../assets/images/home/plain_shirts.png') },
    { id: '7', name: 'Toddler Tracksuit', source: require('../../assets/images/home/toddler.png') },
    { id: '8', name: 'Sweaters', source: require('../../assets/images/home/accessories.png') },
  ],
  shopByCategories: [
    { id: '1', name: 'SHIRT', source: require('../../assets/images/home/shop_shirt.png') },
    { id: '2', name: 'DENIM', source: require('../../assets/images/home/shop_denim.png') },
    { id: '3', name: 'TEES', source: require('../../assets/images/home/shop_tees.png') },
    { id: '4', name: 'PANTS', source: require('../../assets/images/home/shop_pants.png') },
    { id: '5', name: 'SWEATERS', source: require('../../assets/images/home/shop_sweaters.png') },
  ],
  trendsetters: [
    {
      id: '1',
      title: "Brown Women's Sweater",
      price: 'RS 3,500',
      originalPrice: 'RS 4,000',
      rating: 5.0,
      source: require('../../assets/images/home/trend_brown.png'),
    },
    {
      id: '2',
      title: 'Grey Chunky Cardigan',
      price: 'RS 3,500',
      rating: 5.0,
      source: require('../../assets/images/home/trend_grey.png'),
    },
    {
      id: '3',
      title: 'The Gradient Alpaca Crew',
      price: 'RS 3,500',
      rating: 4.8,
      source: require('../../assets/images/home/trend_alpaca.png'),
    },
    {
      id: '4',
      title: "Brown Women's Sweater (Alt)",
      price: 'RS 3,500',
      originalPrice: 'RS 4,000',
      rating: 5.0,
      source: require('../../assets/images/home/trend_brown.png'),
    },
    {
      id: '5',
      title: 'Grey Chunky Cardigan (Alt)',
      price: 'RS 3,500',
      rating: 5.0,
      source: require('../../assets/images/home/trend_grey.png'),
    },
    {
      id: '6',
      title: 'The Gradient Alpaca Crew (Alt)',
      price: 'RS 3,500',
      rating: 4.8,
      source: require('../../assets/images/home/trend_alpaca.png'),
    },
  ],
  bannerProduct: require('../../assets/images/home/banner_product.png'),
  products: [
    {
      id: '1',
      title: 'Vertical Striped Shirt',
      price: 'RS 3,500',
      originalPrice: 'RS 4,000',
      rating: 5.0,
      source: require('../../assets/images/home/product_striped.png'),
    },
    {
      id: '2',
      title: 'Courage Graphic T-shirt',
      price: 'RS 3,500',
      rating: 5.0,
      source: require('../../assets/images/home/product_graphic.png'),
    },
    {
      id: '3',
      title: 'Loose Fit Bermuda Shorts',
      price: 'RS 3,500',
      rating: 4.8,
      source: require('../../assets/images/home/product_shorts.png'),
    },
    {
      id: '4',
      title: 'Vertical Striped Shirt (Alt)',
      price: 'RS 3,500',
      originalPrice: 'RS 4,000',
      rating: 5.0,
      source: require('../../assets/images/home/product_striped.png'),
    },
    {
      id: '5',
      title: 'Courage Graphic T-shirt (Alt)',
      price: 'RS 3,500',
      rating: 5.0,
      source: require('../../assets/images/home/product_graphic.png'),
    },
    {
      id: '6',
      title: 'Loose Fit Bermuda Shorts (Alt)',
      price: 'RS 3,500',
      rating: 4.8,
      source: require('../../assets/images/home/product_shorts.png'),
    },
  ],
  highlights: {
    newArrivals: require('../../assets/images/home/new_arrivals.png'),
    bestSellers: require('../../assets/images/home/best_sellers.png'),
  },
};

// Render star ratings helper
const Stars = ({ rating }: { rating: number }) => {
  const starsArray = [];
  const fullStars = Math.floor(rating);
  for (let i = 1; i <= 5; i++) {
    starsArray.push(
      <Text
        key={i}
        style={{
          color: i <= fullStars ? '#FCBD01' : '#E0E0E0',
          fontSize: 7,
          marginRight: 0.5,
        }}
      >
        ★
      </Text>
    );
  }
  return (
    <View style={styles.starsWrapper}>
      <View style={styles.starsRow}>{starsArray}</View>
      <Text style={styles.starsText}>{rating.toFixed(1)}/5</Text>
    </View>
  );
};

// Hamburger SVG Menu Icon Component
const MenuIcon = () => (
  <View style={styles.hamburger}>
    <View style={styles.hamburgerLine} />
    <View style={[styles.hamburgerLine, { width: 16 }]} />
    <View style={styles.hamburgerLine} />
  </View>
);

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews'>('details');
  const [selectedSize, setSelectedSize] = useState<string>('Large');
  const [selectedColor, setSelectedColor] = useState<string>('Brown');
  const [addedMessage, setAddedMessage] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    if (activeProduct) {
      cartStore.addToCart({
        id: activeProduct.id,
        title: activeProduct.title,
        price: 3500, // standard price
        size: selectedSize,
        color: selectedColor,
        quantity: quantity,
        source: activeProduct.source,
      } as any);
      setAddedMessage(true);
      setTimeout(() => setAddedMessage(false), 2000);
    }
  };

  if (activeProduct) {
    return (
      <SafeAreaContainer>
        <Header
          title="Product Details"
          leftIcon={<ChevronLeftThinIcon size={15} color={colors.primary.black} />}
          onLeftPress={() => {
            setActiveProduct(null);
            setAddedMessage(false);
            setQuantity(1);
          }}
          rightIcon={<BellIcon size={32} />}
          onRightPress={() => {}}
        />

        <ScreenContainer scrollable style={styles.screenContainer} contentContainerStyle={styles.content}>
          
          {/* Breadcrumbs */}
          <View style={styles.breadcrumbRow}>
            <Text style={styles.breadcrumbText}>Home </Text>
            <Text style={styles.breadcrumbSeparator}>&gt; </Text>
            <Text style={styles.breadcrumbText}>Shop </Text>
            <Text style={styles.breadcrumbSeparator}>&gt; </Text>
            <Text style={styles.breadcrumbActive}>{activeProduct.title}</Text>
          </View>

          {/* Core Layout Split */}
          <View style={styles.detailsRow}>
            {/* Left Column: Product Image Panel */}
            <View style={styles.leftProductPanel}>
              <Image source={activeProduct.source} style={styles.largeProductImage} />
              <View style={styles.thumbnailList}>
                <Image source={activeProduct.source} style={[styles.thumbnailImage, styles.thumbnailActive]} />
                <Image source={activeProduct.source} style={styles.thumbnailImage} />
                <Image source={activeProduct.source} style={styles.thumbnailImage} />
              </View>
            </View>

            {/* Right Column: Customizer Panel */}
            <View style={styles.rightControlPanel}>
              <Text variant="sectionTitle" style={styles.detailsTitle}>{activeProduct.title}</Text>
              
              {/* Star rating alignment */}
              <View style={styles.ratingRow}>
                <Stars rating={activeProduct.rating || 5.0} />
                <Text style={styles.ratingValueText}>{activeProduct.rating || '5.0'}/5</Text>
              </View>

              <Text style={styles.detailsPrice}>{activeProduct.price || 'RS 3,500'}</Text>
              <Text style={styles.detailsDescription}>
                A classic everyday wear shirt made from soft premium linen fabric. Clean cuts, regular fit, and comfortable silhouette suitable for any styling season.
              </Text>

              <Divider style={styles.panelDivider} />

              {/* Color selector bubble options */}
              <Text style={styles.optionLabel}>Select Color</Text>
              <View style={styles.colorsRow}>
                {['Brown', 'Grey', 'Navy'].map((color) => {
                  const isSelected = selectedColor === color;
                  let bgVal = '#8B5A2B';
                  if (color === 'Grey') bgVal = '#808080';
                  if (color === 'Navy') bgVal = '#000080';

                  return (
                    <TouchableOpacity
                      key={color}
                      activeOpacity={0.8}
                      onPress={() => setSelectedColor(color)}
                      style={[
                        styles.colorBubble,
                        { backgroundColor: bgVal },
                        isSelected && styles.colorBubbleSelected,
                      ]}
                    />
                  );
                })}
              </View>

              <Divider style={styles.panelDivider} />

              {/* Size selectors pill buttons */}
              <Text style={styles.optionLabel}>Choose Size</Text>
              <View style={styles.sizesRow}>
                {['Small', 'Medium', 'Large', 'X-Large'].map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <TouchableOpacity
                      key={size}
                      activeOpacity={0.8}
                      onPress={() => setSelectedSize(size)}
                      style={[styles.sizePill, isSelected && styles.sizePillActive]}
                    >
                      <Text style={[styles.sizePillText, isSelected && styles.sizePillTextActive]}>
                        {size}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Divider style={styles.panelDivider} />

              {/* Quantity selector and Add-to-cart row */}
              <View style={styles.cartActionRow}>
                <View style={styles.quantityContainer}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setQuantity((q) => Math.max(1, q - 1))}
                    style={styles.quantityBtn}
                  >
                    <Text style={styles.quantityBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.quantityVal}>{quantity}</Text>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => setQuantity((q) => q + 1)}
                    style={styles.quantityBtn}
                  >
                    <Text style={styles.quantityBtnText}>+</Text>
                  </TouchableOpacity>
                </View>

                <Button
                  title="Add To Cart"
                  onPress={handleAddToCart}
                  style={styles.addToCartBtn}
                />
              </View>

              {addedMessage && (
                <Text style={[styles.addedMessageText, { color: colors.accents.green }]}>
                  Added to cart successfully!
                </Text>
              )}
            </View>
          </View>

          {/* Details & Reviews Tabs layout block */}
          <View style={styles.tabsSection}>
            <View style={styles.detailsTabBar}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setActiveTab('details')}
                style={[styles.detailsTabItem, activeTab === 'details' && styles.detailsTabActive]}
              >
                <Text style={[styles.detailsTabText, activeTab === 'details' && styles.detailsTabTextActive]}>
                  Product Details
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setActiveTab('reviews')}
                style={[styles.detailsTabItem, activeTab === 'reviews' && styles.detailsTabActive]}
              >
                <Text style={[styles.detailsTabText, activeTab === 'reviews' && styles.detailsTabTextActive]}>
                  Rating & Reviews (2)
                </Text>
              </TouchableOpacity>
            </View>

            {activeTab === 'details' ? (
              <View style={styles.tabContentContainer}>
                <Text style={styles.tabTextContent}>
                  Upgrade your wardrobe with this stylish linen product. Made from premium linen fabric, it provides breathable comfort all day long.
                </Text>
              </View>
            ) : (
              <View style={styles.tabContentContainer}>
                {/* Review 1 */}
                <View style={styles.reviewCard}>
                  <View style={styles.reviewMeta}>
                    <Stars rating={5.0} />
                  </View>
                  <View style={styles.reviewerNameRow}>
                    <Text style={styles.reviewerName}>Ahmad</Text>
                    <View style={styles.verifiedCheck}>
                      <Text style={styles.verifiedText}>✓</Text>
                    </View>
                  </View>
                  <Text style={styles.reviewQuote}>
                    "The fabric quality is absolutely amazing. Super lightweight and comfortable. Perfectly matched the size chart!"
                  </Text>
                </View>

                {/* Review 2 */}
                <View style={styles.reviewCard}>
                  <View style={styles.reviewMeta}>
                    <Stars rating={5.0} />
                  </View>
                  <View style={styles.reviewerNameRow}>
                    <Text style={styles.reviewerName}>Sara K.</Text>
                    <View style={styles.verifiedCheck}>
                      <Text style={styles.verifiedText}>✓</Text>
                    </View>
                  </View>
                  <Text style={styles.reviewQuote}>
                    "Very premium look. Perfect linen texture. Will definitely order in other colors too."
                  </Text>
                </View>
              </View>
            )}
          </View>

        </ScreenContainer>
      </SafeAreaContainer>
    );
  }

  // DEFAULT RENDER: Authenticated Home Feed Page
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
        
        {/* Search Bar section */}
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
          <Text style={styles.breadcrumbActive}>Shop</Text>
        </View>

        {/* Circular Categories Row Slider */}
        <View style={styles.categoriesSliderWrapper}>
          <Slider
            items={IMAGES.categories}
            itemWidth={55}
            gap={8}
            contentContainerStyle={{ paddingHorizontal: spacing.layoutMargin }}
            renderItem={(cat: any) => (
              <View key={cat.id} style={styles.catCircleItem}>
                <View style={styles.catCircleWrapper}>
                  <Image source={cat.source} style={styles.catCircleImage} />
                </View>
                <Text style={styles.catCircleText} numberOfLines={1}>{cat.name}</Text>
              </View>
            )}
          />
        </View>

        {/* Shop By Category Horizontal Row Slider */}
        <Text variant="sectionTitle" color={colors.primary.black} style={styles.sectionHeader}>
          Shop by Category
        </Text>
        <View style={styles.shopBySliderWrapper}>
          <Slider
            items={IMAGES.shopByCategories}
            itemWidth={65}
            gap={8}
            contentContainerStyle={{ paddingHorizontal: spacing.layoutMargin }}
            renderItem={(item: any) => (
              <View key={item.id} style={styles.shopByItemCard}>
                <Image source={item.source} style={styles.shopByItemImage} />
                <View style={styles.shopByItemFooter}>
                  <Text style={styles.shopByItemLabel}>{item.name}</Text>
                </View>
              </View>
            )}
          />
        </View>

        {/* Trendsetting Collection Highlights Section Slider */}
        <View style={styles.trendsettersSection}>
          <View style={styles.sectionHeaderRow}>
            <Text variant="sectionTitle" color={colors.primary.black} style={styles.trendHeader}>
              Trendsetting Collection Highlights
            </Text>
            <TouchableOpacity activeOpacity={0.8} style={styles.viewAllBtn}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <Slider
            items={IMAGES.trendsetters}
            itemWidth={120}
            gap={12}
            renderItem={(item: any) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                onPress={() => setActiveProduct(item)}
                style={styles.productSliderCard}
              >
                <Image source={item.source} style={styles.productSliderImage} />
                <View style={styles.productSliderContent}>
                  <Text style={styles.productSliderTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Stars rating={item.rating} />
                  <View style={styles.priceRow}>
                    <Text style={styles.productSliderPrice}>{item.price}</Text>
                    {item.originalPrice && (
                      <Text style={styles.originalPriceText}>{item.originalPrice}</Text>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* 4. Product of the Day Banner */}
        <View style={styles.potdContainer}>
          {/* Left Columns details */}
          <View style={styles.potdDetailsCol}>
            <Text style={styles.potdSubtitle}>SALE UPTO 60%</Text>
            <Text style={styles.potdTitle}>Product of the day</Text>
            <Text style={styles.potdDesc}>
              "Today's featured product, now 60% off, is the ultimate steal you've been waiting for! Grab it before it's gone!"
            </Text>

            {/* Countdown timer row */}
            <View style={styles.timerRow}>
              {[
                { val: '00', label: 'Days' },
                { val: '12', label: 'Hours' },
                { val: '29', label: 'Minutes' },
                { val: '59', label: 'Second' },
              ].map((t, idx) => (
                <View key={idx} style={styles.timerBlock}>
                  <Text style={styles.timerVal}>{t.val}</Text>
                  <Text style={styles.timerLabel}>{t.label}</Text>
                </View>
              ))}
            </View>

            {/* Shop now outline button */}
            <TouchableOpacity activeOpacity={0.8} onPress={() => {}} style={styles.potdBtn}>
              <Text style={styles.potdBtnText}>Shop Now</Text>
              <Text style={styles.potdBtnArrow}>————→</Text>
            </TouchableOpacity>
          </View>

          {/* Right model image */}
          <Image
            source={require('../../assets/images/home/banner_left_model.png')}
            style={styles.potdImage}
          />
        </View>

        {/* Top Selling Section Slider */}
        <View style={styles.trendsettersSection}>
          <View style={styles.sectionHeaderRow}>
            <Text variant="sectionTitle" color={colors.primary.black} style={styles.trendHeader}>
              Top Selling
            </Text>
            <TouchableOpacity activeOpacity={0.8} style={styles.viewAllBtn}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          <Slider
            items={IMAGES.products}
            itemWidth={120}
            gap={12}
            renderItem={(item: any) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.9}
                onPress={() => setActiveProduct(item)}
                style={styles.productSliderCard}
              >
                <Image source={item.source} style={styles.productSliderImage} />
                <View style={styles.productSliderContent}>
                  <Text style={styles.productSliderTitle} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Stars rating={item.rating} />
                  <View style={styles.priceRow}>
                    <Text style={styles.productSliderPrice}>{item.price}</Text>
                    {item.originalPrice && (
                      <Text style={styles.originalPriceText}>{item.originalPrice}</Text>
                    )}
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Wardrobe highlights grid Banner (New Arrivals & Best Sellers) */}
        <View style={styles.highlightsGrid}>
          <View style={styles.highlightCard}>
            <Image source={IMAGES.highlights.newArrivals} style={styles.highlightImage} />
            <View style={styles.highlightOverlay}>
              <Text style={styles.highlightLabel}>@New Arrivals</Text>
            </View>
          </View>
          <View style={styles.highlightCard}>
            <Image source={IMAGES.highlights.bestSellers} style={styles.highlightImage} />
            <View style={styles.highlightOverlay}>
              <Text style={styles.highlightLabel}>Best-Sellers</Text>
            </View>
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
  categoriesSliderWrapper: {
    marginBottom: spacing.md,
    marginTop: spacing.xs,
  },
  catCircleItem: {
    width: 55,
    alignItems: 'center',
  },
  catCircleWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    backgroundColor: '#F3F4F6',
    marginBottom: 4,
  },
  catCircleImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  catCircleText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 7,
    color: '#333333',
    textAlign: 'center',
  },
  sectionHeader: {
    paddingHorizontal: spacing.layoutMargin,
    fontFamily: typography.families.serif,
    fontSize: 13,
    color: colors.primary.black,
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  shopBySliderWrapper: {
    marginBottom: spacing.xl,
  },
  shopByItemCard: {
    width: 65,
    height: 90,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
  },
  shopByItemImage: {
    width: '100%',
    height: '75%',
    resizeMode: 'cover',
  },
  shopByItemFooter: {
    height: '25%',
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shopByItemLabel: {
    color: '#FFFFFF',
    fontFamily: typography.families.sansSecondary,
    fontSize: 6,
    fontWeight: '700',
  },
  trendsettersSection: {
    paddingHorizontal: spacing.layoutMargin,
    marginBottom: spacing.xl,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  trendHeader: {
    fontFamily: typography.families.serif,
    fontSize: 13,
    color: colors.primary.black,
    flex: 1,
    marginRight: spacing.sm,
  },
  viewAllBtn: {
    borderWidth: 0.8,
    borderColor: '#D0D0D0',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  viewAllText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
    color: '#000000',
  },
  productSliderCard: {
    width: 120,
    backgroundColor: 'transparent',
    overflow: 'hidden',
  },
  productSliderImage: {
    width: '100%',
    height: 150,
    borderRadius: 28,
    resizeMode: 'cover',
    backgroundColor: '#F3F4F6',
  },
  productSliderContent: {
    paddingHorizontal: 2,
    paddingTop: 6,
  },
  productSliderTitle: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8.5,
    fontWeight: '400',
    color: '#222222',
    marginBottom: 2,
  },
  productSliderPrice: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8.5,
    fontWeight: '700',
    color: '#000000',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  originalPriceText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    color: '#888888',
    textDecorationLine: 'line-through',
  },
  potdContainer: {
    backgroundColor: '#FCD3D7',
    borderRadius: 12,
    marginHorizontal: spacing.layoutMargin,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
    overflow: 'hidden',
    height: 180,
  },
  potdDetailsCol: {
    flex: 1.3,
    paddingRight: spacing.xs,
  },
  potdSubtitle: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 7,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 2,
  },
  potdTitle: {
    fontFamily: typography.families.serif,
    fontSize: 16,
    color: colors.primary.black,
    marginBottom: 4,
  },
  potdDesc: {
    fontFamily: typography.families.sans,
    fontSize: 7,
    color: '#333333',
    lineHeight: 10,
    marginBottom: spacing.sm,
  },
  timerRow: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: spacing.md,
  },
  timerBlock: {
    width: 38,
    height: 38,
    borderRadius: 0,
    borderWidth: 1,
    borderColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerVal: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.black,
  },
  timerLabel: {
    fontFamily: typography.families.sans,
    fontSize: 5,
    color: '#000000',
    marginTop: 1,
  },
  potdBtn: {
    borderWidth: 1,
    borderColor: '#000000',
    height: 38,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    width: '100%',
    borderRadius: 0,
    backgroundColor: 'transparent',
  },
  potdBtnText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary.black,
  },
  potdBtnArrow: {
    fontFamily: typography.families.sans,
    fontSize: 11,
    color: colors.primary.black,
  },
  potdImage: {
    flex: 0.7,
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 8,
    marginLeft: spacing.xs,
  },
  highlightsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.layoutMargin,
    marginBottom: spacing.xl,
  },
  highlightCard: {
    width: '48.5%',
    height: 140,
    borderRadius: 18,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: colors.neutrals.offWhite,
  },
  highlightImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  highlightOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  highlightLabel: {
    color: colors.primary.white,
    fontFamily: typography.families.serif,
    fontSize: 13,
    fontWeight: '700',
  },
  starsWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
    marginTop: 2,
  },
  starsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 4,
  },
  starsText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 6,
    color: '#000000',
  },

  // Detail View Styles
  detailsRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.layoutMargin,
    marginTop: spacing.sm,
  },
  leftProductPanel: {
    flex: 1.1,
    marginRight: spacing.md,
  },
  largeProductImage: {
    width: '100%',
    height: 240,
    borderRadius: 14,
    resizeMode: 'cover',
    backgroundColor: colors.neutrals.offWhite,
  },
  thumbnailList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  thumbnailImage: {
    width: '31%',
    height: 50,
    borderRadius: 8,
    resizeMode: 'cover',
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: colors.neutrals.offWhite,
  },
  thumbnailActive: {
    borderColor: colors.primary.black,
  },
  rightControlPanel: {
    flex: 0.9,
    justifyContent: 'flex-start',
  },
  detailsTitle: {
    fontSize: 18,
    color: colors.primary.black,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  ratingValueText: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    color: colors.transparency.bodyText,
    marginLeft: spacing.xs,
  },
  detailsPrice: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: spacing.xs,
  },
  detailsDescription: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    color: colors.transparency.bodyText,
    lineHeight: 12,
    marginBottom: spacing.xs,
  },
  panelDivider: {
    marginVertical: spacing.xs,
    backgroundColor: colors.border.light,
  },
  colorsRow: {
    flexDirection: 'row',
    marginTop: 4,
  },
  colorBubble: {
    width: 22,
    height: 22,
    borderRadius: 11,
    marginRight: spacing.xs,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorBubbleSelected: {
    borderColor: colors.primary.black,
  },
  sizesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  sizePill: {
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
    backgroundColor: colors.background.primary,
  },
  sizePillActive: {
    backgroundColor: colors.primary.black,
    borderColor: colors.primary.black,
  },
  sizePillText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    color: colors.transparency.bodyText,
  },
  sizePillTextActive: {
    color: colors.primary.white,
    fontWeight: '700',
  },
  cartActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: radius.pill,
    height: 28,
    paddingHorizontal: spacing.xs,
    marginRight: spacing.xs,
    backgroundColor: colors.neutrals.mutedGray,
  },
  quantityBtn: {
    width: 18,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityBtnText: {
    fontFamily: typography.families.sans,
    fontSize: 10,
    fontWeight: '700',
    color: colors.primary.black,
  },
  quantityVal: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    paddingHorizontal: spacing.xs,
    color: colors.primary.black,
  },
  addToCartBtn: {
    flex: 1,
    height: 28,
  },
  detailsTabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
    marginTop: spacing.xl,
    paddingHorizontal: spacing.layoutMargin,
  },
  detailsTabItem: {
    paddingVertical: spacing.xs,
    marginRight: spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  detailsTabActive: {
    borderBottomColor: colors.primary.black,
  },
  detailsTabText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 9,
    color: colors.transparency.bodyText,
  },
  detailsTabTextActive: {
    color: colors.primary.black,
    fontWeight: '700',
  },
  tabContentContainer: {
    paddingHorizontal: spacing.layoutMargin,
    paddingVertical: spacing.md,
  },
  tabTextContent: {
    fontFamily: typography.families.sans,
    fontSize: 9,
    lineHeight: 14,
    color: colors.transparency.bodyText,
  },
  reviewCard: {
    borderWidth: 1,
    borderColor: colors.border.light,
    borderRadius: 18,
    padding: spacing.md,
    backgroundColor: colors.background.primary,
    marginBottom: spacing.sm,
  },
  reviewMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  reviewerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  reviewerName: {
    fontSize: 9,
    fontFamily: typography.families.sans,
    fontWeight: typography.weights.bold,
    color: colors.primary.black,
  },
  verifiedCheck: {
    backgroundColor: '#008E1F',
    borderRadius: 6,
    width: 12,
    height: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  verifiedText: {
    color: colors.primary.white,
    fontSize: 8,
    fontWeight: 'bold',
    marginTop: -1,
  },
  reviewQuote: {
    fontSize: 9,
    lineHeight: 14,
    color: colors.transparency.bodyText,
    fontStyle: 'italic',
  },
  addedMessageText: {
    marginTop: spacing.sm,
    textAlign: 'center',
    fontSize: 10,
  },
  optionLabel: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 9,
    fontWeight: '700',
    color: colors.primary.black,
    marginTop: spacing.xs,
    marginBottom: 4,
  },
  tabsSection: {
    marginTop: spacing.md,
  },
});
