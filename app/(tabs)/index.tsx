import { useAppContext } from "../context/AppContext";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Heart, Clock, Calendar, Syringe, AlertCircle, CheckCircle, TrendingUp, Users } from 'lucide-react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { profile, language } = useAppContext();
  console.log("DOB:", profile?.dateOfBirth);

  const calculateAge = (dob: string) => {
  if (!dob) return "N/A";

  const parts = dob.split("/");
  if (parts.length !== 3) return "Invalid DOB";


  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10);
  const year = parseInt(parts[2], 10);
  if (!day || !month || !year) return "Invalid DOB";
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  let months =
    (today.getFullYear() - birthDate.getFullYear()) * 12 +
    (today.getMonth() - birthDate.getMonth());

  if (today.getDate() < birthDate.getDate()) {
    months -= 1;
  }

  if (months < 0) return "Invalid DOB";

  if (months < 12) return `${months} months`;

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  return `${years}y ${remainingMonths}m`;
};


type Language = "en" | "hi" | "te";
const labels: Record<Language, { welcome: string }> = { 
  en: {
    welcome: "Welcome Back",
  },
  hi: {
    welcome: "वापस स्वागत है",
  },
  te: {
    welcome: "తిరిగి స్వాగతం",
  },
};

  const childData = {
    name: profile?.name || 'Child',
    age: calculateAge(profile?.dateOfBirth || ''),
    riskStatus: 'Normal',
    riskColor: '#4CAF50',
    riskIcon: 'check',
    calorieProgress: 75,
    dailyCalorieTarget: 1000,
    dailyCalorieConsumed: 750,
    lastFeedingTime: '2 hours ago',
  };

  const reminders = [
    {
      id: 1,
      icon: 'clock',
      title: 'Next Feeding',
      time: 'In 1 hour',
      color: '#2196F3',
    },
    {
      id: 2,
      icon: 'calendar',
      title: 'Weigh-In Due',
      time: 'Tomorrow',
      color: '#FF9800',
    },
    {
      id: 3,
      icon: 'syringe',
      title: 'Immunization',
      time: 'In 5 days',
      color: '#9C27B0',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.greeting}>{labels[language as Language]?.welcome || 'Welcome Back'}</Text>
        <Text style={styles.appName}>HealthHelp</Text>
      </View>

      <View style={styles.childCard}>
        <View style={styles.childHeader}>
          <View>
            <Text style={styles.childName}>{childData.name}</Text>
            <Text style={styles.childAge}>{childData.age}</Text>
          </View>
          <Heart size={32} color="#4CAF50" fill="#E8F5E9" strokeWidth={2} />
        </View>

        <View style={[styles.statusCard, { backgroundColor: `${childData.riskColor}15` }]}>
          <View style={styles.statusHeader}>
            {childData.riskIcon === 'check' ? (
              <CheckCircle size={24} color={childData.riskColor} strokeWidth={2} />
            ) : (
              <AlertCircle size={24} color={childData.riskColor} strokeWidth={2} />
            )}
            <Text style={[styles.statusLabel, { color: childData.riskColor }]}>
              AI Nutrition Assessment
            </Text>
          </View>
          <Text style={[styles.statusValue, { color: childData.riskColor }]}>
            {childData.riskStatus}
          </Text>
          <Text style={styles.statusDescription}>
            Based on growth patterns and feeding data
          </Text>
        </View>
      </View>

      <View style={styles.calorieCard}>
        <View style={styles.calorieHeader}>
          <Text style={styles.calorieTitle}>Daily Calorie Progress</Text>
          <Text style={styles.caloriePercentage}>{childData.calorieProgress}%</Text>
        </View>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${childData.calorieProgress}%` },
            ]}
          />
        </View>
        <View style={styles.calorieDetails}>
          <Text style={styles.calorieText}>
            {childData.dailyCalorieConsumed} / {childData.dailyCalorieTarget} kcal
          </Text>
          <Text style={styles.lastFeedingText}>
            Last feeding: {childData.lastFeedingTime}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Reminders</Text>
        {reminders.map((reminder) => (
          <TouchableOpacity key={reminder.id} style={styles.reminderCard} activeOpacity={0.7}>
            <View style={[styles.reminderIcon, { backgroundColor: `${reminder.color}15` }]}>
              {reminder.icon === 'clock' && (
                <Clock size={24} color={reminder.color} strokeWidth={2} />
              )}
              {reminder.icon === 'calendar' && (
                <Calendar size={24} color={reminder.color} strokeWidth={2} />
              )}
              {reminder.icon === 'syringe' && (
                <Syringe size={24} color={reminder.color} strokeWidth={2} />
              )}
            </View>
            <View style={styles.reminderContent}>
              <Text style={styles.reminderTitle}>{reminder.title}</Text>
              <Text style={styles.reminderTime}>{reminder.time}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.quickActionCard}
        activeOpacity={0.8}
        onPress={() => router.push('/(tabs)/feeding')}>
        <View style={styles.quickActionIcon}>
          <TrendingUp size={28} color="#4CAF50" strokeWidth={2} />
        </View>
        <View style={styles.quickActionContent}>
          <Text style={styles.quickActionTitle}>Log Feeding Now</Text>
          <Text style={styles.quickActionDescription}>
            Record meals and track nutrition
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.chwCard}
        activeOpacity={0.8}
        onPress={() => router.push('/chw-dashboard')}>
        <View style={styles.chwIcon}>
          <Users size={28} color="#2196F3" strokeWidth={2} />
        </View>
        <View style={styles.chwContent}>
          <Text style={styles.chwTitle}>CHW Dashboard</Text>
          <Text style={styles.chwDescription}>
            View all children and priority cases
          </Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  content: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#757575',
    marginBottom: 4,
  },
  appName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2E7D32',
  },
  childCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  childHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  childName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 4,
  },
  childAge: {
    fontSize: 16,
    color: '#757575',
  },
  statusCard: {
    padding: 16,
    borderRadius: 12,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  statusValue: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  statusDescription: {
    fontSize: 13,
    color: '#757575',
  },
  calorieCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  calorieHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  calorieTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
  },
  caloriePercentage: {
    fontSize: 24,
    fontWeight: '700',
    color: '#4CAF50',
  },
  progressBar: {
    height: 12,
    backgroundColor: '#E0E0E0',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 6,
  },
  calorieDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  calorieText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  lastFeedingText: {
    fontSize: 14,
    color: '#757575',
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 12,
  },
  reminderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  reminderIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  reminderContent: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  reminderTime: {
    fontSize: 14,
    color: '#757575',
  },
  quickActionCard: {
    backgroundColor: '#E8F5E9',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  quickActionContent: {
    flex: 1,
  },
  quickActionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 4,
  },
  quickActionDescription: {
    fontSize: 14,
    color: '#66BB6A',
  },
  chwCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2196F3',
    marginTop: 12,
  },
  chwIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  chwContent: {
    flex: 1,
  },
  chwTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1565C0',
    marginBottom: 4,
  },
  chwDescription: {
    fontSize: 14,
    color: '#1976D2',
  },
});
