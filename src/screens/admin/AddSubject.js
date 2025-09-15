import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { useIsFocused, useRoute } from '@react-navigation/native';
import { getCourses, insertSubject } from '../../db/Database';
import { Dropdown } from 'react-native-element-dropdown';

const AddSubject = () => {
  const { params } = useRoute();
  const [courses, setCourses] = useState([]);
  const [selectedCours, setSelectedCourse] = useState('');
  const [subject, setSubject] = useState('');

  const isFocused = useIsFocused();

  useEffect(() => {
    getCoursesList();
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

  return (
    <View style={styles.container}>
      <TextInput
        value={subject}
        onChangeText={setSubject}
        placeholder="Enter Subject Name"
        style={styles.input}
      />
      <Dropdown
        data={courses}
        style={styles.dropdown}
        labelField={'label'}
        valueField={'value'}
        onChange={item => {
          setSelectedCourse(item.value);
        }}
      />
      <TouchableOpacity
        style={styles.submitBtn}
        onPress={() =>
          insertSubject(
            subject,
            selectedCours,
            res => {
              setSubject('');
              setSelectedCourse('');
              Alert.alert('Subject saved');
            },
            err => {
              Alert.alert('error', err);
            },
          )
        }
      >
        <Text style={styles.btnText}>
          {params.type === 'edit' ? 'Update Subject' : 'Submit Subject'}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddSubject;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  input: {
    width: '90%',
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
    alignSelf: 'center',
    paddingLeft: 20,
    color: 'black',
    marginTop: 20,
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
  btnText: {
    color: 'white',
  },
  submitBtn: {
    width: '90%',
    height: 50,
    marginTop: 50,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    alignSelf: 'center',
  },
});
