import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'; // [cite: 31, 35, 38]

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}> 
        <View style={styles.content}>
          <Text style={styles.headerText}>My Profile App</Text> 
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Ekranın tamamını kaplamasını sağlar [cite: 49]
    backgroundColor: '#f0f2f5', // Kılavuzda istenen açık gri renk [cite: 50]
  },
  content: {
    padding: 20, // İçerik için boşluk [cite: 51]
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  }
});