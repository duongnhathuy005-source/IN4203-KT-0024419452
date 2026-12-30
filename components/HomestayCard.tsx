
import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';

import type { Homestay } from '../types';

interface Props {
  homestay: Homestay;
  isFavorite?: boolean;
  onPress?: () => void;
  onFavorite?: () => void;
}

export default function HomestayCard({
  homestay,
  isFavorite = false,
  onPress,
  onFavorite,
}: Props) {
  const firstLetter = homestay.name.charAt(0).toUpperCase();

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={onPress}
      onLongPress={onFavorite}
      delayLongPress={500}
    >
      {/* Ô vuông chữ cái đầu */}
      <View style={styles.iconBox}>
        <Text style={styles.iconText}>
          {firstLetter}
        </Text>
      </View>

      {/* Tên và khu vực */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {homestay.name}
        </Text>

        <Text style={styles.area} numberOfLines={1}>
          📍 {homestay.area}
        </Text>
      </View>

      {/* Giá ở cuối hàng */}
      <Text style={styles.price}>
        {homestay.price.toLocaleString('vi-VN')} đ
      </Text>

      {/* Trái tim yêu thích */}
      {isFavorite && (
        <Text style={styles.heart}>❤️</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2EDE7',
  },

  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#245C4F',
    justifyContent: 'center',
    alignItems: 'center',
  },

  iconText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#C6A56B',
  },

  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#24332D',
  },

  area: {
    fontSize: 13,
    color: '#89958D',
    marginTop: 5,
  },

  price: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#245C4F',
  },

  heart: {
    fontSize: 20,
    marginLeft: 8,
  },
});
