import React, { useState, useEffect } from 'react';
import { View, TextInput, Platform, TouchableOpacity} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import styles from '../styles/cardstyle';
import { Button } from '@rneui/themed';
import Ionicons from 'react-native-vector-icons/Ionicons';

interface AddNewToDoProps {
  addtask: (
    task: string,
    description: string,
    dueDate: string,
    taskId?: number
  ) => void;
  task?: string;
  description?: string;
  dueDate?: string;
  taskId?: number;
  editMode?: boolean;
  route?: any;
  navigation?: any;
}

const Addeditlist: React.FC<AddNewToDoProps> = ({
  addtask,
  route,
  navigation,
}) => {
  const [task, setTask] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [taskId, setTaskId] = useState<number | null>(null);

  useEffect(() => {
    if (route?.params?.editMode) {
      setEditMode(true);
      setTask(route.params.task || '');
      setDescription(route.params.description || '');
      setDueDate(route.params.dueDate || '');
      setTaskId(route.params.id || null);
    }
  }, [route?.params]);

  const handleSave = () => {
    addtask(task, description, dueDate, taskId || undefined);
    navigation.popToTop();
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const formattedDate = selectedDate.toISOString().split('T')[0];
      setDueDate(formattedDate);
    }
  };

  return (
    <View>
      <TextInput
        placeholder="Task"
        value={task}
        onChangeText={setTask}
        style={styles.textInput}
      />
      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        style={styles.textInput}
      />
      <View style={styles.dateInputContainer}>
        <TextInput
          style={styles.dateInput}
          placeholder="Select Due Date"
          value={dueDate}
          editable={false}
          pointerEvents="none"
        />
        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          style={styles.iconContainer}
        >
          <Ionicons name="calendar-outline" size={24} color="#2196F3" />
        </TouchableOpacity>
      </View>

      {showDatePicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'calendar'}
          onChange={onChangeDate}
        />
      )}

      <View style={styles.btn12}>
        <Button
          title={editMode ? 'Update Task' : 'Add Task'}
          onPress={handleSave}
          containerStyle={styles.equalBtn}
        />
        <Button
          title="Cancel"
          onPress={() => navigation.popToTop()}
          color="error"
          containerStyle={styles.equalBtn}
        />
      </View>
    </View>
  );
};
export default Addeditlist;
