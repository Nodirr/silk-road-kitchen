import React, { useState, useMemo, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { MENU_ITEMS } from '../../data/menu';
import { DishCard } from '../../components/menu/DishCard';
import { MenuItem } from '../../types/menu';
import { preOrderStore } from '../../store/preOrderStore';
import { ActiveBookingBanner } from '../../components/menu/ActiveBookingBanner';
import { PreOrderStatusBar } from '../../components/menu/PreOrderStatusBar';

export default function MenuScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [booking, setBooking] = useState(preOrderStore.getBooking());
  const [orderStats, setOrderStats] = useState({
    count: preOrderStore.getItemCount(),
    total: preOrderStore.getTotal()
  });

  useEffect(() => {
    return preOrderStore.subscribe(() => {
      setBooking(preOrderStore.getBooking());
      setOrderStats({
        count: preOrderStore.getItemCount(),
        total: preOrderStore.getTotal()
      });
    });
  }, []);

  // Derive unique categories from menu data
  const categories = useMemo(() => {
    const unique = Array.from(new Set(MENU_ITEMS.map(item => item.category)));
    return ['All', ...unique];
  }, []);

  // Filter items based on active category
  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter(item => item.category === activeCategory);
  }, [activeCategory]);

  const handleDishPress = (item: MenuItem) => {
    router.push(`/dish/${item.id}` as any);
  };

  const renderCategoryItem = ({ item }: { item: string }) => {
    const isActive = activeCategory === item;
    return (
      <TouchableOpacity
        style={[
          styles.categoryTab,
          isActive && styles.categoryTabActive
        ]}
        onPress={() => setActiveCategory(item)}
      >
        <Text style={[
          styles.categoryTabText,
          isActive && styles.categoryTabTextActive
        ]}>
          {item}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {booking.date && booking.time && (
        <ActiveBookingBanner date={booking.date} time={booking.time} />
      )}
      
      <View style={styles.header}>
        <Text style={TYPOGRAPHY.h1}>{booking.date ? 'Pre-order Menu' : 'Our Menu'}</Text>
      </View>

      <View style={styles.tabsContainer}>
        <FlatList
          data={categories}
          renderItem={renderCategoryItem}
          keyExtractor={item => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsList}
        />
      </View>

      <FlatList
        data={filteredItems}
        renderItem={({ item }) => (
          <DishCard item={item} onPress={handleDishPress} />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.menuList}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No dishes found in this category.</Text>
          </View>
        }
      />

      <PreOrderStatusBar itemCount={orderStats.count} total={orderStats.total} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  header: {
    padding: SPACING.lg,
    paddingTop: 0,
    backgroundColor: COLORS.cream,
  },
  tabsContainer: {
    backgroundColor: COLORS.cream,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
  },
  tabsList: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  categoryTab: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    marginRight: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    minHeight: 44,
    justifyContent: 'center',
  },
  categoryTabActive: {
    backgroundColor: COLORS.amber,
    borderColor: COLORS.amber,
  },
  categoryTabText: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
    color: COLORS.slate,
  },
  categoryTabTextActive: {
    color: COLORS.white,
  },
  menuList: {
    padding: SPACING.md,
    paddingBottom: 100, // Space for status bar
  },
  emptyContainer: {
    padding: SPACING.xxl,
    alignItems: 'center',
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    textAlign: 'center',
  },
});
