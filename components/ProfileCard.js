import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

// name, role ve imageSource prop'larını alıyoruz [cite: 64]
const ProfileCard = ({ name, role, imageSource }) => {
  return (
    <View style={styles.card}>
      <Image source={imageSource} style={styles.avatar} />
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.role}>{role}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff', 
    padding: 20,
    borderRadius: 15,
    alignItems: 'center', // İçeriği yatayda ortalar [cite: 71]
    marginVertical: 10, // Kartlar arası boşluk [cite: 72]
    // Platforma özel gölge ayarları [cite: 80]
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3, // Android için gölge [cite: 80]
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50, // Yuvarlak yapmak için [cite: 74]
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold', // Kalın yazı [cite: 76]
  },
  role: {
    fontSize: 14,
    color: 'gray', // Gri renk [cite: 77]
  },
});

export default ProfileCard;