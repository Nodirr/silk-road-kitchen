import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { MenuItem } from '../../types/menu';
import { COLORS, SPACING, TYPOGRAPHY, formatUZS } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';

interface DishCardProps {
  item: MenuItem;
  onPress: (item: MenuItem) => void;
}

export const DishCard: React.FC<DishCardProps> = ({ item, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={() => onPress(item)}
      activeOpacity={0.7}
    >
      <Image source={item.image} style={styles.image} />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
          <View style={styles.prepBadge}>
            <Ionicons name="time-outline" size={14} color={COLORS.gray} />
            <Text style={styles.prepText}>{item.prepTime} min</Text>
          </View>
        </View>
        
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        
        <View style={styles.footer}>
          <Text style={styles.price}>{formatUZS(item.price)}</Text>
          <View style={styles.actionButton}>
            <Ionicons name="chevron-forward" size={20} color={COLORS.amber} />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    // Basic shadow for card
    elevation: 2,
    shadowColor: COLORS.slate,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: 100,
    height: '100%',
    minHeight: 120,
    backgroundColor: COLORS.lightGray,
  },
  content: {
    flex: 1,
    padding: SPACING.md,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.xs,
  },
  name: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    flex: 1,
    marginRight: SPACING.xs,
  },
  prepBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: 4,
  },
  prepText: {
    fontSize: 12,
    color: COLORS.gray,
    marginLeft: 2,
  },
  description: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: SPACING.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    color: COLORS.amber,
  },
  actionButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
