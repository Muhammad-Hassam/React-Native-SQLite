import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, { useState } from 'react';
import { insertCourse } from '../../db/Database';

const AddCourses = () => {
  const [name, setName] = useState('');
  const [fees, setFees] = useState('');

  const addCourse = () => {
    insertCourse(
      name,
      parseInt(fees),
      res => {
        console.log(res, 'res');
        setFees('');
        setName('');
      },
      err => {
        console.log('err', err);
      },
    );
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter Course Name"
        style={styles.input}
      />
      <TextInput
        value={fees}
        onChangeText={setFees}
        placeholder="Enter Fees"
        style={styles.input}
      />
      <TouchableOpacity style={styles.submitBtn} onPress={() => addCourse()}>
        <Text style={styles.btnText}> Submit Course</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddCourses;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
  submitBtn: {
    width: '90%',
    height: 50,
    marginTop: 20,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
  },
  btnText: {
    color: 'white',
  },
});
