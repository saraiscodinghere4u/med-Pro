import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { AlertTriangle, AlertCircle, Info, Clock, TrendingDown } from 'lucide-react-native';

export default function AlertsScreen() {
  const alerts = [
    {
      id: 1,
      type: 'urgent',
      icon: 'alert-triangle',
      title: 'Growth Risk Detected',
      message: 'Weight gain below expected range for 2 consecutive weeks',
      time: '2 hours ago',
      action: 'View Growth Chart',
      color: '#F44336',
    },
    {
      id: 2,
      type: 'warning',
      icon: 'alert-circle',
      title: 'Low Calorie Intake',
      message: 'Only 650 kcal consumed today (Target: 1000 kcal)',
      time: '4 hours ago',
      action: 'Add Meal',
      color: '#FF9800',
    },
    {
      id: 3,
      type: 'warning',
      icon: 'clock',
      title: 'Missed Feeding',
      message: 'Evening snack was not logged',
      time: '5 hours ago',
      action: 'Log Now',
      color: '#FF9800',
    },
    {
      id: 4,
      type: 'info',
      icon: 'info',
      title: 'Weigh-In Reminder',
      message: 'Schedule weekly weight measurement for tomorrow',
      time: '1 day ago',
      action: 'Set Reminder',
      color: '#2196F3',
    },
    {
      id: 5,
      type: 'warning',
      icon: 'trending-down',
      title: 'Protein Intake Low',
      message: 'No protein-rich foods logged today',
      time: '1 day ago',
      action: 'View Suggestions',
      color: '#FF9800',
    },
    {
      id: 6,
      type: 'info',
      icon: 'info',
      title: 'Immunization Due',
      message: 'DPT booster vaccination scheduled in 3 days',
      time: '2 days ago',
      action: 'View Schedule',
      color: '#2196F3',
    },
  ];

  const getIcon = (iconType: string, color: string) => {
    const iconProps = { size: 24, color, strokeWidth: 2 };
    switch (iconType) {
      case 'alert-triangle':
        return <AlertTriangle {...iconProps} />;
      case 'alert-circle':
        return <AlertCircle {...iconProps} />;
      case 'clock':
        return <Clock {...iconProps} />;
      case 'trending-down':
        return <TrendingDown {...iconProps} />;
      default:
        return <Info {...iconProps} />;
    }
  };

  const getAlertStyle = (type: string) => {
    switch (type) {
      case 'urgent':
        return styles.urgentBorder;
      case 'warning':
        return styles.warningBorder;
      default:
        return styles.infoBorder;
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Alerts & Notifications</Text>
        <Text style={styles.subtitle}>Important updates about your child</Text>
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <View style={[styles.summaryDot, { backgroundColor: '#F44336' }]} />
          <Text style={styles.summaryText}>1 Urgent</Text>
        </View>
        <View style={styles.summaryItem}>
          <View style={[styles.summaryDot, { backgroundColor: '#FF9800' }]} />
          <Text style={styles.summaryText}>3 Warnings</Text>
        </View>
        <View style={styles.summaryItem}>
          <View style={[styles.summaryDot, { backgroundColor: '#2196F3' }]} />
          <Text style={styles.summaryText}>2 Info</Text>
        </View>
      </View>

      <View style={styles.alertsList}>
        {alerts.map((alert) => (
          <View key={alert.id} style={[styles.alertCard, getAlertStyle(alert.type)]}>
            <View style={styles.alertHeader}>
              <View style={[styles.alertIcon, { backgroundColor: `${alert.color}15` }]}>
                {getIcon(alert.icon, alert.color)}
              </View>
              <View style={styles.alertContent}>
                <Text style={styles.alertTitle}>{alert.title}</Text>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>
            </View>
            <Text style={styles.alertMessage}>{alert.message}</Text>
            <TouchableOpacity style={[styles.actionButton, { borderColor: alert.color }]}>
              <Text style={[styles.actionButtonText, { color: alert.color }]}>
                {alert.action}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Understanding Alert Levels</Text>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#F44336' }]} />
          <View style={styles.legendContent}>
            <Text style={styles.legendTitle}>Urgent</Text>
            <Text style={styles.legendText}>
              Requires immediate attention. Contact health worker if needed.
            </Text>
          </View>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#FF9800' }]} />
          <View style={styles.legendContent}>
            <Text style={styles.legendTitle}>Warning</Text>
            <Text style={styles.legendText}>
              Important notifications that need action within 24 hours.
            </Text>
          </View>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#2196F3' }]} />
          <View style={styles.legendContent}>
            <Text style={styles.legendTitle}>Information</Text>
            <Text style={styles.legendText}>
              Helpful reminders and general updates.
            </Text>
          </View>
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
    paddingBottom: 100,
  },
  header: {
    marginBottom: 20,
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
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  summaryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
  },
  alertsList: {
    marginBottom: 20,
  },
  alertCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  urgentBorder: {
    borderLeftColor: '#F44336',
  },
  warningBorder: {
    borderLeftColor: '#FF9800',
  },
  infoBorder: {
    borderLeftColor: '#2196F3',
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  alertIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  alertContent: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 4,
  },
  alertTime: {
    fontSize: 13,
    color: '#9E9E9E',
  },
  alertMessage: {
    fontSize: 15,
    lineHeight: 22,
    color: '#424242',
    marginBottom: 12,
  },
  actionButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1.5,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  infoCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 16,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1565C0',
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
    marginRight: 12,
  },
  legendContent: {
    flex: 1,
  },
  legendTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1565C0',
    marginBottom: 2,
  },
  legendText: {
    fontSize: 13,
    lineHeight: 18,
    color: '#1976D2',
  },
});
