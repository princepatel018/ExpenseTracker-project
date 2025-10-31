import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';
import { useTransaction } from '../context/TransactionContext';

export default function AddTransactionScreen({ navigation }) {
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [category, setCategory] = useState('');

  const { addTransaction } = useTransaction();

  const transactionTypes = ['Credit', 'Debit', 'Refund'];
  const categories = ['Shopping', 'Travel', 'Utility', 'Food', 'Entertainment', 'Income', 'Other'];

  const validateForm = () => {
    if (!date.trim()) {
      Alert.alert('Validation Error', 'Please enter a date');
      return false;
    }
    if (!amount.trim()) {
      Alert.alert('Validation Error', 'Please enter an amount');
      return false;
    }
    if (isNaN(amount) || parseFloat(amount) <= 0) {
      Alert.alert('Validation Error', 'Please enter a valid amount');
      return false;
    }
    if (!description.trim()) {
      Alert.alert('Validation Error', 'Please enter a description');
      return false;
    }
    if (!location.trim()) {
      Alert.alert('Validation Error', 'Please enter a location');
      return false;
    }
    if (!type) {
      Alert.alert('Validation Error', 'Please select a transaction type');
      return false;
    }
    if (!category) {
      Alert.alert('Validation Error', 'Please select a category');
      return false;
    }
    return true;
  };

  const handleAddTransaction = () => {
    if (!validateForm()) {
      return;
    }

    const newTransaction = {
      date: date.trim(),
      amount: parseFloat(amount).toFixed(2),
      description: description.trim(),
      location: location.trim(),
      type,
      category
    };

    addTransaction(newTransaction);
    Alert.alert('Success', 'Transaction added successfully!', [
      {
        text: 'OK',
        onPress: () => navigation.goBack()
      }
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.formContainer}>
        <Text style={styles.title}>Add New Transaction</Text>

        <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 2025-10-31"
          value={date}
          onChangeText={setDate}
        />

        <Text style={styles.label}>Amount</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 150.00"
          value={amount}
          onChangeText={setAmount}
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Description</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Grocery Shopping"
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Location</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Walmart"
          value={location}
          onChangeText={setLocation}
        />

        <Text style={styles.label}>Transaction Type</Text>
        <View style={styles.optionsContainer}>
          {transactionTypes.map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.optionButton,
                type === t && styles.optionButtonSelected
              ]}
              onPress={() => setType(t)}
            >
              <Text
                style={[
                  styles.optionText,
                  type === t && styles.optionTextSelected
                ]}
              >
                {t}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Category</Text>
        <View style={styles.optionsContainer}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryButton,
                category === cat && styles.categoryButtonSelected
              ]}
              onPress={() => setCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === cat && styles.categoryTextSelected
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddTransaction}
        >
          <Text style={styles.addButtonText}>Add Transaction</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  formContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
    marginTop: 10,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 8,
  },
  optionButton: {
    flex: 1,
    minWidth: 100,
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  optionButtonSelected: {
    borderColor: '#3498db',
    backgroundColor: '#3498db',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  optionTextSelected: {
    color: 'white',
  },
  categoryButton: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    marginRight: 8,
    marginBottom: 8,
  },
  categoryButtonSelected: {
    borderColor: '#3498db',
    backgroundColor: '#3498db',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  categoryTextSelected: {
    color: 'white',
  },
  addButton: {
    backgroundColor: '#27ae60',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 20,
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});