import { useAppContext } from "./context/AppContext";
import { useRouter } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Heart, ArrowRight } from 'lucide-react-native';

export default function OnboardingScreen() {
  const router = useRouter();
  const { setLanguage } = useAppContext();

  const languages = [
    { code: 'en', name: 'English', nativeName: 'English' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिंदी' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  ];

  const handleLanguageSelect = (code: string) => {
  setLanguage(code);
  router.push("/profile-setup");
};

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Heart size={60} color="#4CAF50" fill="#E8F5E9" strokeWidth={2} />
        </View>
        <Text style={styles.appName}>HealthHelp</Text>
        <Text style={styles.tagline}>Early Care. Better Growth.</Text>
      </View>

      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>
          A companion for monitoring your child's nutrition and growth, helping you provide the best care for healthy development.
        </Text>
      </View>

      <View style={styles.languageSection}>
        <Text style={styles.sectionTitle}>Choose Your Language</Text>
        <Text style={styles.sectionSubtitle}>Select your preferred language</Text>

        {languages.map((language) => (
          <TouchableOpacity
            key={language.code}
            style={styles.languageCard}
            onPress={() => handleLanguageSelect(language.code)}
            activeOpacity={0.7}>
            <View style={styles.languageContent}>
              <View>
                <Text style={styles.languageName}>{language.name}</Text>
                <Text style={styles.languageNative}>{language.nativeName}</Text>
              </View>
              <ArrowRight size={24} color="#4CAF50" strokeWidth={2} />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          For caregivers and community health workers
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  appName: {
    fontSize: 36,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    color: '#66BB6A',
    fontWeight: '500',
  },
  descriptionContainer: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#424242',
    textAlign: 'center',
  },
  languageSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 16,
  },
  languageCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  languageContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  languageName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  languageNative: {
    fontSize: 16,
    color: '#757575',
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#9E9E9E',
    textAlign: 'center',
  },
});
