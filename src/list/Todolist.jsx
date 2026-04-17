import React from 'react';
import { View, Text, FlatList } from 'react-native';
import CheckboxComponent from '../reactnativeelements/Checkboxx';
import { Card } from '@rneui/themed';
import styles from '../styles/cardstyle';
import { Button } from '@rneui/themed';

const ToDoList = ({ tasks, deletetask, editTask }) => {
  return (
    <View >
      if(tasks.length === 0){
        <Text style={styles.text}>No Pending Tasks.Add a new task to get started.</Text>
      }
      <FlatList
        scrollEnabled={true}
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Card containerStyle={styles.card}>
            <Card.Title>{item.task}</Card.Title>
            <Card.Divider />
            <Text style={styles.text}>Description: {item.description}</Text>
            <Text style={styles.text}>Due Date: {item.dueDate}</Text>
            <CheckboxComponent onPress={() => console.log(`Checkbox pressed for task: ${item.task}`)} />
            <View style={styles.btn}>
              <Button
                title="Delete"
                onPress={() => deletetask(item.id)} color="error"
                containerStyle={styles.equalBtn}
              />
              <Button
                title="Edit"
                onPress={() => editTask(item.task, item.description, item.dueDate, item.id)}
                containerStyle={styles.equalBtn}
                color="primary"
              />
            </View>
          </Card>
        )}
      />
    </View>
  );
};

export default ToDoList;
