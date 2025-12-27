import { StyleSheet, Text, View, ScrollView } from 'react-native'; // ScrollView eklendi [cite: 100]
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileCard from './components/ProfileCard'; // Bileşenimizi içe aktardık [cite: 92]

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Kartların ekrandan taşmasını önlemek için ScrollView içine alıyoruz [cite: 101] */}
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.headerText}>My Profile App</Text>

          {/* 1. Kart [cite: 93, 94] */}
          <ProfileCard 
            name="Ada Lovelace" 
            role="Mathematician" 
            imageSource={{ uri: 'https://picsum.photos/id/1027/150/150' }} 
          />

          {/* 2. Kart [cite: 93, 94] */}
          <ProfileCard 
            name="Grace Hopper" 
            role="Computer Scientist" 
            imageSource={{ uri: 'https://picsum.photos/id/1025/150/150' }} 
          />

          {/* 3. Kart [cite: 93, 94] */}
          <ProfileCard 
            name="Hedy Lamarr" 
            role="Inventor" 
            imageSource={{ uri: 'https://picsum.photos/id/64/150/150' }} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  scrollContent: {
    paddingBottom: 20, // Alt kısımda biraz boşluk bırakır
  },
  content: {
    padding: 20,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
});