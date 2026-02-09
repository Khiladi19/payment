import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ToastAndroid,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from 'react-native';

import { useNavigation, useFocusEffect } from '@react-navigation/native';

import API from '../services/api';
import Navbar from '../components/Navbar';

const PaymentListScreen = () => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const navigation = useNavigation();

  // Auto refresh when screen comes in focus
  useFocusEffect(
    useCallback(() => {
      fetchPayments();
    }, []),
  );

  //  Fetch payments
  const fetchPayments = async () => {
    try {
      setLoading(true);
      const res = await API.get('/api/payments');
      setPayments(res.data);
    } catch (error) {
      ToastAndroid.show('Failed to load payments', ToastAndroid.SHORT);
    } finally {
      setLoading(false);
    }
  };

  // Refresh Handler
  const onRefresh = async () => {
    try {
      setRefreshing(true);
      const res = await API.get('/api/payments');
      setPayments(res.data);
    } catch (error) {
      ToastAndroid.show('Refresh failed', ToastAndroid.SHORT);
    } finally {
      setRefreshing(false);
    }
  };

  //  Delete with confirmation
  const handleDelete = (id) => {
    Alert.alert(
      'Delete Payment',
      'Are you sure you want to delete this payment method?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await API.delete(`/api/payments/${id}`);
              ToastAndroid.show(
                'Payment deleted',
                ToastAndroid.SHORT
              );
              fetchPayments();
            } catch (error) {
              ToastAndroid.show(
                'Delete failed',
                ToastAndroid.SHORT
              );
            }
          },
        },
      ]
    );
  };

  //  Single Card
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.type}>{item.paymentType}</Text>

      {item.bankName && <Text>Bank: {item.bankName}</Text>}
      {item.ifscCode && <Text>IFSC: {item.ifscCode}</Text>}
      {item.upiId && <Text>UPI: {item.upiId}</Text>}
      {item.paytmNumber && <Text>Paytm: {item.paytmNumber}</Text>}
      {item.paypalEmail && <Text>PayPal: {item.paypalEmail}</Text>}
      {item.usdtAddress && <Text>USDT: {item.usdtAddress}</Text>}

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('AddPayment', {
              isEdit: true,
              payment: item,
            })
          }
        >
          <Text style={styles.edit}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => handleDelete(item._id)}>
          <Text style={styles.delete}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Loader UI
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0a7cff" />
      </View>
    );
  }

  //  Empty State UI
  if (!loading && payments.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>No payment methods added yet</Text>

        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => navigation.navigate('AddPayment')}
        >
          <Text style={styles.addText}>+ Add Payment</Text>
        </TouchableOpacity>
      </View>
    );
  }

  //  List UI
  return (
    <View style={{ flex: 1 }}>
        <Navbar />
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate('AddPayment')}
      >
        <Text style={styles.addText}>+ Add Payment</Text>
      </TouchableOpacity>

      {/* <FlatList
        data={payments}
        keyExtractor={item => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      /> */}

      <FlatList
        data={payments}
        keyExtractor={item => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#0a7cff']}
          />
        }
      />
    </View>
  );
};

export default PaymentListScreen;

//
// ================= STYLES =================
//

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    margin: 10,
    borderRadius: 10,
    elevation: 3,
  },
  type: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  addBtn: {
    backgroundColor: '#0a7cff',
    padding: 15,
    margin: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  addText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  edit: {
    color: 'blue',
    fontWeight: '600',
  },
  delete: {
    color: 'red',
    fontWeight: '600',
  },
});
