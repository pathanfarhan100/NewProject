import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthStackParamList } from 'models/navigation.types';
import { LoginScreen } from '@screens/Login';
import { SignUpScreen } from '@screens/SignUp';
import { AuthenticationCodeScreen } from '@screens/AuthenticationCode';
import { VerifyAccountScreen } from '@screens/VerifyAccount';
import { RecoveryCodeScreen } from '@screens/RecoveryCode';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="AuthenticationCode" component={AuthenticationCodeScreen} />
      <Stack.Screen name="VerifyAccount" component={VerifyAccountScreen} />
      <Stack.Screen name="RecoveryCode" component={RecoveryCodeScreen} />
    </Stack.Navigator>
  );
};
