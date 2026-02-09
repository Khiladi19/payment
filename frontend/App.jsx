import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './android/app/src/screens/LoginScreen'
import RegisterScreen from './android/app/src/screens/RegisterScreen';
import PaymentListScreen from './android/app/src/screens/PaymentListScreen'
import AddPaymentScreen from './android/app/src/screens/AddPaymentScreen'
import ProfileScreen from './android/app/src/screens/ProfileScreen'

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />



        <Stack.Screen name="Payments" component={PaymentListScreen} />
        <Stack.Screen name="AddPayment" component={AddPaymentScreen} />


      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
