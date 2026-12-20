import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, TYPOGRAPHY, formatUZS } from '../../constants/theme';

interface PreOrderStatusBarProps {
  itemCount: number;
  total: number;
}

export function PreOrderStatusBar({ itemCount, total }: PreOrderStatusBarProps) {
  const router = useRouter();

  if (itemCount === 0) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.bar}
        onPress={() => router.push('/pre-order')}
      >
        <View style={styles.left}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{itemCount}</Text>
          </View>
          <Text style={styles.label}>Items in Pre-order</Text>
        </View>
        <View style={styles.right}>
          <Text style={styles.total}>{formatUZS(total)}</Text>
          <Text style={styles.viewText}>View Summary &gt;</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: SPACING.lg,
    left: SPACING.lg,
    right: SPACING.lg,
    zIndex: 100,
  },
  bar: {
    backgroundColor: COLORS.amber,
    height: 64,
    borderRadius: 32,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: COLORS.white,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  badgeText: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.amber,
  },
  label: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: '600',
  },
  right: {
    alignItems: 'flex-end',
  },
  total: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  viewText: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
  },
});
