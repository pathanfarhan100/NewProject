import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { styles } from './styles';

interface CheckBoxProps {
  checked: boolean;
  onPress: () => void;
  label: string;
  error?: string;
  touched?: boolean;
}

export const CheckBox: React.FC<CheckBoxProps> = ({
  checked,
  onPress,
  label,
  error,
  touched,
}) => {
  const hasError = touched && error;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={onPress}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
          {checked && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={styles.label}>{label}</Text>
      </TouchableOpacity>
      {hasError && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};
