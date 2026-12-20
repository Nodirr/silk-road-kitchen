import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';

export default function BookingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={TYPOGRAPHY.h2}>My Bookings</Text>
      <Text style={styles.placeholder}>Your table reservations will appear here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.cream,
    padding: 20,
  },
  placeholder: {
    ...TYPOGRAPHY.body,
    marginTop: 10,
    textAlign: 'center',
  },
});
