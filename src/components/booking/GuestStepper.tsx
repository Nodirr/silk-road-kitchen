import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { Ionicons } from '@expo/vector-icons';

interface GuestStepperProps {
  guests: number;
  onGuestsChange: (count: number) => void;
}

export const GuestStepper: React.FC<GuestStepperProps> = ({ guests, onGuestsChange }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Number of Guests</Text>
      <View style={styles.stepperContainer}>
        <TouchableOpacity
          style={[styles.button, guests <= 1 && styles.buttonDisabled]}
          onPress={() => onGuestsChange(guests - 1)}
          disabled={guests <= 1}
        >
          <Ionicons name="remove" size={32} color={guests <= 1 ? COLORS.gray : COLORS.white} />
        </TouchableOpacity>
        
        <View style={styles.countContainer}>
          <Text style={styles.countText}>{guests}</Text>
          <Text style={styles.subLabel}>{guests === 1 ? 'Guest' : 'Guests'}</Text>
        </View>

        <TouchableOpacity
          style={[styles.button, guests >= 10 && styles.buttonDisabled]}
          onPress={() => onGuestsChange(guests + 1)}
          disabled={guests >= 10}
        >
          <Ionicons name="add" size={32} color={guests >= 10 ? COLORS.gray : COLORS.white} />
        </TouchableOpacity>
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
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.lightGray,
    borderRadius: 20,
    padding: SPACING.md,
  },
  button: {
    width: 64,
    height: 64,
    backgroundColor: COLORS.amber,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: COLORS.gray,
    opacity: 0.5,
  },
  countContainer: {
    flex: 1,
    alignItems: 'center',
  },
  countText: {
    ...TYPOGRAPHY.h1,
    fontSize: 36,
  },
  subLabel: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
  },
});
