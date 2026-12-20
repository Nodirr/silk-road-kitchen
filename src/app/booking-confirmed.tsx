import React from 'react';
import { 
  View, 
  Text, 
  SafeAreaView, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity 
} from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, TYPOGRAPHY, formatUZS } from '../constants/theme';
import { useBookings } from '../context/BookingContext';
import { Button } from '../components/ui/button';

export default function BookingConfirmedScreen() {
  const router = useRouter();
  const { bookings } = useBookings();
  
  // Get the most recent booking
  const latestBooking = bookings[bookings.length - 1];

  if (!latestBooking) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={TYPOGRAPHY.h2}>No booking found.</Text>
          <Button 
            title="Go Home" 
            onPress={() => router.replace('/')} 
            style={styles.homeButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  const { id, date, time, guests, table, customer, preOrder } = latestBooking;

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.successHeader}>
          <View style={styles.iconCircle}>
            <Ionicons name="checkmark" size={60} color={COLORS.white} />
          </View>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.bookingId}>Reference: {id}</Text>
        </View>

        <View style={styles.detailsCard}>
          <Text style={styles.sectionTitle}>Reservation Details</Text>
          
          <View style={styles.detailRow}>
            <Ionicons name="calendar-outline" size={24} color={COLORS.amber} />
            <View style={styles.detailText}>
              <Text style={styles.detailLabel}>Date & Time</Text>
              <Text style={styles.detailValue}>{date} at {time}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Ionicons name="people-outline" size={24} color={COLORS.amber} />
            <View style={styles.detailText}>
              <Text style={styles.detailLabel}>Guests</Text>
              <Text style={styles.detailValue}>{guests} {guests === 1 ? 'Person' : 'People'}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Ionicons name="restaurant-outline" size={24} color={COLORS.amber} />
            <View style={styles.detailText}>
              <Text style={styles.detailLabel}>Table</Text>
              <Text style={styles.detailValue}>{table.name} (Assigned)</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Ionicons name="person-outline" size={24} color={COLORS.amber} />
            <View style={styles.detailText}>
              <Text style={styles.detailLabel}>Guest</Text>
              <Text style={styles.detailValue}>{customer.name}</Text>
            </View>
          </View>
        </View>

        {preOrder && preOrder.items.length > 0 && (
          <View style={styles.preOrderCard}>
            <Text style={styles.sectionTitle}>Pre-Order Summary</Text>
            {preOrder.items.map((item) => (
              <View key={item.menuItem.id} style={styles.orderItem}>
                <Text style={styles.orderItemName}>
                  {item.quantity}x {item.menuItem.name}
                </Text>
                <Text style={styles.orderItemPrice}>
                  {formatUZS(item.menuItem.price * item.quantity)}
                </Text>
              </View>
            ))}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total to pay at restaurant</Text>
              <Text style={styles.totalValue}>{formatUZS(preOrder.total())}</Text>
            </View>
            
            <View style={styles.kitchenNote}>
              <Ionicons name="time-outline" size={20} color={COLORS.gray} />
              <Text style={styles.kitchenNoteText}>
                The kitchen will start preparing your meal at {preOrder.kitchenStartTime(time)}.
              </Text>
            </View>
          </View>
        )}

        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={24} color={COLORS.slate} />
          <Text style={styles.infoText}>
            You can manage or cancel your booking in the "My Bookings" tab up to 2 hours before your arrival.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button 
          title="Done / View My Bookings" 
          onPress={() => router.replace('/(tabs)/bookings')} 
          style={styles.doneButton}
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
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 100,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  homeButton: {
    marginTop: SPACING.lg,
    width: '100%',
  },
  successHeader: {
    alignItems: 'center',
    marginTop: SPACING.xl,
    marginBottom: SPACING.xl,
  },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#10B981',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.lg,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  successTitle: {
    ...TYPOGRAPHY.h1,
    color: COLORS.slate,
    textAlign: 'center',
  },
  bookingId: {
    ...TYPOGRAPHY.h2,
    color: COLORS.amber,
    marginTop: SPACING.xs,
  },
  detailsCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: 20,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    marginBottom: SPACING.lg,
    color: COLORS.slate,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  detailText: {
    marginLeft: SPACING.md,
  },
  detailLabel: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.gray,
    textTransform: 'uppercase',
  },
  detailValue: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    fontSize: 16,
    color: COLORS.slate,
  },
  preOrderCard: {
    backgroundColor: COLORS.white,
    padding: SPACING.lg,
    borderRadius: 20,
    marginBottom: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  orderItemName: {
    ...TYPOGRAPHY.body,
    color: COLORS.slate,
  },
  orderItemPrice: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
  },
  totalLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
  },
  totalValue: {
    ...TYPOGRAPHY.h2,
    color: COLORS.amber,
  },
  kitchenNote: {
    flexDirection: 'row',
    backgroundColor: COLORS.cream,
    padding: SPACING.md,
    borderRadius: 12,
    marginTop: SPACING.lg,
    alignItems: 'center',
  },
  kitchenNoteText: {
    ...TYPOGRAPHY.body,
    fontSize: 13,
    color: COLORS.gray,
    marginLeft: SPACING.sm,
    flex: 1,
  },
  infoBox: {
    flexDirection: 'row',
    padding: SPACING.lg,
    backgroundColor: 'rgba(30, 41, 59, 0.05)',
    borderRadius: 16,
    alignItems: 'center',
  },
  infoText: {
    ...TYPOGRAPHY.body,
    fontSize: 14,
    color: COLORS.slate,
    marginLeft: SPACING.md,
    flex: 1,
    lineHeight: 20,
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
  doneButton: {
    height: 56,
  },
});
