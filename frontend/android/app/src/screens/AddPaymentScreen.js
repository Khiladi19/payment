// import React, { useState ,useEffect} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   ScrollView,
// } from 'react-native';
// import API from '../services/api';
// import { useNavigation } from '@react-navigation/native';

// const AddPaymentScreen = ({ route}) => {
//   const [paymentType, setPaymentType] = useState('');
//   const [form, setForm] = useState({});
//   const { isEdit, payment } = route.params || {};
//   const navigation = useNavigation();

//   const paymentTypes = ['Bank', 'Paytm', 'UPI', 'PayPal', 'USDT'];

//   const handleChange = (key, value) => {
//     setForm({ ...form, [key]: value });
//   };

//    useEffect(() => {
//     if (isEdit && payment) {
//       setPaymentType(payment.paymentType);
//       setForm(payment);
//     }
//   }, []);

//   const handleSubmit = async () => {
//     try {
//       if (isEdit) {
//         await API.put(`/api/payments/${payment._id}`, {
//           paymentType,
//           ...form,
//         });
//       } else {
//         await API.post('/api/payments', {
//           paymentType,
//           ...form,
//         });
//       }

//       Alert.alert('Success', isEdit ? 'Payment updated' : 'Payment added');
//       navigation.goBack();
//     } catch (err) {
//       Alert.alert('Error', 'Something went wrong');
//     }
//   };

//   return (
//     <ScrollView contentContainerStyle={styles.container}>
//       <Text style={styles.title}>Add Payment Method</Text>

//       {/* PAYMENT TYPE BUTTONS */}
//       {paymentTypes.map(type => (
//         <TouchableOpacity
//           key={type}
//           style={[styles.typeBtn, paymentType === type && styles.activeType]}
//           onPress={() => setPaymentType(type)}
//         >
//           <Text
//             style={[styles.typeText, paymentType === type && styles.activeText]}
//           >
//             {type}
//           </Text>
//         </TouchableOpacity>
//       ))}

//       {/* BANK */}
//       {paymentType === 'Bank' && (
//         <>
//           <TextInput
//             placeholder="IFSC Code"
//             style={styles.input}
//             onChangeText={v => handleChange('ifscCode', v)}
//           />
//           <TextInput
//             placeholder="Branch Name"
//             style={styles.input}
//             onChangeText={v => handleChange('branchName', v)}
//           />
//           <TextInput
//             placeholder="Bank Name"
//             style={styles.input}
//             onChangeText={v => handleChange('bankName', v)}
//           />
//           <TextInput
//             placeholder="Account Number"
//             style={styles.input}
//             onChangeText={v => handleChange('accountNumber', v)}
//           />
//           <TextInput
//             placeholder="Account Holder Name"
//             style={styles.input}
//             onChangeText={v => handleChange('accountHolderName', v)}
//           />
//         </>
//       )}

//       {/* PAYTM */}
//       {paymentType === 'Paytm' && (
//         <TextInput
//           placeholder="Paytm Number"
//           style={styles.input}
//           onChangeText={v => handleChange('paytmNumber', v)}
//         />
//       )}

//       {/* UPI */}
//       {paymentType === 'UPI' && (
//         <TextInput
//           placeholder="UPI ID"
//           style={styles.input}
//           onChangeText={v => handleChange('upiId', v)}
//         />
//       )}

//       {/* PAYPAL */}
//       {paymentType === 'PayPal' && (
//         <TextInput
//           placeholder="PayPal Email"
//           style={styles.input}
//           onChangeText={v => handleChange('paypalEmail', v)}
//         />
//       )}

//       {/* USDT */}
//       {paymentType === 'USDT' && (
//         <TextInput
//           placeholder="USDT Wallet Address"
//           style={styles.input}
//           onChangeText={v => handleChange('usdtAddress', v)}
//         />
//       )}

//       {/* SUBMIT */}
//       <TouchableOpacity style={styles.button} onPress={handleSubmit}>
//         {/* <Text style={styles.buttonText}>Save Payment</Text> */}
//         <Text style={styles.buttonText}>{isEdit ? 'Update Payment' : 'Save Payment'}</Text>

//       </TouchableOpacity>
//     </ScrollView>
//   );
// };

// export default AddPaymentScreen;

