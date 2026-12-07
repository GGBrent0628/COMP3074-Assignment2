import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import {
  parseNumber,
  validateInputs,
  calculatePay,
  formatMoney,
} from '../utils/payCalculator';

export default function MainScreen({ navigation }) {
  // User input (kept as text so the TextInputs stay controlled)
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // Validation errors and calculated output
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    Keyboard.dismiss();
    const newErrors = validateInputs(hours, rate, taxRate);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setResult(null);
      return;
    }

    setResult(
      calculatePay(parseNumber(hours), parseNumber(rate), parseNumber(taxRate))
    );
  };

  const handleClear = () => {
    setHours('');
    setRate('');
    setTaxRate('');
    setErrors({});
    setResult(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Pay Calculator</Text>

        <View style={styles.card}>
          <InputField
            label="Number of hours worked"
            value={hours}
            onChangeText={setHours}
            placeholder="e.g. 45"
            error={errors.hours}
          />
          <InputField
            label="Hourly rate ($)"
            value={rate}
            onChangeText={setRate}
            placeholder="e.g. 20"
            error={errors.rate}
          />
          <InputField
            label="Tax rate (%)"
            value={taxRate}
            onChangeText={setTaxRate}
            placeholder="e.g. 13"
            error={errors.tax}
          />

          <View style={styles.buttonRow}>
            <Pressable
              style={({ pressed }) => [styles.button, pressed && styles.pressed]}
              onPress={handleCalculate}
            >
              <Text style={styles.buttonText}>Calculate</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                styles.button,
                styles.secondaryButton,
                pressed && styles.pressed,
              ]}
              onPress={handleClear}
            >
              <Text style={[styles.buttonText, styles.secondaryText]}>Clear</Text>
            </Pressable>
          </View>
        </View>

        {result && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Results</Text>
            <ResultRow label="Pay" value={formatMoney(result.pay)} />
            <ResultRow label="Overtime pay" value={formatMoney(result.overtimePay)} />
            <ResultRow label="Total pay" value={formatMoney(result.totalPay)} bold />
            <ResultRow label="Tax" value={formatMoney(result.tax)} />
          </View>
        )}

        <Pressable onPress={() => navigation.navigate('About')}>
          <Text style={styles.link}>About this app</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function InputField({ label, value, onChangeText, placeholder, error }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9aa0a6"
        keyboardType="decimal-pad"
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

function ResultRow({ label, value, bold }) {
  return (
    <View style={styles.resultRow}>
      <Text style={[styles.resultLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.resultValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: '#f4f6f8' },
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 26, fontWeight: '700', color: '#1f2933', marginBottom: 16 },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  field: { marginBottom: 14 },
  label: { fontSize: 15, fontWeight: '600', color: '#3e4c59', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd2d9',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1f2933',
  },
  inputError: { borderColor: '#d64545' },
  errorText: { color: '#d64545', marginTop: 4, fontSize: 13 },
  buttonRow: { flexDirection: 'row', gap: 12, marginTop: 4 },
  button: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#2563eb',
  },
  pressed: { opacity: 0.7 },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
  secondaryText: { color: '#2563eb' },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8, color: '#1f2933' },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e4e7eb',
  },
  resultLabel: { fontSize: 16, color: '#3e4c59' },
  resultValue: { fontSize: 16, color: '#1f2933' },
  bold: { fontWeight: '700' },
  link: { color: '#2563eb', textAlign: 'center', fontSize: 15, marginTop: 4 },
});
