import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from 'react-native'; // TouchableOpacity ve Alert eklendi [cite: 112]

const ProfileCard = ({ name, role, imageSource }) => {
  
  // Karta tıklandığında çalışacak fonksiyon [cite: 114]
  const handlePress = () => {
    Alert.alert("Profil Bilgisi", `You tapped on ${name}'s profile.`); // [cite: 114, 115]
  };

  return (
    // Tüm kart içeriğini TouchableOpacity ile sarmalıyoruz [cite: 113, 115]
    <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
      <View style={styles.card}>
        <Image source={imageSource} style={styles.avatar} />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.role}>{role}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', 
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginVertical: 10,
    // Gölge ayarları [cite: 80]
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, 
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  role: {
    fontSize: 14,
    color: 'gray',
  },
});

export default ProfileCard;