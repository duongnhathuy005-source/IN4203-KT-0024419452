
import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

import { distanceKm, SCHOOL } from '../utils/distance';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: Props) {
  const { homestay } = route.params;

  const distance = distanceKm(SCHOOL, {
    lat: homestay.lat,
    lng: homestay.lng,
  });

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.tag}>AURORA LUXE COLLECTION</Text>

        <Text style={styles.name}>
          {homestay.name}
        </Text>

        <Text style={styles.area}>
          📍 {homestay.area}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Giá mỗi đêm</Text>

        <Text style={styles.price}>
          {homestay.price.toLocaleString('vi-VN')} đ
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Mô tả homestay</Text>

        <Text style={styles.description}>
          {homestay.desc}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Khoảng cách đến trường</Text>

        <Text style={styles.distance}>
          📍 {distance.toFixed(1)} km
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('Booking', { homestay })
        }
      >
        <Text style={styles.buttonText}>
          Đặt homestay
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F4EF',
  },

  hero: {
    backgroundColor: '#245C4F',
    paddingHorizontal: 24,
    paddingTop: 50,
    paddingBottom: 35,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  tag: {
    fontSize: 11,
    letterSpacing: 2,
    color: '#C6A56B',
    fontWeight: 'bold',
  },

  name: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 18,
  },

  area: {
    fontSize: 14,
    color: '#E2EDE7',
    marginTop: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2EDE7',
  },

  label: {
    fontSize: 14,
    color: '#89958D',
    fontWeight: 'bold',
  },

  price: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#245C4F',
    marginTop: 8,
  },

  description: {
    fontSize: 15,
    color: '#24332D',
    lineHeight: 24,
    marginTop: 10,
  },

  distance: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245C4F',
    marginTop: 10,
  },

  divider: {
    height: 1,
    backgroundColor: '#E2EDE7',
    marginVertical: 20,
  },

  button: {
    backgroundColor: '#245C4F',
    marginHorizontal: 20,
    marginBottom: 30,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
