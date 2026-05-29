import Checkbox from 'expo-checkbox';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {

  const [totalConta, setTotalConta] = useState('')
  const [pessoas, setPessoas] = useState('')
  const [taxa, setTaxa] = useState(false)

  return (
    <ScrollView>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Bora Racha.app</Text>
      <StatusBar style="auto" />
    </View>

    <View style={styles.card}>
      <Text style={styles.cardTitle}>Quanto vai dar?</Text>

      <Text style={styles.cardTitle}>Valor da conta</Text>
      <TextInput 
      placeholder='Digite o valor da conta...'
      keyboardType='numeric'
      style={styles.input}
      value={totalConta}
      onChange={(texto) => setTotalConta(texto)}
      />

      <Text style={styles.cardTitle}>Quantas pessoas tem?</Text>
      <TextInput 
      keyboardType='numeric'
      style={styles.input}
      value={pessoas}
      onChange={(texto) => setPessoas(texto)}
      />

      <View style={styles.checkboxContainer}>
        <Checkbox 
          value={taxa}
          onValueChange={setTaxa}
        />
        <Text style={styles.checkboxLabel}>10% do garçom?</Text>
      </View>
    </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
