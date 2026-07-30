import React, { useState, useMemo } from 'react';
import { View, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { colors, spacing, radius, typography } from '../../theme';
import { SafeAreaContainer, ScreenContainer, Header, SearchBar, Divider, Text } from '../../components/ui';
import { SearchIcon, BellIcon } from '../../assets/images/icons/svgIcons';

interface OrderItem {
  title: string;
  size: string;
  color: string;
  qty: number;
  source: any;
}

interface CurrentOrder {
  id: string;
  date: string;
  estDelivery: string;
  status: string;
  items: OrderItem[];
  total: number;
}

interface PreviousOrder {
  id: string;
  date: string;
  deliveredDate: string;
  status: string;
  total: number;
}

// Hamburger SVG Menu Icon Component
const MenuIcon = () => (
  <View style={styles.hamburger}>
    <View style={styles.hamburgerLine} />
    <View style={[styles.hamburgerLine, { width: 16 }]} />
    <View style={styles.hamburgerLine} />
  </View>
);

export default function OrdersScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'All' | 'Current' | 'Previous' | 'Cancelled'>('All');

  // Hardcoded Orders dataset
  const currentOrdersList: CurrentOrder[] = [
    {
      id: 'ZARA-785412',
      date: '10 July, 2026',
      estDelivery: '15 - 18 July, 2026',
      status: 'Confirmed',
      items: [
        {
          title: 'Gradient Graphic T-shirt',
          size: 'Large',
          color: 'White',
          qty: 1,
          source: require('../../assets/images/home/product_striped.png'),
        },
        {
          title: 'Checkered Shirt',
          size: 'Medium',
          color: 'Red',
          qty: 1,
          source: require('../../assets/images/home/product_graphic.png'),
        },
      ],
      total: 6000,
    },
    {
      id: 'ZARA-785413',
      date: '10 July, 2026',
      estDelivery: '15 - 18 July, 2026',
      status: 'Confirmed',
      items: [
        {
          title: 'Gradient Graphic T-shirt',
          size: 'Large',
          color: 'White',
          qty: 1,
          source: require('../../assets/images/home/product_striped.png'),
        },
        {
          title: 'Checkered Shirt',
          size: 'Medium',
          color: 'Red',
          qty: 1,
          source: require('../../assets/images/home/product_graphic.png'),
        },
      ],
      total: 6000,
    },
  ];

  const previousOrdersList: PreviousOrder[] = [
    {
      id: 'ZARA-784812',
      date: '20 June, 2026',
      deliveredDate: '22 June, 2026',
      status: 'Delivered',
      total: 6000,
    },
    {
      id: 'ZARA-784812',
      date: '20 June, 2026',
      deliveredDate: '22 June, 2026',
      status: 'Delivered',
      total: 6000,
    },
  ];

  // Dynamic filter computation (useMemo optimized)
  const filteredCurrentOrders = useMemo(() => {
    if (activeTab === 'Previous' || activeTab === 'Cancelled') return [];
    return currentOrdersList.filter(
      (order) =>
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.items.some((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery, activeTab]);

  const filteredPreviousOrders = useMemo(() => {
    if (activeTab === 'Current' || activeTab === 'Cancelled') return [];
    return previousOrdersList.filter((order) =>
      order.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, activeTab]);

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
          <Text style={styles.breadcrumbActive}>My Orders</Text>
        </View>

        {/* Categories Tab selectors */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsScroll}
          contentContainerStyle={styles.tabsContainer}
        >
          {['All Orders', 'Current Orders', 'Previous Orders', 'Cancelled Orders'].map((tabLabel) => {
            const tabKey = tabLabel.split(' ')[0] as 'All' | 'Current' | 'Previous' | 'Cancelled';
            const isActive = activeTab === tabKey;
            return (
              <TouchableOpacity
                key={tabLabel}
                activeOpacity={0.8}
                onPress={() => setActiveTab(tabKey)}
                style={[styles.tabButton, isActive && styles.tabButtonActive]}
              >
                <Text
                  style={[styles.tabButtonText, isActive && styles.tabButtonTextActive]}
                >
                  {tabLabel}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Current Orders Section */}
        {filteredCurrentOrders.length > 0 && (
          <View style={styles.ordersSection}>
            <Text variant="sectionTitle" color={colors.primary.black} style={styles.sectionHeader}>
              Current Orders
            </Text>

            {filteredCurrentOrders.map((order, idx) => (
              <View key={`${order.id}-${idx}`} style={styles.orderCard}>
                {/* Header Information grid */}
                <View style={styles.orderCardHeader}>
                  <View style={styles.headerInfoCol}>
                    <Text style={styles.headerInfoLabel}>Order ID</Text>
                    <Text style={styles.headerInfoValue}>#{order.id}</Text>
                  </View>
                  <View style={styles.headerInfoCol}>
                    <Text style={styles.headerInfoLabel}>Order Date</Text>
                    <Text style={styles.headerInfoValue}>{order.date}</Text>
                  </View>
                  <View style={styles.headerInfoCol}>
                    <Text style={styles.headerInfoLabel}>Estimated Delivery</Text>
                    <Text style={[styles.headerInfoValue, styles.deliveryGreen]}>
                      {order.estDelivery}
                    </Text>
                  </View>
                  <View style={styles.headerInfoCol}>
                    <Text style={styles.headerInfoLabel}>Status</Text>
                    <Text style={[styles.headerInfoValue, styles.statusGreen]}>
                      {order.status}
                    </Text>
                  </View>
                </View>

                <Divider style={styles.cardDivider} />

                {/* Items & details columns grid */}
                <View style={styles.orderCardDetailsRow}>
                  {order.items.map((item, itemIdx) => (
                    <React.Fragment key={itemIdx}>
                      <View style={styles.itemColumn}>
                        <Image source={item.source} style={styles.itemImage} />
                        <View style={styles.itemMeta}>
                          <Text style={styles.itemTitle} numberOfLines={1}>
                            {item.title}
                          </Text>
                          <Text style={styles.itemLabel}>Size: {item.size}</Text>
                          <Text style={styles.itemLabel}>Color: {item.color}</Text>
                          <Text style={styles.itemLabel}>Qty: {item.qty}</Text>
                        </View>
                      </View>
                      <View style={styles.verticalDivider} />
                    </React.Fragment>
                  ))}

                  {/* Total price indicator box */}
                  <View style={styles.totalBox}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalPrice}>Rs {order.total.toLocaleString()}</Text>
                    <Text style={styles.totalItemsCount}>{order.items.length} Items</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Previous Orders Section */}
        {filteredPreviousOrders.length > 0 && (
          <View style={[styles.ordersSection, { marginTop: spacing.md }]}>
            <Text variant="sectionTitle" color={colors.primary.black} style={styles.sectionHeader}>
              Previous Orders
            </Text>

            {filteredPreviousOrders.map((order, idx) => (
              <View key={`${order.id}-${idx}`} style={styles.previousOrderRow}>
                <Text style={styles.prevOrderId}>#{order.id}</Text>
                <Text style={styles.prevOrderDate}>{order.date}</Text>
                <Text style={[styles.prevOrderDelivery, styles.deliveryGreen]}>
                  Delivered on {order.deliveredDate}
                </Text>
                <Text style={[styles.prevOrderStatus, styles.statusGreen]}>{order.status}</Text>
                <Text style={styles.prevOrderTotal}>Rs {order.total.toLocaleString()}</Text>
              </View>
            ))}
          </View>
        )}

        {filteredCurrentOrders.length === 0 && filteredPreviousOrders.length === 0 && (
          <View style={styles.emptyState}>
            <Text variant="bodyBold" color={colors.transparency.bodyText}>
              No orders found
            </Text>
          </View>
        )}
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
  tabsScroll: {
    paddingHorizontal: spacing.layoutMargin,
    marginBottom: spacing.md,
    maxHeight: 36,
    flexGrow: 0,
  },
  tabsContainer: {
    paddingRight: spacing.layoutMargin * 2,
  },
  tabButton: {
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: radius.circle,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs - 2,
    marginRight: spacing.xs,
    backgroundColor: colors.background.primary,
    height: 24,
    justifyContent: 'center',
  },
  tabButtonActive: {
    backgroundColor: colors.primary.black,
    borderColor: colors.primary.black,
  },
  tabButtonText: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 9,
    color: colors.transparency.bodyText,
  },
  tabButtonTextActive: {
    color: colors.primary.white,
    fontWeight: typography.weights.bold,
  },
  ordersSection: {
    marginBottom: spacing.md,
  },
  sectionHeader: {
    paddingHorizontal: spacing.layoutMargin,
    fontFamily: typography.families.serif,
    fontSize: 18,
    color: colors.primary.black,
    marginBottom: spacing.md,
  },
  orderCard: {
    marginHorizontal: spacing.layoutMargin,
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.background.primary,
    marginBottom: spacing.md,
  },
  orderCardHeader: {
    flexDirection: 'row',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    justifyContent: 'space-between',
  },
  headerInfoCol: {
    flex: 1,
  },
  headerInfoLabel: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: 2,
  },
  headerInfoValue: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    color: colors.transparency.bodyText,
  },
  deliveryGreen: {
    color: '#008E1F',
  },
  statusGreen: {
    color: '#008E1F',
    fontWeight: '700',
  },
  cardDivider: {
    marginVertical: 0,
    backgroundColor: colors.border.light,
  },
  orderCardDetailsRow: {
    flexDirection: 'row',
    padding: spacing.md,
    alignItems: 'center',
  },
  itemColumn: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemImage: {
    width: 36,
    height: 36,
    borderRadius: 4,
    backgroundColor: colors.neutrals.offWhite,
    resizeMode: 'cover',
  },
  itemMeta: {
    flex: 1,
    marginLeft: spacing.xs,
  },
  itemTitle: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: 2,
  },
  itemLabel: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 7,
    color: colors.transparency.bodyText,
    marginBottom: 1,
  },
  verticalDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border.light,
    marginHorizontal: spacing.xs,
  },
  totalBox: {
    width: 80,
    height: 50,
    backgroundColor: colors.neutrals.mutedGray,
    borderRadius: 6,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalLabel: {
    fontFamily: typography.families.sans,
    fontSize: 8,
    color: colors.transparency.bodyText,
    marginBottom: 2,
  },
  totalPrice: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 9,
    fontWeight: '700',
    color: colors.primary.black,
    marginBottom: 1,
  },
  totalItemsCount: {
    fontFamily: typography.families.sans,
    fontSize: 7,
    color: colors.transparency.bodyText,
  },
  previousOrderRow: {
    marginHorizontal: spacing.layoutMargin,
    borderWidth: 1,
    borderColor: colors.border.medium,
    borderRadius: 14,
    backgroundColor: colors.background.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  prevOrderId: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
    color: colors.primary.black,
  },
  prevOrderDate: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    color: colors.transparency.bodyText,
  },
  prevOrderDelivery: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
  },
  prevOrderStatus: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 8,
    fontWeight: '700',
  },
  prevOrderTotal: {
    fontFamily: typography.families.sansSecondary,
    fontSize: 9,
    fontWeight: '700',
    color: colors.primary.black,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
});
