import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { DateSelector } from '../../components/booking/DateSelector';
import { TimeSlotPicker } from '../../components/booking/TimeSlotPicker';
import { GuestStepper } from '../../components/booking/GuestStepper';
import { Button } from '../../components/ui/button';
import { bookingService } from '../../services/BookingService';
import { Table } from '../../types/table';

export default function BookingsScreen() {
  const router = useRouter();
  
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTime, setSelectedTime] = useState('19:00');
  const [guests, setGuests] = useState(2);
  const [availableTable, setAvailableTable] = useState<Table | null>(null);
  const [alternatives, setAlternatives] = useState<string[]>([]);
  const [hasChecked, setHasChecked] = useState(false);

  const handleCheckAvailability = () => {
    const table = bookingService.findFreeTable(selectedDate, selectedTime, guests);
    if (table) {
      setAvailableTable(table);
      setAlternatives([]);
    } else {
      setAvailableTable(null);
      const altSlots = bookingService.getAlternativeSlots(selectedDate, selectedTime, guests);
      setAlternatives(altSlots);
    }
    setHasChecked(true);
  };

  const handleContinue = () => {
    if (!availableTable) return;
    
    // Navigate to menu with booking details as params
    router.push({
      pathname: '/menu',
      params: {
        bookingDate: selectedDate,
        bookingTime: selectedTime,
        bookingGuests: guests,
        tableId: availableTable.id
      }
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={TYPOGRAPHY.h1}>Book a Table</Text>
          <Text style={styles.subtitle}>Find your perfect spot at Silk Road Kitchen</Text>
        </View>

        <DateSelector 
          selectedDate={selectedDate} 
          onDateSelect={(date) => {
            setSelectedDate(date);
            setHasChecked(false);
          }} 
        />

        <GuestStepper 
          guests={guests} 
          onGuestsChange={(count) => {
            setGuests(count);
            setHasChecked(false);
          }} 
        />

        <TimeSlotPicker 
          selectedTime={selectedTime} 
          onTimeSelect={(time) => {
            setSelectedTime(time);
            setHasChecked(false);
          }} 
        />

        <View style={styles.checkSection}>
          {!hasChecked ? (
            <Button 
              title="Check Availability" 
              onPress={handleCheckAvailability} 
            />
          ) : (
            <View style={styles.resultsContainer}>
              {availableTable ? (
                <View style={styles.successCard}>
                  <Text style={styles.successTitle}>Table Available!</Text>
                  <Text style={styles.successText}>
                    We found a perfect spot for {guests} {guests === 1 ? 'person' : 'people'} at {selectedTime}.
                  </Text>
                  <Button 
                    title="Continue to Pre-order" 
                    onPress={handleContinue}
                    style={styles.continueButton}
                  />
                </View>
              ) : (
                <View style={styles.errorCard}>
                  <Text style={styles.errorTitle}>Fully Booked</Text>
                  <Text style={styles.errorText}>
                    Sorry, we don't have tables for {guests} at {selectedTime}.
                  </Text>
                  
                  {alternatives.length > 0 && (
                    <View style={styles.alternatives}>
                      <Text style={styles.altLabel}>Suggested Slots:</Text>
                      <View style={styles.altGrid}>
                        {alternatives.map((slot) => (
                          <TouchableOpacity 
                            key={slot} 
                            style={styles.altPill}
                            onPress={() => {
                              setSelectedTime(slot);
                              setHasChecked(false);
                            }}
                          >
                            <Text style={styles.altPillText}>{slot}</Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </View>
                  )}
                </View>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

import { TouchableOpacity } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  scrollContent: {
    paddingBottom: SPACING.xl,
  },
  header: {
    padding: SPACING.lg,
  },
  subtitle: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    marginTop: 4,
  },
  checkSection: {
    padding: SPACING.lg,
  },
  resultsContainer: {
    width: '100%',
  },
  successCard: {
    backgroundColor: '#ECFDF5',
    padding: SPACING.lg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#10B981',
  },
  successTitle: {
    ...TYPOGRAPHY.h2,
    color: '#065F46',
    marginBottom: 8,
  },
  successText: {
    ...TYPOGRAPHY.body,
    color: '#065F46',
    marginBottom: SPACING.lg,
  },
  continueButton: {
    backgroundColor: '#10B981',
  },
  errorCard: {
    backgroundColor: '#FEF2F2',
    padding: SPACING.lg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  errorTitle: {
    ...TYPOGRAPHY.h2,
    color: '#991B1B',
    marginBottom: 8,
  },
  errorText: {
    ...TYPOGRAPHY.body,
    color: '#991B1B',
    marginBottom: SPACING.md,
  },
  alternatives: {
    marginTop: SPACING.sm,
  },
  altLabel: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    color: '#991B1B',
    marginBottom: SPACING.sm,
  },
  altGrid: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  altPill: {
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EF4444',
  },
  altPillText: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    color: '#EF4444',
  },
});
