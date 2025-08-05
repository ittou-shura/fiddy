import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <Text>Manage your profile, security, and app preferences.</Text>
      <Link href="/" style={styles.link}><Text>Back to Dashboard</Text></Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F7FF' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 10 },
  link: { marginTop: 20 }
});
