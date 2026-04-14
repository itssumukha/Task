import React, { useState } from 'react';
import { View,TouchableOpacity} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ToDoList from '../list/Todolist';
import { Icon } from '@rneui/themed';
import styles from '../styles/cardstyle';
import { ScrollView, Text } from 'react-native-gesture-handler';

function HomeScreen() {
  const navigation = useNavigation();
  const [tasks, setTasks] = useState<any[]>([]);

  const addtask = (task: string, description: string, dueDate: string, taskId?: number) => {
    if (taskId !== undefined) {
      setTasks((prevTasks) =>
        prevTasks.map((t) =>
          t.id === taskId ? { ...t, task, description, dueDate } : t
        )
      );
    } else {
      setTasks([...tasks, { id: Math.floor(Math.random() * 100), task, description, dueDate }]);
    }
  };

  const deletetask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (task: string, description: string, dueDate: string, id: number) => {
    navigation.navigate('Newtask', { task, description, dueDate, id, addtask, editMode: true });
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {/* <Button
        title="Add New Task"
        onPress={() => navigation.navigate('Newtask', { addtask, editMode: false })}
      /> */}
      <TouchableOpacity style={styles.plusButton}  onPress={() => navigation.navigate('Newtask', { addtask, editMode: false })}>
        <Icon name="plus" type="font-awesome" color="#fff" size={20} /><Text style={styles.btntxt}>Add New Task</Text>
      </TouchableOpacity>
      <ScrollView style={{ flex: 1 }}>
        <ToDoList tasks={tasks} deletetask={deletetask} editTask={editTask} />
      </ScrollView>
    </View>
  );
}

export default HomeScreen;
