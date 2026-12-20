import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

interface TimeSlotPickerProps {
  selectedTime: string;
  onTimeSelect: (time: string) => void;
}

const TIME_SLOTS = [
  '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', 
  '18:00', '19:00', '20:00', '21:00', '22:00'
];

export const TimeSlotPicker: React.FC<TimeSlotPickerProps> = ({ selectedTime, onTimeSelect }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Time</Text>
      <View style={styles.grid}>
        {TIME_SLOTS.map((time) => (
          <TouchableOpacity
            key={time}
            style={[
              styles.slot,
              selectedTime === time && styles.slotSelected
            ]}
            onPress={() => onTimeSelect(time)}
          >
            <Text style={[styles.slotText, selectedTime === time && styles.textSelected]}>
              {time}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  label: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    marginBottom: SPACING.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  slot: {
    width: '30%',
    paddingVertical: SPACING.md,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  slotSelected: {
    backgroundColor: COLORS.amber,
  },
  slotText: {
    ...TYPOGRAPHY.body,
    fontWeight: '600',
  },
  textSelected: {
    color: COLORS.white,
  },
});