// // style css
// const styles = StyleSheet.create({
//   container: {
//     padding: 20,
//     backgroundColor: '#fff',
//     flexGrow: 1,
//   },
//   title: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ddd',
//     padding: 12,
//     borderRadius: 8,
//     marginBottom: 15,
//   },
//   button: {
//     backgroundColor: '#000',
//     padding: 15,
//     borderRadius: 8,
//     marginTop: 10,
//   },
//   buttonText: {
//     color: '#fff',
//     textAlign: 'center',
//     fontWeight: 'bold',
//   },
//   typeBtn: {
//     borderWidth: 1,
//     borderColor: '#000',
//     padding: 10,
//     borderRadius: 8,
//     marginBottom: 10,
//   },
//   activeType: {
//     backgroundColor: '#000',
//   },
//   typeText: {
//     textAlign: 'center',
//   },
//   activeText: {
//     color: '#fff',
//   },
// });



import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import API from '../services/api';

const paymentTypes = ['Bank', 'Paytm', 'UPI', 'PayPal', 'USDT'];

const AddPaymentScreen = ({ navigation, route }) => {
  const isEdit = route?.params?.isEdit || false;
  const paymentData = route?.params?.payment || null;

  const [paymentType, setPaymentType] = useState('');
  const [form, setForm] = useState({});
  const [loading, setLoading] = useState(false);

  //  Prefill data in edit mode
  useEffect(() => {
    if (isEdit && paymentData) {
      setPaymentType(paymentData.paymentType);
      setForm(paymentData);
    }
  }, []);

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = async () => {
    if (!paymentType) {
      Alert.alert('Error', 'Please select payment type');
      return;
    }

    try {
      setLoading(true);

      const payload = {
        paymentType,
        ...form,
      };

      if (isEdit) {
        //UPDATE
        await API.put(`/api/payments/${paymentData._id}`, payload);
        Alert.alert('Success', 'Payment updated successfully');
      } else {
        // ADD
        await API.post('/api/payments', payload);
        Alert.alert('Success', 'Payment added successfully');
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>
        {isEdit ? 'Edit Payment Method' : 'Add Payment Method'}
      </Text>

      {/* Payment Type Selector */}
      {!isEdit &&
        paymentTypes.map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.typeBtn,
              paymentType === type && styles.activeType,
            ]}
            onPress={() => setPaymentType(type)}
          >
            <Text
              style={[
                styles.typeText,
                paymentType === type && styles.activeText,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}

      {/* BANK */}
      {paymentType === 'Bank' && (
        <>
          <TextInput
            placeholder="IFSC Code"
            style={styles.input}
            value={form.ifscCode || ''}
            onChangeText={(v) => handleChange('ifscCode', v)}
          />
          <TextInput
            placeholder="Branch Name"
            style={styles.input}
            value={form.branchName || ''}
            onChangeText={(v) => handleChange('branchName', v)}
          />
          <TextInput
            placeholder="Bank Name"
            style={styles.input}
            value={form.bankName || ''}
            onChangeText={(v) => handleChange('bankName', v)}
          />
          <TextInput
            placeholder="Account Number"
            style={styles.input}
            value={form.accountNumber || ''}
            onChangeText={(v) => handleChange('accountNumber', v)}
          />
          <TextInput
            placeholder="Account Holder Name"
            style={styles.input}
            value={form.accountHolderName || ''}
            onChangeText={(v) =>
              handleChange('accountHolderName', v)
            }
          />
        </>
      )}

      {/* PAYTM */}
      {paymentType === 'Paytm' && (
        <TextInput
          placeholder="Paytm Number"
          style={styles.input}
          value={form.paytmNumber || ''}
          onChangeText={(v) => handleChange('paytmNumber', v)}
        />
      )}

      {/* UPI */}
      {paymentType === 'UPI' && (
        <TextInput
          placeholder="UPI ID"
          style={styles.input}
          value={form.upiId || ''}
          onChangeText={(v) => handleChange('upiId', v)}
        />
      )}

      {/* PAYPAL */}
      {paymentType === 'PayPal' && (
        <TextInput
          placeholder="PayPal Email"
          style={styles.input}
          value={form.paypalEmail || ''}
          onChangeText={(v) =>
            handleChange('paypalEmail', v)
          }
        />
      )}

      {/* USDT */}
      {paymentType === 'USDT' && (
        <TextInput
          placeholder="USDT Wallet Address"
          style={styles.input}
          value={form.usdtAddress || ''}
          onChangeText={(v) =>
            handleChange('usdtAddress', v)
          }
        />
      )}

      {/* SAVE BUTTON */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading
            ? 'Please wait...'
            : isEdit
            ? 'Update Payment'
            : 'Save Payment'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddPaymentScreen;

//
// ================= STYLES =================
//

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#0a7cff',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  typeBtn: {
    borderWidth: 1,
    borderColor: '#0a7cff',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  activeType: {
    backgroundColor: '#0a7cff',
  },
  typeText: {
    textAlign: 'center',
    fontWeight: '500',
  },
  activeText: {
    color: '#fff',
  },
});
