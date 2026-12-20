import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

interface ActiveBookingBannerProps {
  date: string;
  time: string;
}

export function ActiveBookingBanner({ date, time }: ActiveBookingBannerProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="calendar" size={20} color={COLORS.white} />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.label}>Active Booking</Text>
        <Text style={styles.details}>{date} at {time}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.slate,
    flexDirection: 'row',
    padding: SPACING.md,
    margin: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
  },
  textContainer: {
    flex: 1,
  },
  label: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  details: {
    ...TYPOGRAPHY.body,
    color: COLORS.white,
    fontWeight: 'bold',
  },
});
