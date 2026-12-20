import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  SafeAreaView 
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { MENU_ITEMS } from '../../data/menu';
import { DishCard } from '../../components/menu/DishCard';
import { MenuItem } from '../../types/menu';

export default function MenuScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Check if we have an active booking session (pre-order mode)
  const isPreOrder = !!params.tableId;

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
      {isPreOrder && (
        <View style={styles.preOrderBanner}>
          <Text style={styles.preOrderText}>
            Pre-ordering for {params.bookingGuests} guests on {params.bookingDate} at {params.bookingTime}
          </Text>
        </View>
      )}
      
      <View style={styles.header}>
        <Text style={TYPOGRAPHY.h1}>{isPreOrder ? 'Pre-order Menu' : 'Our Menu'}</Text>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  preOrderBanner: {
    backgroundColor: COLORS.amber,
    padding: SPACING.sm,
    alignItems: 'center',
  },
  preOrderText: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
  header: {
    padding: SPACING.lg,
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
    minHeight: 44, // Reasonable height for tabs, while maintaining 52px targets for main buttons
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
