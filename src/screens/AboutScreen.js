import { View, Text, Pressable, StyleSheet } from 'react-native';

// Update these if your name/ID differ from college records.
const STUDENT_NAME = 'Brent Joshua Samson';
const STUDENT_ID = '101580271';

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>About</Text>

        <Text style={styles.label}>Full name</Text>
        <Text style={styles.value}>{STUDENT_NAME}</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>{STUDENT_ID}</Text>

        <Text style={styles.course}>COMP3074 – Assignment 2</Text>
      </View>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Pay Calculator</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f4f6f8' },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
  },
  heading: { fontSize: 24, fontWeight: '700', color: '#1f2933', marginBottom: 16 },
  label: { fontSize: 14, color: '#7b8794', marginTop: 8 },
  value: { fontSize: 20, fontWeight: '600', color: '#1f2933' },
  course: { marginTop: 20, fontSize: 14, color: '#52606d' },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' },
});
