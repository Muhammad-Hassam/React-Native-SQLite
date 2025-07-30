import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { getCourses } from '../../db/Database';

const Courses = () => {
  const naviagtion = useNavigation();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getCourses(result => {
      setCourses(result);
    });
  }, []);

  const renderItem = ({ item, ind }) => {
    return (
      <View key={ind} style={styles.courseItem}>
        <Text style={styles.courseName}>{item.name}</Text>
        <Text style={styles.fees}>{'Pkr. ' + item.fees}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList data={courses} renderItem={renderItem} />
      <TouchableOpacity style={styles.addCourseBtn}>
        <Text
          style={styles.btnTxt}
          onPress={() => {
            naviagtion.navigate('AddCourse');
          }}
        >
          + Add Course
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Courses;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  courseName: {
    fontSize: 30,
    fontWeight: '600',
  },
  fees: {
    color: 'green',
    fontSize: 20,
    fontWeight: '600',
  },
  courseItem: {
    width: '90% ',
    height: 100,
    borderRadius: 10,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    marginTop: 20,
  },
  addCourseBtn: {
    width: 200,
    height: 50,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    bottom: 100,
    right: 20,
    borderRadius: 30,
  },
  btnTxt: {
    color: 'white',
    fontSize: 20,
  },
});
