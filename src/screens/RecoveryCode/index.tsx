import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from 'models/navigation.types';
import { Logo } from '@components/Logo';
import { Button } from '@components/Button';
import { styles } from './styles';

type RecoveryCodeNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'RecoveryCode'
>;

type RecoveryCodeRouteProp = RouteProp<AuthStackParamList, 'RecoveryCode'>;

interface Props {
  navigation: RecoveryCodeNavigationProp;
  route: RecoveryCodeRouteProp;
}

export const RecoveryCodeScreen: React.FC<Props> = ({ navigation, route }) => {
  const { email } = route.params;

  const handleContinue = () => {
    navigation.navigate('AuthenticationCode', {
      email,
      action: 'passwordReset',
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Logo subtitle="Hello, john@gmail.com" />

      <View style={styles.formContainer}>
        <Text style={styles.title}>Success!</Text>
        <Text style={styles.subtitle}>
          Congratulation John. Your account has been successfully verified. Now you can
          use the features offered by the rukkor application
        </Text>

        <View style={styles.successIcon}>
          <Text style={styles.successText}>✓</Text>
        </View>

        <Button
          title="Ok"
          onPress={handleContinue}
        />
      </View>
    </ScrollView>
  );
};
