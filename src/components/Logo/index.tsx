import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';

interface LogoProps {
  subtitle?: string;
}

export const Logo: React.FC<LogoProps> = ({ subtitle }) => {
  return (
    <View style={styles.container}>
      <View style={styles.logoCircle}>
        <Text style={styles.logoText}>rukkor</Text>
      </View>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
};
