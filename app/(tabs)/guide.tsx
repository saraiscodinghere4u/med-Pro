import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Lightbulb, Sparkles, IndianRupee } from 'lucide-react-native';

export default function GuideScreen() {
  const feedingPlan = {
    targetCalories: 1000,
    mealsPerDay: 5,
    recommendations: [
      'Offer small, frequent meals throughout the day',
      'Include protein-rich foods in every meal',
      'Add healthy fats like ghee or oil to increase calories',
      'Encourage water intake between meals',
    ],
  };

  const localFoods = [
    {
      category: 'Protein Sources',
      icon: '🥚',
      color: '#FF9800',
      items: [
        { name: 'Eggs', benefit: 'High protein, vitamin D', cost: 'Low' },
        { name: 'Pulses (Dal)', benefit: 'Protein, iron, fiber', cost: 'Very Low' },
        { name: 'Groundnuts', benefit: 'Protein, healthy fats', cost: 'Low' },
        { name: 'Milk/Curd', benefit: 'Calcium, protein', cost: 'Medium' },
      ],
    },
    {
      category: 'Energy Foods',
      icon: '🌾',
      color: '#FFC107',
      items: [
        { name: 'Millets (Ragi, Jowar)', benefit: 'Iron, calcium, fiber', cost: 'Low' },
        { name: 'Rice', benefit: 'Quick energy, easy to digest', cost: 'Low' },
        { name: 'Sweet Potato', benefit: 'Vitamin A, energy', cost: 'Low' },
        { name: 'Banana', benefit: 'Potassium, quick energy', cost: 'Very Low' },
      ],
    },
    {
      category: 'Fortified Foods',
      icon: '⭐',
      color: '#9C27B0',
      items: [
        { name: 'Fortified Atta', benefit: 'Iron, folic acid', cost: 'Low' },
        { name: 'Iodized Salt', benefit: 'Iodine for brain development', cost: 'Very Low' },
        { name: 'Vitamin A Oil', benefit: 'Vision, immunity', cost: 'Free (PHC)' },
      ],
    },
    {
      category: 'Vegetables & Fruits',
      icon: '🥬',
      color: '#4CAF50',
      items: [
        { name: 'Green Leafy Vegetables', benefit: 'Iron, vitamins, minerals', cost: 'Very Low' },
        { name: 'Carrots', benefit: 'Vitamin A, eye health', cost: 'Low' },
        { name: 'Seasonal Fruits', benefit: 'Vitamins, minerals, fiber', cost: 'Low' },
        { name: 'Tomatoes', benefit: 'Vitamin C, antioxidants', cost: 'Low' },
      ],
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Nutrition Guide</Text>
        <Text style={styles.subtitle}>Personalized feeding recommendations</Text>
      </View>

      <View style={styles.aiCard}>
        <View style={styles.aiHeader}>
          <Sparkles size={24} color="#9C27B0" strokeWidth={2} />
          <Text style={styles.aiTitle}>AI-Generated Plan</Text>
        </View>
        <View style={styles.planDetails}>
          <View style={styles.planRow}>
            <Text style={styles.planLabel}>Daily Target:</Text>
            <Text style={styles.planValue}>{feedingPlan.targetCalories} kcal</Text>
          </View>
          <View style={styles.planRow}>
            <Text style={styles.planLabel}>Meals per Day:</Text>
            <Text style={styles.planValue}>{feedingPlan.mealsPerDay}</Text>
          </View>
        </View>
      </View>

      <View style={styles.recommendationsCard}>
        <View style={styles.cardHeader}>
          <Lightbulb size={20} color="#FF9800" strokeWidth={2} />
          <Text style={styles.cardTitle}>Key Recommendations</Text>
        </View>
        {feedingPlan.recommendations.map((rec, index) => (
          <View key={index} style={styles.recommendationItem}>
            <View style={styles.bulletPoint} />
            <Text style={styles.recommendationText}>{rec}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Affordable Local Foods</Text>
      <Text style={styles.sectionSubtitle}>
        Nutritious options available in your area
      </Text>

      {localFoods.map((category, index) => (
        <View key={index} style={styles.categoryCard}>
          <View style={styles.categoryHeader}>
            <View style={[styles.categoryIcon, { backgroundColor: `${category.color}20` }]}>
              <Text style={styles.categoryEmoji}>{category.icon}</Text>
            </View>
            <Text style={styles.categoryTitle}>{category.category}</Text>
          </View>
          {category.items.map((food, foodIndex) => (
            <View key={foodIndex} style={styles.foodItem}>
              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>{food.name}</Text>
                <Text style={styles.foodBenefit}>{food.benefit}</Text>
              </View>
              <View style={styles.costBadge}>
                <IndianRupee size={12} color="#4CAF50" strokeWidth={2} />
                <Text style={styles.costText}>{food.cost}</Text>
              </View>
            </View>
          ))}
        </View>
      ))}

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 Budget Tip</Text>
        <Text style={styles.tipText}>
          Visit your local Anganwadi center for free supplementary nutrition programs and fortified foods for children.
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
  aiCard: {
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
    marginBottom: 16,
  },
  aiTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#6A1B9A',
    marginLeft: 8,
  },
  planDetails: {
    gap: 8,
  },
  planRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planLabel: {
    fontSize: 16,
    color: '#6A1B9A',
    fontWeight: '600',
  },
  planValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4A148C',
  },
  recommendationsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
    marginLeft: 8,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4CAF50',
    marginTop: 7,
    marginRight: 12,
  },
  recommendationText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: '#424242',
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
  categoryCard: {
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
  categoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryEmoji: {
    fontSize: 20,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212121',
  },
  foodItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  foodInfo: {
    flex: 1,
    marginRight: 12,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  foodBenefit: {
    fontSize: 13,
    color: '#757575',
    lineHeight: 18,
  },
  costBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  costText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2E7D32',
    marginLeft: 2,
  },
  tipCard: {
    backgroundColor: '#FFF8E1',
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F57F17',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#F57F17',
  },
});
