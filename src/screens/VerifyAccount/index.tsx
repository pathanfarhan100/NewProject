import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from 'models/navigation.types';
import { Logo } from '@components/Logo';
import { Button } from '@components/Button';
import { useAuth } from '@hooks/useAuth';
import { styles } from './styles';

type VerifyAccountNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'VerifyAccount'
>;

type VerifyAccountRouteProp = RouteProp<AuthStackParamList, 'VerifyAccount'>;

interface Props {
  navigation: VerifyAccountNavigationProp;
  route: VerifyAccountRouteProp;
}

export const VerifyAccountScreen: React.FC<Props> = ({ navigation, route }) => {
  const { email } = route.params;

  const handleContinue = () => {
    navigation.navigate('AuthenticationCode', {
      email,
      action: 'register',
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Logo subtitle="Hello, john@gmail.com" />

      <View style={styles.formContainer}>
        <Text style={styles.title}>Verify your account</Text>
        <Text style={styles.subtitle}>
          We have sent a verification code on your email address. Please check
          your email and enter the 6 symbols code to verify your account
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
