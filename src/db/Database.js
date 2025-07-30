import SQLite from 'react-native-sqlite-storage';

const db = SQLite.openDatabase(
  {
    name: 'studentapp.db',
    location: 'default',
  },
  () => {
    console.log('database created');
  },
  error => {
    console.log('error', error);
  },
);

export const initDB = () => {
  db.transaction(tx => {
    tx.executeSql(
      `
        CREATE TABLE IF NOT EXISTS courses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        fees INTEGER
        );
        `,
      [],
      () => console.log('✅ Courses table created'),
      (_, error) => {
        console.log('❌ Courses table creation error:', error);
        return true;
      },
    );

    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS subjects (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          course_id INTEGER,
          FOREIGN KEY(course_id) REFERENCES courses(id)
          )`,
      [],
      () => console.log('✅ Subjects table created'),
      (_, error) => {
        console.log('❌ Subjects table creation error:', error);
        return true;
      },
    );
  });
};

export const insertCourse = (name, fees, success, error) => {
  db.transaction(
    tx => {
      tx.executeSql(
        'INSERT INTO courses (name,fees) VALUES (?,?)',
        [name, fees],
        (_, res) => {
          console.log(res, 'res');
          success(res);
        },
        (_, err) => {
          console.log('Transaction err', err);
          error(err);
        },
      );
    },
    err => {
      console.log('Transaction err', err);
      error(err);
    },
  );
};

export const getCourses = callback => {
  db.transaction(tx => {
    tx.executeSql('SELECT * FROM courses', [], (_, { rows }) => {
      const result = [];
      for (let i = 0; i < rows.length; i++) {
        result.push(rows.item(i));
      }
      callback(result);
    });
  });
};
