import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from 'models/navigation.types';
import { useAuth } from '@hooks/useAuth';
import { Logo } from '@components/Logo';
import { Input } from '@components/Input';
import { Button } from '@components/Button';
import { CheckBox } from '@components/CheckBox';
import { registerValidationSchema } from '@services/validationService';
import { RegisterFormData } from 'models/auth.types';
import { styles } from './styles';

type SignUpScreenNavigationProp = NativeStackNavigationProp<
  AuthStackParamList,
  'SignUp'
>;

interface Props {
  navigation: SignUpScreenNavigationProp;
}

export const SignUpScreen: React.FC<Props> = ({ navigation }) => {
  const { register } = useAuth();
  const [formData, setFormData] = useState<RegisterFormData>({
    email: '',
    username: '',
    firstName: '',
    lastName: '',
    password: '',
    confirmPassword: '',
    tosAccept: false,
    privacyPolicyAccept: false,
  });
  const [errors, setErrors] = useState<Partial<RegisterFormData>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof RegisterFormData, boolean>>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof RegisterFormData) => (value: any) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  const handleBlur = (field: keyof RegisterFormData) => () => {
    setTouched({ ...touched, [field]: true });
  };

  const validateForm = async (): Promise<boolean> => {
    try {
      await registerValidationSchema.validate(formData, { abortEarly: false });
      setErrors({});
      return true;
    } catch (err: any) {
      const validationErrors: any = {};
      err.inner.forEach((error: any) => {
        validationErrors[error.path] = error.message;
      });
      setErrors(validationErrors);
      return false;
    }
  };

  const handleSignUp = async () => {
    const allTouched = Object.keys(formData).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(allTouched);

    const isValid = await validateForm();
    if (!isValid) return;

    try {
      setLoading(true);
      await register(formData);
      navigation.navigate('AuthenticationCode', {
        email: formData.email,
        action: 'register',
      });
    } catch (error: any) {
      Alert.alert('Registration Failed', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Logo subtitle="Hello, john@gmail.com" />

        <View style={styles.formContainer}>
          <Text style={styles.title}>Get started</Text>
          <Text style={styles.subtitle}>
            Lorem ipsum dolor sit amet consectetur. Ullamcorper lorem orci
            neque nibh nec dictum velit.
          </Text>

          <Input
            label="First name"
            placeholder="Enter first name"
            value={formData.firstName}
            onChangeText={handleChange('firstName')}
            onBlur={handleBlur('firstName')}
            error={errors.firstName}
            touched={touched.firstName}
            autoCapitalize="words"
          />

          <Input
            label="Last name"
            placeholder="Enter last name"
            value={formData.lastName}
            onChangeText={handleChange('lastName')}
            onBlur={handleBlur('lastName')}
            error={errors.lastName}
            touched={touched.lastName}
            autoCapitalize="words"
          />

          <Input
            label="Username"
            placeholder="Enter username"
            value={formData.username}
            onChangeText={handleChange('username')}
            onBlur={handleBlur('username')}
            error={errors.username}
            touched={touched.username}
            autoCapitalize="none"
          />

          <Input
            label="Email"
            placeholder="Enter email"
            value={formData.email}
            onChangeText={handleChange('email')}
            onBlur={handleBlur('email')}
            error={errors.email}
            touched={touched.email}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Input
            label="Password"
            placeholder="Enter password"
            value={formData.password}
            onChangeText={handleChange('password')}
            onBlur={handleBlur('password')}
            error={errors.password}
            touched={touched.password}
            isPassword
            autoCapitalize="none"
          />

          <Input
            label="Confirm password"
            placeholder="Re-enter password"
            value={formData.confirmPassword}
            onChangeText={handleChange('confirmPassword')}
            onBlur={handleBlur('confirmPassword')}
            error={errors.confirmPassword}
            touched={touched.confirmPassword}
            isPassword
            autoCapitalize="none"
          />

          <CheckBox
            checked={formData.tosAccept}
            onPress={() => handleChange('tosAccept')(!formData.tosAccept)}
            label="I read and accept the Terms of Service"
            // error={errors.tosAccept}
            touched={touched.tosAccept}
          />

          <CheckBox
            checked={formData.privacyPolicyAccept}
            onPress={() =>
              handleChange('privacyPolicyAccept')(!formData.privacyPolicyAccept)
            }
            label="I read and accept the Privacy Policy"
            // error={errors.privacyPolicyAccept}
            touched={touched.privacyPolicyAccept}
          />

          <Button
            title="Sign up"
            onPress={handleSignUp}
            loading={loading}
          />

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
