import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  SafeAreaView, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Alert,
  TextInput
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY, formatUZS } from '../constants/theme';
import { preOrderStore } from '../store/preOrderStore';
import { calculateKitchenStartTime, isWithinTwoHours } from '../services/OrderUtils';
import { QuantitySelector } from '../components/menu/QuantitySelector';
import { Button } from '../components/ui/button';
import { useBookings } from '../context/BookingContext';

export default function PreOrderScreen() {
  const router = useRouter();
  const { addBooking } = useBookings();
  const [items, setItems] = useState(preOrderStore.getItems());
  const [booking, setBooking] = useState(preOrderStore.getBooking());
  const [total, setTotal] = useState(preOrderStore.getTotal());

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    return preOrderStore.subscribe(() => {
      setItems(preOrderStore.getItems());
      setBooking(preOrderStore.getBooking());
      setTotal(preOrderStore.getTotal());
    });
  }, []);

  const handleUpdateQuantity = (itemId: string, qty: number) => {
    preOrderStore.updateQuantity(itemId, qty);
  };

  const handleRemove = (itemId: string) => {
    preOrderStore.removeItem(itemId);
  };

  const handleConfirm = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert('Details Required', 'Please enter your name and phone number.');
      return;
    }

    if (phone.replace(/\D/g, '').length < 7) {
      Alert.alert('Invalid Phone', 'Please enter a valid phone number (at least 7 digits).');
      return;
    }

    if (!booking.date || !booking.time) {
      Alert.alert('Error', 'Missing booking date or time. Please start over.');
      return;
    }

    try {
      addBooking({
        customer: { name, phone },
        date: booking.date,
        time: booking.time,
        guests: preOrderStore.getGuestCount?.() || 4, // Fallback if guest count isn't in preOrderStore yet
        preOrder: {
          items: items,
          total: () => total,
          kitchenStartTime: (t: string) => calculateKitchenStartTime(t, preOrderStore.getMaxPrepTime()) || t
        }
      });

      preOrderStore.clear();
      router.replace('/booking-confirmed');
    } catch (error: any) {
      Alert.alert('Booking Failed', error.message || 'An unexpected error occurred.');
    }
  };

  const kitchenStartTime = booking.time 
    ? calculateKitchenStartTime(booking.time, preOrderStore.getMaxPrepTime())
    : null;

  const showWarning = booking.date && booking.time && isWithinTwoHours(booking.date, booking.time);

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen 
        options={{ 
          title: 'Review Pre-order',
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={styles.headerIcon}>
              <Ionicons name="arrow-back" size={24} color={COLORS.slate} />
            </TouchableOpacity>
          ),
        }} 
      />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Booking Summary Header */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Your Booking</Text>
          <Text style={styles.summaryValue}>{booking.date} at {booking.time}</Text>
        </View>

        {/* 2-Hour Warning */}
        {showWarning && (
          <View style={styles.warningBanner}>
            <Ionicons name="warning" size={24} color="#92400E" />
            <Text style={styles.warningText}>
              Booking is within 2 hours; some slow-cooked dishes like Plov may be served slightly after arrival.
            </Text>
          </View>
        )}

        {/* Item List */}
        <View style={styles.itemsSection}>
          <Text style={styles.sectionTitle}>Selected Dishes</Text>
          {items.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No dishes added yet.</Text>
              <Button 
                title="+ Add Dishes" 
                onPress={() => router.back()} 
                variant="outline"
              />
            </View>
          ) : (
            items.map((item) => (
              <View key={item.menuItem.id} style={styles.itemCard}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.menuItem.name}</Text>
                  <Text style={styles.itemPrice}>{formatUZS(item.menuItem.price)}</Text>
                </View>
                <View style={styles.itemActions}>
                  <QuantitySelector 
                    quantity={item.quantity}
                    onIncrement={() => handleUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                    onDecrement={() => handleUpdateQuantity(item.menuItem.id, item.quantity - 1)}
                  />
                  <TouchableOpacity 
                    onPress={() => handleRemove(item.menuItem.id)}
                    style={styles.removeBtn}
                  >
                    <Ionicons name="trash-outline" size={20} color={COLORS.gray} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        {/* Guest Details Form */}
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Guest Details</Text>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your name"
              value={name}
              onChangeText={setName}
              placeholderTextColor={COLORS.gray}
            />
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="+998 90 123 45 67"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor={COLORS.gray}
            />
          </View>
        </View>

        {/* Totals & Kitchen Time */}
        {items.length > 0 && (
          <View style={styles.footerInfo}>
            <View style={styles.kitchenTimeCard}>
              <Ionicons name="restaurant-outline" size={24} color={COLORS.amber} />
              <View style={styles.kitchenTimeText}>
                <Text style={styles.kitchenTimeLabel}>Kitchen Start Time</Text>
                <Text style={styles.kitchenTimeValue}>{kitchenStartTime}</Text>
                <Text style={styles.kitchenTimeSub}>To be ready by {booking.time}</Text>
              </View>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalValue}>{formatUZS(total)}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.addMoreBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.addMoreText}>+ Add more dishes</Text>
        </TouchableOpacity>
        
        <Button 
          title="Confirm Booking" 
          onPress={handleConfirm}
          style={styles.confirmBtn}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  headerIcon: {
    marginLeft: SPACING.md,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 150,
  },
  summaryCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: 16,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  summaryLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    fontSize: 14,
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  summaryValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.slate,
    marginTop: 4,
  },
  warningBanner: {
    backgroundColor: '#FFFBEB',
    padding: SPACING.lg,
    borderRadius: 12,
    flexDirection: 'row',
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  warningText: {
    ...TYPOGRAPHY.body,
    color: '#92400E',
    flex: 1,
    marginLeft: SPACING.sm,
    fontSize: 14,
    lineHeight: 20,
  },
  itemsSection: {
    marginBottom: SPACING.xl,
  },
  formSection: {
    marginBottom: SPACING.xl,
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    marginBottom: SPACING.md,
  },
  inputContainer: {
    marginBottom: SPACING.md,
  },
  inputLabel: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.gray,
    marginBottom: 4,
  },
  input: {
    ...TYPOGRAPHY.body,
    height: 52,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 12,
    paddingHorizontal: SPACING.md,
    fontSize: 16,
    color: COLORS.slate,
    backgroundColor: COLORS.cream,
  },
  itemCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    fontSize: 16,
  },
  itemPrice: {
    ...TYPOGRAPHY.body,
    color: COLORS.amber,
    marginTop: 2,
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  removeBtn: {
    marginLeft: SPACING.md,
    padding: SPACING.xs,
  },
  emptyState: {
    padding: SPACING.xxl,
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.03)',
    borderRadius: 16,
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: COLORS.lightGray,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    marginBottom: SPACING.lg,
  },
  footerInfo: {
    marginTop: SPACING.lg,
  },
  kitchenTimeCard: {
    backgroundColor: '#FFFDF7',
    padding: SPACING.lg,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.amber,
    marginBottom: SPACING.xl,
  },
  kitchenTimeText: {
    marginLeft: SPACING.md,
    flex: 1,
  },
  kitchenTimeLabel: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.amber,
    textTransform: 'uppercase',
    fontWeight: 'bold',
  },
  kitchenTimeValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.amber,
  },
  kitchenTimeSub: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.gray,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: SPACING.lg,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  totalLabel: {
    ...TYPOGRAPHY.h2,
    color: COLORS.slate,
  },
  totalValue: {
    ...TYPOGRAPHY.h1,
    color: COLORS.amber,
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
  addMoreBtn: {
    alignItems: 'center',
    marginBottom: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  addMoreText: {
    ...TYPOGRAPHY.body,
    color: COLORS.amber,
    fontWeight: 'bold',
  },
  confirmBtn: {
    height: 56,
  },
});
