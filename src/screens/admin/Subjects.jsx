import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  getCourses,
  getSubjects,
  getSubjectsByCourseId,
} from '../../db/Database';
import { useIsFocused } from '@react-navigation/native';
import { FlatList } from 'react-native-gesture-handler';
import { Dropdown } from 'react-native-element-dropdown';

const Subjects = () => {
  const isFocused = useIsFocused();
  const [selectedTab, setSelectedTab] = useState(0);
  const [subjects, setSubjects] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    getCoursesList();
    getAllSubjects();
  }, [isFocused]);

  const getCoursesList = () => {
    getCourses(result => {
      const list = [];
      for (let i = 0; i < result.length; i++) {
        list.push({
          label: result[i].name,
          value: result[i].id,
        });
      }
      setCourses(list);
      if (list.length > 0) setSelectedCourse(list[0].value);
    });
  };

  const getAllSubjects = () => {
    getSubjects(
      res => {
        setSubjects(res);
      },
      err => console.log('err', err),
    );
  };

  const getSubjectsByCourse = courseId => {
    getSubjectsByCourseId(
      courseId,
      res => {
        setSubjects(res);
      },
      err => {
        setSubjects([]);
        console.log('err', err);
      },
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.allCoursesBtn,
            { backgroundColor: selectedTab == 0 ? 'black' : 'white' },
          ]}
          onPress={() => {
            setSelectedTab(0);
            getAllSubjects();
          }}
        >
          <Text style={{ color: selectedTab == 0 ? 'white' : 'black' }}>
            All Subjects
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.allCoursesBtn,
            { backgroundColor: selectedTab == 1 ? 'black' : 'white' },
          ]}
          onPress={() => {
            setSelectedTab(1);
            setSubjects([]);
          }}
        >
          <Text style={{ color: selectedTab == 1 ? 'white' : 'black' }}>
            Subjects By Course
          </Text>
        </TouchableOpacity>
      </View>
      {selectedTab == 1 && (
        <Dropdown
          data={courses}
          style={styles.dropdown}
          labelField={'label'}
          valueField={'value'}
          onChange={item => {
            getSubjectsByCourse(item.value);
          }}
        />
      )}
      <FlatList
        contentContainerStyle={{ marginTop: 20 }}
        data={subjects}
        renderItem={({ item }) => {
          return (
            <View style={styles.subjectItem}>
              <Text>{selectedTab == 0 ? item?.subject_name : item?.name}</Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default Subjects;

const styles = StyleSheet.create({
  container: { flex: 1 },
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 50,
  },
  allCoursesBtn: {
    padding: 10,
    borderWidth: 1,
    marginLeft: 50,
  },
  subjectItem: {
    width: '90%',
    height: 100,
    borderWidth: 1,
    borderRadius: 10,
    alignSelf: 'center',
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdown: {
    width: '90%',
    height: 50,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
    paddingHorizontal: 8,
    marginTop: 20,
    alignSelf: 'center',
  },
});
