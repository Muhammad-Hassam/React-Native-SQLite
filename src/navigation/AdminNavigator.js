import { View, Text } from 'react-native';
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Courses from '../screens/admin/Courses';
import AddCourses from '../screens/admin/AddCourses';
import AddSubject from '../screens/admin/AddSubject';
import Subjects from '../screens/admin/Subjects';

const Stack = createStackNavigator();

const AdminNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Courses" component={Courses} />
      <Stack.Screen name="Subjects" component={Subjects} />
      <Stack.Screen name="AddCourse" component={AddCourses} />
      <Stack.Screen name="AddSubject" component={AddSubject} />
    </Stack.Navigator>
  );
};

export default AdminNavigator;
