import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY, formatUZS } from '../../constants/theme';
import { MENU_ITEMS } from '../../data/menu';
import { QuantitySelector } from '../../components/menu/QuantitySelector';
import { preOrderStore } from '../../store/preOrderStore';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  const dish = MENU_ITEMS.find((item) => item.id === id);

  if (!dish) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Stack.Screen options={{ title: 'Dish Not Found', headerLeft: () => null }} />
        <Ionicons name="alert-circle-outline" size={64} color={COLORS.gray} />
        <Text style={styles.errorText}>Oops! This dish doesn't exist.</Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const handleAddToPreOrder = () => {
    preOrderStore.addItem(dish, quantity);
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: dish.name,
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.headerIcon}>
              <Ionicons name="arrow-back" size={24} color={COLORS.slate} />
            </TouchableOpacity>
          ),
        }} 
      />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={dish.image} style={styles.image} resizeMode="cover" />
        
        <View style={styles.detailsContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.name}>{dish.name}</Text>
            <View style={styles.prepBadge}>
              <Ionicons name="time-outline" size={18} color={COLORS.gray} />
              <Text style={styles.prepText}>{dish.prepTime} min</Text>
            </View>
          </View>

          <Text style={styles.price}>{formatUZS(dish.price)}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{dish.description}</Text>
          
          <Text style={styles.sectionTitle}>Ingredients</Text>
          <Text style={styles.ingredients}>{dish.ingredients.join(', ')}</Text>
          
          <View style={styles.divider} />
          
          <View style={styles.orderSection}>
            <Text style={styles.quantityLabel}>Quantity</Text>
            <QuantitySelector 
              quantity={quantity} 
              onIncrement={() => setQuantity(q => Math.min(20, q + 1))}
              onDecrement={() => setQuantity(q => Math.max(1, q - 1))}
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={handleAddToPreOrder}
        >
          <Text style={styles.addButtonText}>Add to Pre-order</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  headerIcon: {
    marginLeft: SPACING.md,
    padding: SPACING.xs,
  },
  image: {
    width: '100%',
    height: 300,
    backgroundColor: COLORS.lightGray,
  },
  detailsContainer: {
    padding: SPACING.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
  name: {
    ...TYPOGRAPHY.h2,
    flex: 1,
    marginRight: SPACING.md,
  },
  prepBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 8,
  },
  prepText: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.gray,
    marginLeft: 4,
  },
  price: {
    ...TYPOGRAPHY.h2,
    color: COLORS.amber,
    marginBottom: SPACING.md,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginVertical: SPACING.lg,
  },
  sectionTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  description: {
    ...TYPOGRAPHY.body,
    color: COLORS.slate,
    lineHeight: 24,
    marginBottom: SPACING.lg,
  },
  ingredients: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    fontStyle: 'italic',
  },
  orderSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  quantityLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: SPACING.lg,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  addButton: {
    backgroundColor: COLORS.amber,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: COLORS.amber,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  addButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.white,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
    backgroundColor: COLORS.cream,
  },
  errorText: {
    ...TYPOGRAPHY.h2,
    textAlign: 'center',
    marginVertical: SPACING.xl,
  },
  backButton: {
    backgroundColor: COLORS.slate,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
    borderRadius: 12,
  },
  backButtonText: {
    ...TYPOGRAPHY.button,
    color: COLORS.white,
  },
});
