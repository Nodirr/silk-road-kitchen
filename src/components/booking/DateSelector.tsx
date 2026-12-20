import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';

interface DateSelectorProps {
  selectedDate: string;
  onDateSelect: (date: string) => void;
}

export const DateSelector: React.FC<DateSelectorProps> = ({ selectedDate, onDateSelect }) => {
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      full: d.toISOString().split('T')[0],
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: d.getDate(),
    };
  });

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Select Date</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {dates.map((item) => (
          <TouchableOpacity
            key={item.full}
            style={[
              styles.pill,
              selectedDate === item.full && styles.pillSelected
            ]}
            onPress={() => onDateSelect(item.full)}
          >
            <Text style={[styles.dayText, selectedDate === item.full && styles.textSelected]}>
              {item.day}
            </Text>
            <Text style={[styles.dateText, selectedDate === item.full && styles.textSelected]}>
              {item.date}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: SPACING.md,
  },
  label: {
    ...TYPOGRAPHY.h2,
    fontSize: 18,
    marginBottom: SPACING.sm,
    marginLeft: SPACING.md,
  },
  scrollContent: {
    paddingHorizontal: SPACING.sm,
  },
  pill: {
    width: 60,
    height: 80,
    backgroundColor: COLORS.lightGray,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 6,
  },
  pillSelected: {
    backgroundColor: COLORS.amber,
  },
  dayText: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.gray,
    marginBottom: 4,
  },
  dateText: {
    ...TYPOGRAPHY.body,
    fontSize: 20,
    fontWeight: 'bold',
  },
  textSelected: {
    color: COLORS.white,
  },
});
