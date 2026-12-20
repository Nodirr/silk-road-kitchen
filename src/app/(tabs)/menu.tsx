import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../../constants/theme';

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <Text style={TYPOGRAPHY.h2}>Our Menu</Text>
      <Text style={styles.placeholder}>Delicious Uzbek cuisine coming soon!</Text>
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
