import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useAuth } from '@hooks/useAuth';
import { Button } from '@components/Button';
import { styles } from './styles';

export const HomeScreen: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.content}>
        <Text style={styles.welcomeText}>Welcome to Rukkor!</Text>
        <Text style={styles.userText}>
          Hello, {user?.first_name} {user?.last_name}
        </Text>
        <Text style={styles.emailText}>{user?.email}</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Details</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Username:</Text>
            <Text style={styles.infoValue}>{user?.username}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email:</Text>
            <Text style={styles.infoValue}>{user?.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>First Name:</Text>
            <Text style={styles.infoValue}>{user?.first_name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Last Name:</Text>
            <Text style={styles.infoValue}>{user?.last_name}</Text>
          </View>
        </View>

        <Button
          title="Logout"
          onPress={logout}
          variant="outline"
        />
      </View>
    </ScrollView>
  );
};
