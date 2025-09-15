import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Image,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { deleteCourse, getCourses } from '../../db/Database';
import { deletePic, editPic } from '../../assets/images';

const Courses = () => {
  const naviagtion = useNavigation();
  const [courses, setCourses] = useState([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    getCoursesList();
  }, [isFocused]);

  const getCoursesList = () => {
    getCourses(result => {
      setCourses(result);
    });
  };

  const deletedCourses = id => {
    deleteCourse(
      id,
      res => {
        Alert.alert('Course deleted successfully');
        getCoursesList();
      },
      err => {
        Alert.alert(err);
      },
    );
  };

  const renderItem = ({ item, ind }) => {
    return (
      <View key={ind} style={styles.courseItem}>
        <View>
          <Text style={styles.courseName}>{item.name}</Text>
          <Text style={styles.fees}>{'Pkr. ' + item.fees}</Text>
        </View>
        <View style={{ gap: 16 }}>
          <TouchableOpacity onPress={() => deletedCourses(item?.id)}>
            <Image source={deletePic} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              naviagtion.navigate('AddCourse', { type: 'edit', data: item });
            }}
          >
            <Image source={editPic} style={styles.icon} />
          </TouchableOpacity>
        </View>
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
            naviagtion.navigate('AddCourse', { type: 'new' });
          }}
        >
          + Add Course
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.addCourseBtn, { bottom: 160 }]}>
        <Text
          style={styles.btnTxt}
          onPress={() => {
            naviagtion.navigate('AddSubject', { type: 'new' });
          }}
        >
          + Add Subject
        </Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.addCourseBtn, { bottom: 220 }]}>
        <Text
          style={styles.btnTxt}
          onPress={() => {
            naviagtion.navigate('Subjects');
          }}
        >
          View Subject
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
    fontSize: 25,
    fontWeight: '600',
  },
  fees: {
    color: 'green',
    fontSize: 15,
    fontWeight: '600',
  },
  courseItem: {
    width: '90% ',
    height: 100,
    borderRadius: 10,
    alignSelf: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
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
  icon: {
    width: 24,
    height: 24,
  },
});
