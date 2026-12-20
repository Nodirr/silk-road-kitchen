import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Booking } from '../../types/booking';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { Button } from '../ui/button';

interface BookingCardProps {
  booking: Booking;
  onCancel: (id: string) => void;
  canCancel: boolean;
}

export function BookingCard({ booking, onCancel, canCancel }: BookingCardProps) {
  const getStatusColor = () => {
    switch (booking.status) {
      case 'confirmed': return '#10B981'; // Green
      case 'cancelled': return '#EF4444'; // Red
      default: return COLORS.gray;
    }
  };

  const handleCancelPress = () => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        { text: 'No', style: 'cancel' },
        { 
          text: 'Yes, Cancel', 
          style: 'destructive',
          onPress: () => onCancel(booking.id)
        },
      ]
    );
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.refCode}>#{booking.id}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + '20' }]}>
          <Text style={[styles.statusText, { color: getStatusColor() }]}>
            {booking.status.toUpperCase()}
          </Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Ionicons name="calendar-outline" size={18} color={COLORS.gray} />
          <Text style={styles.detailText}>{booking.date}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="time-outline" size={18} color={COLORS.gray} />
          <Text style={styles.detailText}>{booking.time}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="people-outline" size={18} color={COLORS.gray} />
          <Text style={styles.detailText}>{booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}</Text>
        </View>
        <View style={styles.detailRow}>
          <Ionicons name="restaurant-outline" size={18} color={COLORS.gray} />
          <Text style={styles.detailText}>Table {booking.table.id} ({booking.table.name})</Text>
        </View>
      </View>

      {booking.preOrder && booking.preOrder.items.length > 0 && (
        <View style={styles.preOrderSection}>
          <Text style={styles.preOrderTitle}>Pre-ordered Dishes:</Text>
          {booking.preOrder.items.map((item, index) => (
            <Text key={index} style={styles.preOrderItem}>
              • {item.menuItem.name} x{item.quantity}
            </Text>
          ))}
          <Text style={styles.totalPrice}>
            Total: {booking.preOrder.total.toLocaleString()} UZS
          </Text>
        </View>
      )}

      {booking.status === 'confirmed' && (
        <View style={styles.actions}>
          <Button 
            title="Cancel Booking" 
            variant="outline"
            onPress={handleCancelPress}
            disabled={!canCancel}
            style={!canCancel ? styles.disabledButton : styles.cancelButton}
          />
          {!canCancel && (
            <Text style={styles.policyNote}>
              Cancellations allowed up to 2h before
            </Text>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lightGray,
    paddingBottom: SPACING.sm,
  },
  refCode: {
    ...TYPOGRAPHY.h2,
    color: COLORS.slate,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    fontWeight: 'bold',
  },
  details: {
    marginBottom: SPACING.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  detailText: {
    ...TYPOGRAPHY.body,
    color: COLORS.slate,
  },
  preOrderSection: {
    backgroundColor: COLORS.cream,
    padding: SPACING.md,
    borderRadius: 8,
    marginBottom: SPACING.md,
  },
  preOrderTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  preOrderItem: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.gray,
  },
  totalPrice: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    marginTop: 8,
    textAlign: 'right',
  },
  actions: {
    marginTop: SPACING.sm,
  },
  cancelButton: {
    borderColor: '#EF4444',
  },
  disabledButton: {
    opacity: 0.5,
  },
  policyNote: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 8,
  },
});
