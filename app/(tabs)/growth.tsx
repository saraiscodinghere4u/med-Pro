import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { TrendingUp, Weight, Ruler, Calendar, Sparkles } from 'lucide-react-native';

export default function GrowthScreen() {
  const currentMetrics = {
    weight: '10.2 kg',
    height: '78 cm',
    lastMeasured: '3 days ago',
    weightStatus: 'Normal',
    heightStatus: 'Normal',
  };

  const weightData = [
    { month: 'Jan', value: 8.5, normal: true },
    { month: 'Feb', value: 9.0, normal: true },
    { month: 'Mar', value: 9.3, normal: true },
    { month: 'Apr', value: 9.6, normal: true },
    { month: 'May', value: 9.9, normal: true },
    { month: 'Jun', value: 10.2, normal: true },
  ];

  const heightData = [
    { month: 'Jan', value: 70, normal: true },
    { month: 'Feb', value: 72, normal: true },
    { month: 'Mar', value: 74, normal: true },
    { month: 'Apr', value: 75, normal: true },
    { month: 'May', value: 76, normal: true },
    { month: 'Jun', value: 78, normal: true },
  ];

  const maxWeight = Math.max(...weightData.map((d) => d.value));
  const minWeight = Math.min(...weightData.map((d) => d.value));
  const maxHeight = Math.max(...heightData.map((d) => d.value));
  const minHeight = Math.min(...heightData.map((d) => d.value));

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Growth Monitoring</Text>
        <Text style={styles.subtitle}>Track your child's development</Text>
      </View>

      <View style={styles.metricsCard}>
        <Text style={styles.cardTitle}>Current Measurements</Text>
        <View style={styles.metricsRow}>
          <View style={styles.metricItem}>
            <View style={styles.metricIcon}>
              <Weight size={24} color="#4CAF50" strokeWidth={2} />
            </View>
            <Text style={styles.metricLabel}>Weight</Text>
            <Text style={styles.metricValue}>{currentMetrics.weight}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{currentMetrics.weightStatus}</Text>
            </View>
          </View>
          <View style={styles.metricItem}>
            <View style={styles.metricIcon}>
              <Ruler size={24} color="#2196F3" strokeWidth={2} />
            </View>
            <Text style={styles.metricLabel}>Height</Text>
            <Text style={styles.metricValue}>{currentMetrics.height}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>{currentMetrics.heightStatus}</Text>
            </View>
          </View>
        </View>
        <View style={styles.lastMeasured}>
          <Calendar size={16} color="#757575" strokeWidth={2} />
          <Text style={styles.lastMeasuredText}>
            Last measured {currentMetrics.lastMeasured}
          </Text>
        </View>
      </View>

      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Weight Trend</Text>
          <TouchableOpacity style={styles.chartPeriodButton}>
            <Text style={styles.chartPeriodText}>6 Months</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.chart}>
          <View style={styles.yAxis}>
            <Text style={styles.axisLabel}>{maxWeight.toFixed(1)}</Text>
            <Text style={styles.axisLabel}>
              {((maxWeight + minWeight) / 2).toFixed(1)}
            </Text>
            <Text style={styles.axisLabel}>{minWeight.toFixed(1)}</Text>
          </View>
          <View style={styles.chartContent}>
            {weightData.map((point, index) => {
              const height =
                ((point.value - minWeight) / (maxWeight - minWeight)) * 120 + 20;
              return (
                <View key={index} style={styles.barContainer}>
                  <View style={styles.barWrapper}>
                    <View style={[styles.bar, { height }]} />
                  </View>
                  <Text style={styles.xAxisLabel}>{point.month}</Text>
                </View>
              );
            })}
          </View>
        </View>
        <View style={styles.interpretation}>
          <TrendingUp size={16} color="#4CAF50" strokeWidth={2} />
          <Text style={styles.interpretationText}>
            Steady weight gain. Child is growing well.
          </Text>
        </View>
      </View>

      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Height Trend</Text>
          <TouchableOpacity style={styles.chartPeriodButton}>
            <Text style={styles.chartPeriodText}>6 Months</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.chart}>
          <View style={styles.yAxis}>
            <Text style={styles.axisLabel}>{maxHeight}</Text>
            <Text style={styles.axisLabel}>{Math.round((maxHeight + minHeight) / 2)}</Text>
            <Text style={styles.axisLabel}>{minHeight}</Text>
          </View>
          <View style={styles.chartContent}>
            {heightData.map((point, index) => {
              const height =
                ((point.value - minHeight) / (maxHeight - minHeight)) * 120 + 20;
              return (
                <View key={index} style={styles.barContainer}>
                  <View style={styles.barWrapper}>
                    <View style={[styles.barHeight, { height }]} />
                  </View>
                  <Text style={styles.xAxisLabel}>{point.month}</Text>
                </View>
              );
            })}
          </View>
        </View>
        <View style={styles.interpretation}>
          <TrendingUp size={16} color="#2196F3" strokeWidth={2} />
          <Text style={styles.interpretationText}>
            Consistent height growth following normal curve.
          </Text>
        </View>
      </View>

      <View style={styles.aiPredictionCard}>
        <View style={styles.aiHeader}>
          <Sparkles size={20} color="#9C27B0" strokeWidth={2} />
          <Text style={styles.aiTitle}>AI Growth Predictions</Text>
        </View>
        <View style={styles.predictionBadge}>
          <Text style={styles.predictionText}>Feature Coming Soon</Text>
        </View>
        <Text style={styles.aiDescription}>
          AI-powered growth predictions will analyze trends and provide personalized forecasts
          to help identify potential issues early.
        </Text>
      </View>

      <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
        <Text style={styles.addButtonText}>Record New Measurement</Text>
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
  metricsCard: {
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
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 16,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  metricLabel: {
    fontSize: 14,
    color: '#757575',
    marginBottom: 6,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 8,
  },
  statusBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2E7D32',
  },
  lastMeasured: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  lastMeasuredText: {
    fontSize: 14,
    color: '#757575',
  },
  chartCard: {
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
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
  },
  chartPeriodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
  },
  chartPeriodText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#757575',
  },
  chart: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  yAxis: {
    width: 40,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 8,
    height: 160,
  },
  axisLabel: {
    fontSize: 11,
    color: '#9E9E9E',
  },
  chartContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 160,
    paddingLeft: 8,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barWrapper: {
    height: 140,
    justifyContent: 'flex-end',
    width: '100%',
    alignItems: 'center',
  },
  bar: {
    width: 24,
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  barHeight: {
    width: 24,
    backgroundColor: '#2196F3',
    borderRadius: 4,
  },
  xAxisLabel: {
    fontSize: 10,
    color: '#9E9E9E',
    marginTop: 6,
  },
  interpretation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  interpretationText: {
    flex: 1,
    fontSize: 14,
    color: '#424242',
    lineHeight: 20,
  },
  aiPredictionCard: {
    backgroundColor: '#F3E5F5',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#9C27B0',
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  aiTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6A1B9A',
    marginLeft: 8,
  },
  predictionBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#9C27B0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginBottom: 12,
  },
  predictionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  aiDescription: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6A1B9A',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
