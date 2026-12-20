import React, { useState, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  SafeAreaView, 
  TouchableOpacity,
  Alert
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { useBookings } from '../../context/BookingContext';
import { BookingCard } from '../../components/booking/BookingCard';
import { bookingService } from '../../services/BookingService';
import { Button } from '../../components/ui/button';

type TabType = 'upcoming' | 'past';

export default function MyBookingsScreen() {
  const router = useRouter();
  const { bookings, cancelBooking } = useBookings();
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');

  const filteredBookings = useMemo(() => {
    const now = new Date();
    
    return bookings.filter((booking) => {
      const [year, month, day] = booking.date.split('-').map(Number);
      const [hours, minutes] = booking.time.split(':').map(Number);
      const bookingDate = new Date(year, month - 1, day, hours, minutes);
      
      const isPast = bookingDate < now || booking.status === 'cancelled';
      
      if (activeTab === 'upcoming') {
        return !isPast;
      } else {
        return isPast;
      }
    }).sort((a, b) => {
      // Sort upcoming by date ascending, past by date descending
      const dateA = new Date(`${a.date}T${a.time}`).getTime();
      const dateB = new Date(`${b.date}T${b.time}`).getTime();
      return activeTab === 'upcoming' ? dateA - dateB : dateB - dateA;
    });
  }, [bookings, activeTab]);

  const handleCancel = (id: string) => {
    try {
      cancelBooking(id);
      Alert.alert('Success', 'Booking cancelled successfully.');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Could not cancel booking.');
    }
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>
        {activeTab === 'upcoming' ? 'No upcoming bookings' : 'No past bookings'}
      </Text>
      <Text style={styles.emptyText}>
        {activeTab === 'upcoming' 
          ? "You haven't booked a table yet. Hungry for some Plov?" 
          : "Your booking history will appear here."}
      </Text>
      {activeTab === 'upcoming' && (
        <Button 
          title="Book a Table" 
          onPress={() => router.push('/book-table')} 
          style={styles.emptyButton}
        />
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={TYPOGRAPHY.h1}>My Bookings</Text>
      </View>

      <View style={styles.tabBar}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'past' && styles.activeTab]}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
            Past
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredBookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookingCard 
            booking={item} 
            onCancel={handleCancel}
            canCancel={bookingService.canCancel(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmptyState}
      />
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
  },
  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
    gap: SPACING.md,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: COLORS.lightGray,
  },
  activeTab: {
    backgroundColor: COLORS.amber,
  },
  tabText: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    color: COLORS.gray,
  },
  activeTabText: {
    color: COLORS.white,
  },
  listContent: {
    padding: SPACING.lg,
    paddingTop: 0,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
  },
  emptyTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.slate,
    marginBottom: 8,
  },
  emptyText: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    textAlign: 'center',
    marginBottom: SPACING.xl,
    paddingHorizontal: SPACING.xl,
  },
  emptyButton: {
    width: 200,
  },
});
