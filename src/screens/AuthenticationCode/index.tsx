import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { AuthStackParamList } from 'models/navigation.types';
import { useAuth } from '@hooks/useAuth';
import { Logo } from '@components/Logo';
import { Button } from '@components/Button';
import { OTP_LENGTH } from '@utils/constants';
import { styles } from './styles';

type AuthenticationCodeNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'AuthenticationCode'
>;

type AuthenticationCodeRouteProp = RouteProp<
  AuthStackParamList,
  'AuthenticationCode'
>;

interface Props {
  navigation: AuthenticationCodeNavigationProp;
  route: AuthenticationCodeRouteProp;
}

export const AuthenticationCodeScreen: React.FC<Props> = ({ navigation, route }) => {
  const { email, action } = route.params;
  const { verifyOTP } = useAuth();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpCode = otp.join('');
    
    if (otpCode.length !== OTP_LENGTH) {
      Alert.alert('Invalid OTP', 'Please enter complete OTP code');
      return;
    }

    try {
      setLoading(true);
      await verifyOTP(email, otpCode, action);
      // Navigation will be handled by RootNavigator based on auth state
    } catch (error: any) {
      Alert.alert('Verification Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = () => {
    Alert.alert('OTP Resent', 'A new OTP has been sent to your email');
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <Logo subtitle="Hello, johndoe@gmail.com" />

      <View style={styles.formContainer}>
        <Text style={styles.title}>Authentication code</Text>
        <Text style={styles.subtitle}>
          We sent a 6 symbols code on your {email.slice(0, 3)}***{email.slice(-10)} email
          Check your email and enter the code generated
        </Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => { inputRefs.current[index] = ref; }}  // ✅ Use object assignment instead of returning
              style={styles.otpInput}
              value={digit}
              onChangeText={(value) => handleOtpChange(index, value)}
              onKeyPress={({ nativeEvent }) =>
                handleKeyPress(index, nativeEvent.key)
              }
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
            />
          ))}
        </View>

        <Button
          title="OK"
          onPress={handleVerify}
          loading={loading}
        />

        <TouchableOpacity
          onPress={handleResendCode}
          style={styles.resendContainer}
        >
          <Text style={styles.resendText}>Request code</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.resendContainer}
        >
          <Text style={styles.wrongEmailText}>
            Have you access to your phone / email ?
          </Text>
          <Text style={styles.resendLink}>Change email or phone number</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
