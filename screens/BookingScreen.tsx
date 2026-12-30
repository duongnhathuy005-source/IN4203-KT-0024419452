
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Switch,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Booking'>;

export default function BookingScreen({ route, navigation }: Props) {
  const { homestay } = route.params;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [breakfast, setBreakfast] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const nameError =
    (submitted || name.length > 0) && name.trim() === ''
      ? 'Họ tên không được để trống'
      : '';

  const phoneError =
    (submitted || phone.length > 0) && !/^0\d{9}$/.test(phone)
      ? 'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0'
      : '';

  const handleBooking = () => {
    setSubmitted(true);

    if (name.trim() === '' || !/^0\d{9}$/.test(phone)) {
      return;
    }

    // Form hợp lệ thì mở Modal tóm tắt
    setModalVisible(true);
  };

  const handleConfirm = () => {
    setModalVisible(false);

    Alert.alert(
      'Đặt phòng thành công!',
      'Thông tin đặt phòng của bạn đã được xác nhận.',
      [
        {
          text: 'OK',
          onPress: () => navigation.popToTop(),
        },
      ]
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.tag}>AURORA LUXE COLLECTION</Text>

        <Text style={styles.title}>Đặt phòng</Text>

        <Text style={styles.subtitle}>
          {homestay.name}
        </Text>
      </View>

      <View style={styles.form}>
        {/* Họ tên */}
        <Text style={styles.label}>Họ và tên</Text>

        <TextInput
          style={[styles.input, nameError ? styles.inputError : null]}
          placeholder="Nhập họ và tên"
          placeholderTextColor="#89958D"
          value={name}
          onChangeText={setName}
        />

        {nameError ? (
          <Text style={styles.errorText}>{nameError}</Text>
        ) : null}

        {/* Số điện thoại */}
        <Text style={styles.label}>Số điện thoại</Text>

        <TextInput
          style={[styles.input, phoneError ? styles.inputError : null]}
          placeholder="Nhập số điện thoại"
          placeholderTextColor="#89958D"
          value={phone}
          onChangeText={(value) =>
            setPhone(value.replace(/\D/g, '').slice(0, 10))
          }
          keyboardType="number-pad"
          maxLength={10}
        />

        {phoneError ? (
          <Text style={styles.errorText}>{phoneError}</Text>
        ) : null}

        {/* Ăn sáng */}
        <View style={styles.breakfastRow}>
          <View>
            <Text style={styles.label}>Có ăn sáng</Text>

            <Text style={styles.breakfastText}>
              Đăng ký thêm bữa sáng
            </Text>
          </View>

          <Switch
            value={breakfast}
            onValueChange={setBreakfast}
            trackColor={{
              false: '#D4DCD6',
              true: '#245C4F',
            }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Giá phòng */}
        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>Giá phòng mỗi đêm</Text>

          <Text style={styles.price}>
            {homestay.price.toLocaleString('vi-VN')} đ
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={handleBooking}
        >
          <Text style={styles.buttonText}>Xác nhận đặt phòng</Text>
        </TouchableOpacity>
      </View>

      {/* Modal tóm tắt thông tin */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              Xác nhận đặt phòng
            </Text>

            <Text style={styles.modalSubtitle}>
              Vui lòng kiểm tra thông tin
            </Text>

            <View style={styles.modalDivider} />

            <Text style={styles.modalLabel}>Homestay</Text>
            <Text style={styles.modalValue}>{homestay.name}</Text>

            <Text style={styles.modalLabel}>Họ và tên</Text>
            <Text style={styles.modalValue}>{name.trim()}</Text>

            <Text style={styles.modalLabel}>Số điện thoại</Text>
            <Text style={styles.modalValue}>{phone}</Text>

            <Text style={styles.modalLabel}>Có ăn sáng</Text>
            <Text style={styles.modalValue}>
              {breakfast ? 'Có' : 'Không'}
            </Text>

            <Text style={styles.modalLabel}>Giá mỗi đêm</Text>
            <Text style={styles.modalPrice}>
              {homestay.price.toLocaleString('vi-VN')} đ
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Huỷ</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleConfirm}
              >
                <Text style={styles.confirmText}>Đồng ý</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F4EF',
  },

  content: {
    paddingBottom: 30,
  },

  header: {
    backgroundColor: '#245C4F',
    paddingHorizontal: 24,
    paddingTop: 45,
    paddingBottom: 30,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  tag: {
    fontSize: 11,
    letterSpacing: 2,
    color: '#C6A56B',
    fontWeight: 'bold',
  },

  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 15,
  },

  subtitle: {
    fontSize: 15,
    color: '#E2EDE7',
    marginTop: 8,
  },

  form: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2EDE7',
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#24332D',
    marginBottom: 8,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#DCE5DE',
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#24332D',
    backgroundColor: '#FAFBF9',
    marginBottom: 6,
  },

  inputError: {
    borderColor: '#D64545',
  },

  errorText: {
    color: '#D64545',
    fontSize: 12,
    marginBottom: 16,
  },

  breakfastRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 12,
  },

  breakfastText: {
    fontSize: 13,
    color: '#89958D',
    marginTop: 4,
  },

  priceBox: {
    backgroundColor: '#E2EDE7',
    padding: 16,
    borderRadius: 12,
    marginTop: 20,
  },

  priceLabel: {
    fontSize: 13,
    color: '#89958D',
  },

  price: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245C4F',
    marginTop: 6,
  },

  button: {
    backgroundColor: '#245C4F',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 25,
  },

  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  modalBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 24,
  },

  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#245C4F',
    textAlign: 'center',
  },

  modalSubtitle: {
    fontSize: 13,
    color: '#89958D',
    textAlign: 'center',
    marginTop: 8,
  },

  modalDivider: {
    height: 1,
    backgroundColor: '#E2EDE7',
    marginVertical: 20,
  },

  modalLabel: {
    fontSize: 13,
    color: '#89958D',
    marginTop: 12,
  },

  modalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#24332D',
    marginTop: 4,
  },

  modalPrice: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#245C4F',
    marginTop: 4,
  },

  modalButtons: {
    flexDirection: 'row',
    marginTop: 25,
    gap: 12,
  },

  cancelButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#E2EDE7',
    alignItems: 'center',
  },

  cancelText: {
    color: '#245C4F',
    fontWeight: 'bold',
    fontSize: 15,
  },

  confirmButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: '#245C4F',
    alignItems: 'center',
  },

  confirmText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
