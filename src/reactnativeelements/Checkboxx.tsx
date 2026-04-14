import React, { useState } from 'react';
import { CheckBox } from 'react-native-elements';
import styles from '../styles/cardstyle';

interface CheckboxProps {
  onPress: () => void;
}

const CheckboxComponent: React.FC<CheckboxProps> = ({ onPress }) => {
  const [checked, setChecked] = useState(false);

  const handlePress = () => {
    setChecked(!checked);
    onPress();
  };

  return (
    <CheckBox
      title={checked ? 'Completed' : 'Mark as Complete'}
      checked={checked}
      onPress={handlePress}
      containerStyle={styles.checkboxContainer}
      textStyle={styles.checkboxText}
      checkedColor="green"
      uncheckedColor="red"
    />
  );
};

export default CheckboxComponent;
