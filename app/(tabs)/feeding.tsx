import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Camera, Plus, Clock, Utensils } from 'lucide-react-native';

export default function FeedingScreen() {
  const [selectedMealType, setSelectedMealType] = useState('');

  const mealTypes = ['Breakfast', 'Mid-Morning', 'Lunch', 'Evening Snack', 'Dinner'];

  const portionSizes = [
    { label: 'Small', icon: '🥄', value: 'small' },
    { label: 'Medium', icon: '🍽️', value: 'medium' },
    { label: 'Large', icon: '🍴', value: 'large' },
  ];

  const recentMeals = [
    {
      id: 1,
      time: '10:30 AM',
      type: 'Mid-Morning',
      items: 'Banana, Milk',
      calories: 180,
      portion: 'Medium',
    },
    {
      id: 2,
      time: '8:00 AM',
      type: 'Breakfast',
      items: 'Rice, Dal, Ghee',
      calories: 320,
      portion: 'Large',
    },
    {
      id: 3,
      time: 'Yesterday 7:30 PM',
      type: 'Dinner',
      items: 'Khichdi, Vegetables',
      calories: 280,
      portion: 'Medium',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Feeding Log</Text>
        <Text style={styles.subtitle}>Track meals and nutrition</Text>
      </View>

      <TouchableOpacity style={styles.aiScanCard} activeOpacity={0.8}>
        <View style={styles.aiScanIcon}>
          <Camera size={32} color="#FFFFFF" strokeWidth={2} />
        </View>
        <View style={styles.aiScanContent}>
          <Text style={styles.aiScanTitle}>AI Food Scan</Text>
          <Text style={styles.aiScanDescription}>
            Take a photo to identify food items
          </Text>
          <View style={styles.aiReadyBadge}>
            <Text style={styles.aiReadyText}>Coming Soon</Text>
          </View>
        </View>
      </TouchableOpacity>

      <View style={styles.addMealCard}>
        <Text style={styles.cardTitle}>Add New Meal</Text>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Meal Type</Text>
          <View style={styles.mealTypeGrid}>
            {mealTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.mealTypeButton,
                  selectedMealType === type && styles.mealTypeButtonSelected,
                ]}
                onPress={() => setSelectedMealType(type)}>
                <Text
                  style={[
                    styles.mealTypeText,
                    selectedMealType === type && styles.mealTypeTextSelected,
                  ]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Food Items</Text>
          <TextInput
            style={styles.textInput}
            placeholder="e.g., Rice, Dal, Vegetables"
            multiline
            numberOfLines={2}
            placeholderTextColor="#BDBDBD"
          />
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Portion Size</Text>
          <View style={styles.portionRow}>
            {portionSizes.map((portion) => (
              <TouchableOpacity key={portion.value} style={styles.portionCard}>
                <Text style={styles.portionIcon}>{portion.icon}</Text>
                <Text style={styles.portionLabel}>{portion.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputSection}>
          <Text style={styles.inputLabel}>Feeding Time</Text>
          <TouchableOpacity style={styles.timeButton}>
            <Clock size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.timeButtonText}>Now (2:30 PM)</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
          <Plus size={20} color="#FFFFFF" strokeWidth={2} />
          <Text style={styles.addButtonText}>Add Meal Entry</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Meals</Text>
        {recentMeals.map((meal) => (
          <View key={meal.id} style={styles.mealCard}>
            <View style={styles.mealHeader}>
              <View style={styles.mealIcon}>
                <Utensils size={20} color="#4CAF50" strokeWidth={2} />
              </View>
              <View style={styles.mealInfo}>
                <Text style={styles.mealType}>{meal.type}</Text>
                <Text style={styles.mealTime}>{meal.time}</Text>
              </View>
              <View style={styles.caloriesBadge}>
                <Text style={styles.caloriesText}>{meal.calories} kcal</Text>
              </View>
            </View>
            <Text style={styles.mealItems}>{meal.items}</Text>
            <Text style={styles.portionInfo}>Portion: {meal.portion}</Text>
          </View>
        ))}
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
  aiScanCard: {
    backgroundColor: '#4CAF50',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  aiScanIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  aiScanContent: {
    flex: 1,
  },
  aiScanTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  aiScanDescription: {
    fontSize: 14,
    color: '#E8F5E9',
    marginBottom: 8,
  },
  aiReadyBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  aiReadyText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  addMealCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#212121',
    marginBottom: 20,
  },
  inputSection: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 12,
  },
  mealTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  mealTypeButton: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA',
  },
  mealTypeButtonSelected: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  mealTypeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#757575',
  },
  mealTypeTextSelected: {
    color: '#2E7D32',
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#212121',
    backgroundColor: '#FAFAFA',
    textAlignVertical: 'top',
  },
  portionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  portionCard: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  portionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  portionLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212121',
  },
  timeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
  },
  timeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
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
  mealCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  mealHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  mealIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  mealInfo: {
    flex: 1,
  },
  mealType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 2,
  },
  mealTime: {
    fontSize: 14,
    color: '#757575',
  },
  caloriesBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  caloriesText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2E7D32',
  },
  mealItems: {
    fontSize: 15,
    color: '#424242',
    marginBottom: 6,
  },
  portionInfo: {
    fontSize: 13,
    color: '#757575',
  },
});
