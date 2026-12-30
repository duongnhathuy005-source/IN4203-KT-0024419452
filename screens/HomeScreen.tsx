
import React, { useEffect, useState } from 'react';

import {
  StyleSheet,
  View,
  FlatList,
  ActivityIndicator,
  TextInput,
  Text,
  TouchableOpacity,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import HomestayCard from '../components/HomestayCard';
import { fetchHomestays } from '../services/api';
import type { Homestay, RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  const [data, setData] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [search, setSearch] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [favorites, setFavorites] = useState<string[]>([]);

  // Tải danh sách homestay
  useEffect(() => {
    const loadData = async () => {
      const startTime = Date.now();

      try {
        const result = await fetchHomestays();
        setData(result);
      } catch (error) {
        console.log('Lỗi tải homestay:', error);
        setData([]);
      } finally {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(0, 1000 - elapsed);

        setTimeout(() => {
          setLoading(false);
        }, remaining);
      }
    };

    loadData();
  }, []);

  // Tìm kiếm và lọc theo ngân sách
  const filtered = data.filter((item) => {
    const matchSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.area.toLowerCase().includes(search.toLowerCase());

    const matchPrice =
      maxPrice === '' || item.price <= Number(maxPrice);

    return matchSearch && matchPrice;
  });

  // Bật / tắt yêu thích
  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={0}
    >
      {/* Header thu gọn */}
      <View style={styles.header}>
        <Text style={styles.tag}>
          AURORA LUXE COLLECTION
        </Text>

        <Text style={styles.title}>
          Tìm chốn nghỉ dưỡng
        </Text>

        <Text style={styles.subtitle}>
          Khám phá homestay dành riêng cho bạn
        </Text>

        <View style={styles.favoriteBox}>
          <Text style={styles.favoriteText}>
            ♡ Yêu thích: {favorites.length}
          </Text>
        </View>
      </View>

      {/* Danh sách co giãn khi bàn phím mở */}
      <FlatList
        style={styles.scrollArea}
        data={loading ? [] : filtered}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="always"
        keyboardDismissMode="none"
        showsVerticalScrollIndicator={true}
        nestedScrollEnabled={true}
        contentContainerStyle={styles.listContent}

        ListHeaderComponent={
          <>
            {/* Tìm kiếm */}
            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>⌕</Text>

              <TextInput
                style={styles.searchInput}
                placeholder="Tìm homestay hoặc khu vực..."
                placeholderTextColor="#89958D"
                value={search}
                onChangeText={setSearch}
                returnKeyType="search"
              />
            </View>

            {/* Lọc ngân sách */}
            <View style={styles.budgetBox}>
              <Text style={styles.budgetLabel}>
                Ngân sách tối đa mỗi đêm (VNĐ)
              </Text>

              <TextInput
                style={styles.budgetInput}
                placeholder="Ví dụ: 500000"
                placeholderTextColor="#89958D"
                keyboardType="number-pad"
                value={maxPrice}
                onChangeText={(value) =>
                  setMaxPrice(value.replace(/\D/g, ''))
                }
              />

              <TouchableOpacity onPress={() => setMaxPrice('')}>
                <Text style={styles.clearBudget}>
                  Xóa bộ lọc giá
                </Text>
              </TouchableOpacity>
            </View>

            {/* Tiêu đề danh sách */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Homestay nổi bật
              </Text>

              <Text style={styles.count}>
                {loading ? '...' : `${filtered.length} địa điểm`}
              </Text>
            </View>
          </>
        }

        renderItem={({ item }) => (
          <HomestayCard
            homestay={item}
            isFavorite={favorites.includes(item.id)}
            onPress={() => {
              Keyboard.dismiss();

              navigation.navigate('Detail', {
                homestay: item,
              });
            }}
            onFavorite={() => toggleFavorite(item.id)}
          />
        )}

        ListEmptyComponent={
          loading ? (
            <View style={styles.loader}>
              <ActivityIndicator
                size="large"
                color="#245C4F"
              />

              <Text style={styles.loadingText}>
                Đang tải danh sách homestay...
              </Text>
            </View>
          ) : (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyIcon}>⌕</Text>

              <Text style={styles.emptyTitle}>
                Chưa tìm thấy homestay phù hợp
              </Text>

              <Text style={styles.emptyText}>
                Thử nhập tên, khu vực hoặc ngân sách khác nhé.
              </Text>
            </View>
          )
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F4EF',
  },

  // Header gọn hơn
  header: {
    backgroundColor: '#245C4F',
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 16,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  tag: {
    fontSize: 10,
    letterSpacing: 2,
    color: '#C6A56B',
    fontWeight: 'bold',
  },

  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },

  subtitle: {
    fontSize: 13,
    color: '#E2EDE7',
    marginTop: 5,
  },

  favoriteBox: {
    alignSelf: 'flex-start',
    marginTop: 12,
    backgroundColor: '#FFFFFF20',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  favoriteText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  scrollArea: {
    flex: 1,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginTop: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2EDE7',
  },

  searchIcon: {
    fontSize: 24,
    color: '#245C4F',
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    height: 46,
    fontSize: 14,
    color: '#24332D',
  },

  budgetBox: {
    marginHorizontal: 16,
    marginTop: 10,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2EDE7',
  },

  budgetLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#24332D',
  },

  budgetInput: {
    height: 42,
    borderWidth: 1,
    borderColor: '#DCE5DE',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginTop: 8,
    color: '#24332D',
  },

  clearBudget: {
    color: '#245C4F',
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 8,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#24332D',
  },

  count: {
    fontSize: 13,
    color: '#89958D',
  },

  loader: {
    minHeight: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 16,
    fontSize: 14,
    color: '#89958D',
  },

  emptyBox: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 40,
  },

  emptyIcon: {
    fontSize: 45,
    color: '#C6A56B',
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#24332D',
    marginTop: 12,
    textAlign: 'center',
  },

  emptyText: {
    fontSize: 14,
    color: '#89958D',
    marginTop: 8,
    textAlign: 'center',
  },

  listContent: {
    paddingBottom: 40,
  },
});
