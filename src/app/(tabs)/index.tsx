import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  SafeAreaView 
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { Button } from '../../components/ui/button';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={TYPOGRAPHY.h1}>Silk Road Kitchen</Text>
          <Text style={styles.tagline}>Authentic Flavors of the Great Steppe</Text>
        </View>

        <Image 
          source={require('../../../assets/images/icon.png')} // Placeholder hero image
          style={styles.heroImage}
          resizeMode="cover"
        />

        <View style={styles.infoSection}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Opening Hours</Text>
            <Text style={styles.infoValue}>11:00 – 23:00</Text>
          </View>
          
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Address</Text>
            <Text style={styles.infoValue}>12 Labzak St, Tashkent</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Button 
            title="Book a Table" 
            onPress={() => router.push('/book-table')} 
            style={styles.mainButton}
          />
          <Button 
            title="View Menu" 
            variant="outline" 
            onPress={() => router.push('/menu')} 
            style={styles.mainButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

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
    alignItems: 'center',
  },
  tagline: {
    ...TYPOGRAPHY.body,
    color: COLORS.gray,
    marginTop: SPACING.xs,
  },
  heroImage: {
    width: '100%',
    height: 250,
    backgroundColor: COLORS.lightGray,
  },
  infoSection: {
    padding: SPACING.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: SPACING.md,
    borderRadius: 12,
    marginHorizontal: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    alignItems: 'center',
  },
  infoLabel: {
    ...TYPOGRAPHY.body,
    fontSize: 12,
    color: COLORS.gray,
    textTransform: 'uppercase',
  },
  infoValue: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    marginTop: 4,
    textAlign: 'center',
  },
  actions: {
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  mainButton: {
    width: '100%',
  },
});
