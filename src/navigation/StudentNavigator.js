import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Register from '../screens/student/Register';
import Login from '../screens/student/Login';
import Dashboard from '../screens/student/Dashboard';

const Stack = createStackNavigator();
const StudentNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Register" component={Register} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Dashboard" component={Dashboard} />
    </Stack.Navigator>
  );
};

export default StudentNavigator;
