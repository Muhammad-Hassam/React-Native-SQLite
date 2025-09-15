import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { insertCourse, updateCourse } from '../../db/Database';
import { useNavigation, useRoute } from '@react-navigation/native';

const AddCourses = () => {
  const { params } = useRoute();
  const navigation = useNavigation();
  const [name, setName] = useState(
    params.type === 'edit' ? params.data.name : '',
  );
  const [fees, setFees] = useState(
    params.type === 'edit' ? params.data.fees + '' : '',
  );
  const [message, setMessage] = useState({
    type: '',
    msg: '',
  });

  useEffect(() => {
    if (params.type === 'edit') {
      navigation.setOptions({ title: 'Update Course' });
    }
  }, [params.type]);

  const addCourse = () => {
    setMessage({
      type: '',
      msg: '',
    });
    if (params.type !== 'edit') {
      insertCourse(
        name,
        parseInt(fees),
        res => {
          setFees('');
          setName('');
          setMessage({ type: 'success', msg: 'course added successfully' });
        },
        err => {
          setMessage({ type: 'error', msg: err });
        },
      );
    } else {
      updateCourse(
        params.data.id,
        name,
        parseInt(fees),
        res => {
          setFees('');
          setName('');
          setMessage({ type: 'success', msg: 'course updated successfully' });
        },
        err => {
          setMessage({ type: 'error', msg: err });
        },
      );
    }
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
      {message.msg != '' && (
        <Text
          style={[
            {
              color: message.type === 'error' ? 'red' : 'green',
            },
            styles.msg,
          ]}
        >
          {message.msg}
        </Text>
      )}
      <TouchableOpacity style={styles.submitBtn} onPress={() => addCourse()}>
        <Text style={styles.btnText}>
          {params.type === 'edit' ? 'Update Course' : 'Submit Course'}
        </Text>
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
  msg: {
    alignSelf: 'flex-start',
    marginLeft: 30,
    marginTop: 10,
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
