import React from 'react';
import { View, Text } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Addeditlist from '../list/Addeditlist';
import styles from '../styles/cardstyle';

function NewtaskScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { addtask, task, description, dueDate, id, editMode } = route.params || {};

  return (
    <View>
      <Text style={styles.texttitle}>New Task</Text>
      <Addeditlist
        addtask={addtask}
        task={task}
        description={description}
        dueDate={dueDate}
        taskId={id}
        editMode={editMode}
        route={route}
        navigation={navigation}
      />
    </View>
  );
}
export default NewtaskScreen;
