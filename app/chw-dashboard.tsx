import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Users, AlertTriangle, TrendingUp, MapPin, Phone, ArrowLeft } from 'lucide-react-native';

export default function CHWDashboardScreen() {
  const router = useRouter();

  const stats = {
    totalChildren: 45,
    atRisk: 8,
    urgent: 2,
    normal: 35,
  };

  const atRiskChildren = [
    {
      id: 1,
      name: 'Aarav Kumar',
      age: '18 months',
      risk: 'Urgent',
      riskColor: '#F44336',
      issue: 'Weight below expected for 3 weeks',
      location: 'Sector 12, Village',
      lastVisit: '5 days ago',
      contact: '+91 98765 43210',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      age: '24 months',
      risk: 'Urgent',
      riskColor: '#F44336',
      issue: 'Missed 3 consecutive feeding logs',
      location: 'Sector 8, Village',
      lastVisit: '4 days ago',
      contact: '+91 98765 43211',
    },
    {
      id: 3,
      name: 'Rohan Patel',
      age: '15 months',
      risk: 'At Risk',
      riskColor: '#FF9800',
      issue: 'Low calorie intake (65% of target)',
      location: 'Sector 15, Village',
      lastVisit: '2 days ago',
      contact: '+91 98765 43212',
    },
    {
      id: 4,
      name: 'Anaya Singh',
      age: '20 months',
      risk: 'At Risk',
      riskColor: '#FF9800',
      issue: 'Height growth slowing',
      location: 'Sector 5, Village',
      lastVisit: '3 days ago',
      contact: '+91 98765 43213',
    },
    {
      id: 5,
      name: 'Arjun Reddy',
      age: '12 months',
      risk: 'At Risk',
      riskColor: '#FF9800',
      issue: 'Protein intake insufficient',
      location: 'Sector 10, Village',
      lastVisit: '1 day ago',
      contact: '+91 98765 43214',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color="#2E7D32" strokeWidth={2} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.title}>CHW Dashboard</Text>
          <Text style={styles.subtitle}>Community Health Worker View</Text>
        </View>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#E8F5E915' }]}>
            <Users size={24} color="#4CAF50" strokeWidth={2} />
          </View>
          <Text style={styles.statValue}>{stats.totalChildren}</Text>
          <Text style={styles.statLabel}>Total Children</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#FFEBEE' }]}>
            <AlertTriangle size={24} color="#F44336" strokeWidth={2} />
          </View>
          <Text style={[styles.statValue, { color: '#F44336' }]}>{stats.urgent}</Text>
          <Text style={styles.statLabel}>Urgent</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#FFF3E0' }]}>
            <TrendingUp size={24} color="#FF9800" strokeWidth={2} />
          </View>
          <Text style={[styles.statValue, { color: '#FF9800' }]}>{stats.atRisk}</Text>
          <Text style={styles.statLabel}>At Risk</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIcon, { backgroundColor: '#E8F5E9' }]}>
            <TrendingUp size={24} color="#4CAF50" strokeWidth={2} />
          </View>
          <Text style={[styles.statValue, { color: '#4CAF50' }]}>{stats.normal}</Text>
          <Text style={styles.statLabel}>Normal</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Priority Cases</Text>
        <Text style={styles.sectionSubtitle}>Children requiring immediate attention</Text>

        {atRiskChildren.map((child) => (
          <View key={child.id} style={styles.childCard}>
            <View style={styles.childHeader}>
              <View style={styles.childInfo}>
                <Text style={styles.childName}>{child.name}</Text>
                <Text style={styles.childAge}>{child.age}</Text>
              </View>
              <View style={[styles.riskBadge, { backgroundColor: `${child.riskColor}15` }]}>
                <Text style={[styles.riskText, { color: child.riskColor }]}>
                  {child.risk}
                </Text>
              </View>
            </View>

            <View style={styles.issueContainer}>
              <AlertTriangle size={16} color={child.riskColor} strokeWidth={2} />
              <Text style={styles.issueText}>{child.issue}</Text>
            </View>

            <View style={styles.detailsRow}>
              <View style={styles.detailItem}>
                <MapPin size={14} color="#757575" strokeWidth={2} />
                <Text style={styles.detailText}>{child.location}</Text>
              </View>
              <Text style={styles.lastVisitText}>Last visit: {child.lastVisit}</Text>
            </View>

            <View style={styles.actionRow}>
              <TouchableOpacity style={styles.callButton} activeOpacity={0.7}>
                <Phone size={16} color="#FFFFFF" strokeWidth={2} />
                <Text style={styles.callButtonText}>Call Family</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.visitButton} activeOpacity={0.7}>
                <Text style={styles.visitButtonText}>Schedule Visit</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.recommendationsCard}>
        <Text style={styles.recommendationsTitle}>Suggested Actions</Text>
        <View style={styles.recommendationItem}>
          <View style={styles.recommendationDot} />
          <Text style={styles.recommendationText}>
            Schedule home visits for 2 urgent cases within 24 hours
          </Text>
        </View>
        <View style={styles.recommendationItem}>
          <View style={styles.recommendationDot} />
          <Text style={styles.recommendationText}>
            Follow up with families showing low engagement
          </Text>
        </View>
        <View style={styles.recommendationItem}>
          <View style={styles.recommendationDot} />
          <Text style={styles.recommendationText}>
            Conduct nutrition awareness session in Sector 12
          </Text>
        </View>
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
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#757575',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#757575',
    textAlign: 'center',
  },
  section: {
    marginBottom: 20,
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
  childCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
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
    marginBottom: 12,
  },
  childInfo: {
    flex: 1,
  },
  childName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 4,
  },
  childAge: {
    fontSize: 14,
    color: '#757575',
  },
  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  riskText: {
    fontSize: 13,
    fontWeight: '700',
  },
  issueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFF3E0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  issueText: {
    flex: 1,
    fontSize: 14,
    color: '#E65100',
    lineHeight: 20,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#757575',
  },
  lastVisitText: {
    fontSize: 13,
    color: '#9E9E9E',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#4CAF50',
    paddingVertical: 12,
    borderRadius: 8,
  },
  callButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  visitButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E8F5E9',
    paddingVertical: 12,
    borderRadius: 8,
  },
  visitButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2E7D32',
  },
  recommendationsCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
  },
  recommendationsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1565C0',
    marginBottom: 12,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  recommendationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#1976D2',
    marginTop: 7,
    marginRight: 12,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#1565C0',
  },
});
