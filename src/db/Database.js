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

    tx.executeSql(
      `CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        course_id INTEGER,
        FOREIGN KEY(course_id) REFERENCES courses(id)
      )`,
      [],
      () => console.log('✅ Students table created'),
      (_, error) => {
        console.log('❌ Students table creation error:', error);
        return true;
      },
    );
  });
};

export const insertCourse = (name, fees, success, error) => {
  db.transaction(
    tx => {
      tx.executeSql(
        'SELECT * FROM courses WHERE name=?',
        [name],
        (_, { rows }) => {
          if (rows.length > 0) {
            error('course already exists');
          } else {
            tx.executeSql(
              'INSERT INTO courses (name,fees) VALUES (?,?)',
              [name, fees],
              (_, res) => {
                success(res);
              },
              (_, err) => {
                error(err);
              },
            );
          }
        },
        (_, err) => error(err),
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

export const updateCourse = (id, newCourse, newFees, success, error) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM courses WHERE name =? AND id!=?',
      [newCourse, id],
      (_, { rows }) => {
        if (rows.length > 0) {
          error('course with this name already exists');
        } else {
          tx.executeSql(
            'UPDATE courses SET name =? ,fees=? WHERE id=?',
            [newCourse, newFees, id],
            (_, res) => {
              success(res);
            },
            (_, er) => {
              error(er);
            },
          );
        }
      },
      err => {
        error(err);
      },
    );
  });
};

export const deleteCourse = (id, success, error) => {
  db.transaction(tx => {
    tx.executeSql(
      'DELETE FROM courses where id=?',
      [id],
      res => {
        success(res);
      },
      err => {
        error(err);
      },
    );
  });
};

export const insertSubject = (name, courseId, success, error) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM subjects WHERE name = ? AND course_id = ?',
      [name, courseId],
      (_, { rows }) => {
        if (rows.length > 0) {
          error('subjects already exists');
        } else {
          tx.executeSql(
            'INSERT INTO subjects (name,course_id) VALUES (?,?)',
            [name, courseId],
            (_, res) => {
              success(res);
            },
            (_, err) => {
              error(err);
            },
          );
        }
      },

      (_, err) => {
        error(err);
      },
    );
  });
};

export const getSubjects = (success, error) => {
  db.transaction(tx => {
    tx.executeSql(
      `SELECT subjects.id,
              subjects.name AS subject_name,
              courses.name AS course_name
       FROM subjects
       INNER JOIN courses ON subjects.course_id = courses.id`,
      [],
      (_, { rows }) => {
        const items = [];
        for (let i = 0; i < rows.length; i++) {
          items.push(rows.item(i));
        }
        success(items);
      },
      (_, err) => {
        error(err);
      },
    );
  });
};

export const getSubjectsByCourseId = (courseId, callback, error) => {
  db.transaction(tx => {
    tx.executeSql(
      'SELECT * FROM subjects where course_id=?',
      [courseId],
      (_, { rows }) => {
        if (rows.length > 0) {
          const items = [];
          for (let i = 0; i < rows.length; i++) {
            items.push(rows.item(i));
          }
          callback(items);
        } else {
          error('no subjects exist in this course');
        }
      },
    );
  });
};

export const insertStudent = (
  name,
  email,
  password,
  courseId,
  success,
  error,
) => {
  console.log(success, error, 'id');
  db.transaction(tx =>
    tx.executeSql(
      'INSERT INTO students (name, email, password, course_id) VALUES (?, ?, ?, ?)',
      [name, email, password, courseId],
      (_, res) => {
        success(res);
      },
      (_, err) => {
        error(err);
      },
    ),
  );
};

export const loginStudent = (email, password, callback, error) => {
  db.transaction(tx =>
    tx.executeSql(
      'SELECT * FROM students  where email=? AND password=?',
      [email, password],
      (_, { rows }) => {
        if (rows.length > 0) {
          callback(rows.item(0));
        } else {
          error('No user found');
        }
      },
      (_, err) => {
        error(err);
      },
    ),
  );
};
