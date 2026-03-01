import { useAppContext } from "./context/AppContext";
import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { User, Calendar, Weight, Ruler, Activity, MapPin, IndianRupee, ArrowRight } from 'lucide-react-native';

export default function ProfileSetupScreen() {
  const router = useRouter();
  const { setProfile } = useAppContext();
  const { language } = useLocalSearchParams();
  console.log("Language received:", language);

  const [formData, setFormData] = useState({
    name: '',
    dateOfBirth: '',
    gender: '',
    weight: '',
    height: '',
    muac: '',
    location: '',
    income: '',
  });

  const genderOptions = ['Male', 'Female'];
  const incomeRanges = [
    'Below ₹5,000',
    '₹5,000 - ₹10,000',
    '₹10,000 - ₹20,000',
    'Above ₹20,000',
  ];

  const handleSubmit = () => {
    setProfile({
      name: formData.name,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      weight: formData.weight,
      height: formData.height,
      muac: formData.muac,
      location: formData.location,
      income: formData.income,
    });
    router.replace('/(tabs)');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>Child Profile Setup</Text>
        <Text style={styles.subtitle}>Help us understand your child's health better</Text>
      </View>

      <View style={styles.form}>
        <View style={styles.inputCard}>
          <View style={styles.inputLabel}>
            <User size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.labelText}>Child's Name</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter child's name"
            value={formData.name}
            onChangeText={(text) => setFormData({ ...formData, name: text })}
            placeholderTextColor="#BDBDBD"
          />
        </View>

        <View style={styles.inputCard}>
          <View style={styles.inputLabel}>
            <Calendar size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.labelText}>Date of Birth (DD/MM/YYYY)</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="e.g. 22/07/2024"
            value={formData.dateOfBirth}
            onChangeText={(text) => setFormData({ ...formData, dateOfBirth: text })}
            keyboardType="numeric"
            placeholderTextColor="#BDBDBD"
          />
        </View>

        <View style={styles.inputCard}>
          <View style={styles.inputLabel}>
            <User size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.labelText}>Gender</Text>
          </View>
          <View style={styles.optionsRow}>
            {genderOptions.map((option) => (
              <TouchableOpacity
                key={option}
                style={[
                  styles.optionButton,
                  formData.gender === option && styles.optionButtonSelected,
                ]}
                onPress={() => setFormData({ ...formData, gender: option })}>
                <Text
                  style={[
                    styles.optionText,
                    formData.gender === option && styles.optionTextSelected,
                  ]}>
                  {option}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.inputCard}>
          <View style={styles.inputLabel}>
            <Weight size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.labelText}>Weight (kg)</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter current weight"
            value={formData.weight}
            onChangeText={(text) => setFormData({ ...formData, weight: text })}
            keyboardType="decimal-pad"
            placeholderTextColor="#BDBDBD"
          />
        </View>

        <View style={styles.inputCard}>
          <View style={styles.inputLabel}>
            <Ruler size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.labelText}>Height (cm)</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Enter current height"
            value={formData.height}
            onChangeText={(text) => setFormData({ ...formData, height: text })}
            keyboardType="decimal-pad"
            placeholderTextColor="#BDBDBD"
          />
        </View>

        <View style={styles.inputCard}>
          <View style={styles.inputLabel}>
            <Activity size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.labelText}>MUAC (cm)</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Mid-Upper Arm Circumference"
            value={formData.muac}
            onChangeText={(text) => setFormData({ ...formData, muac: text })}
            keyboardType="decimal-pad"
            placeholderTextColor="#BDBDBD"
          />
          <Text style={styles.helperText}>Optional - Used for malnutrition screening</Text>
        </View>

        <View style={styles.inputCard}>
          <View style={styles.inputLabel}>
            <MapPin size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.labelText}>Location</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Village/City, District"
            value={formData.location}
            onChangeText={(text) => setFormData({ ...formData, location: text })}
            placeholderTextColor="#BDBDBD"
          />
        </View>

        <View style={styles.inputCard}>
          <View style={styles.inputLabel}>
            <IndianRupee size={20} color="#4CAF50" strokeWidth={2} />
            <Text style={styles.labelText}>Monthly Family Income</Text>
          </View>
          <View style={styles.optionsColumn}>
            {incomeRanges.map((range) => (
              <TouchableOpacity
                key={range}
                style={[
                  styles.optionButtonFull,
                  formData.income === range && styles.optionButtonSelected,
                ]}
                onPress={() => setFormData({ ...formData, income: range })}>
                <Text
                  style={[
                    styles.optionText,
                    formData.income === range && styles.optionTextSelected,
                  ]}>
                  {range}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} activeOpacity={0.8}>
        <Text style={styles.submitButtonText}>Complete Setup</Text>
        <ArrowRight size={20} color="#FFFFFF" strokeWidth={2} />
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
    paddingBottom: 40,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2E7D32',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#757575',
  },
  form: {
    marginBottom: 24,
  },
  inputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  inputLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  labelText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginLeft: 8,
  },
  input: {
    fontSize: 16,
    color: '#212121',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#FAFAFA',
  },
  helperText: {
    fontSize: 12,
    color: '#9E9E9E',
    marginTop: 6,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  optionsColumn: {
    gap: 10,
  },
  optionButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },
  optionButtonFull: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },
  optionButtonSelected: {
    backgroundColor: '#E8F5E9',
    borderColor: '#4CAF50',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#757575',
  },
  optionTextSelected: {
    color: '#2E7D32',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});
