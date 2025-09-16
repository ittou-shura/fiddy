
import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from "@expo/vector-icons";
import { ThemeContext } from '../context/ThemeContext';

export default function SettingsScreen() {
    const router = useRouter();
    const { theme, toggleTheme, colors } = useContext(ThemeContext);

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            backgroundColor: colors.background,
            paddingTop: 10,
        },
        header: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingHorizontal: 20,
            marginBottom: 24,
        },
        headerTitle: {
            color: colors.text,
            fontSize: 20,
            fontWeight: '700',
        },
        content: {
            paddingHorizontal: 20,
        },
        section: {
            marginBottom: 24,
        },
        sectionTitle: {
            color: colors.text,
            fontSize: 18,
            fontWeight: '600',
            marginBottom: 12,
        },
        settingRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            backgroundColor: colors.card,
            padding: 16,
            borderRadius: 14,
        },
        settingLabel: {
            color: colors.text,
            fontSize: 16,
        },
        text: {
            color: colors.subtext,
            textAlign: 'center',
            marginTop: 20,
        },
    });

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={26} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 26 }} />
            </View>

            <View style={styles.content}>
                <Text style={styles.text}>Manage your profile, security, and app preferences.</Text>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Appearance</Text>
                    <View style={styles.settingRow}>
                        <Text style={styles.settingLabel}>Dark Mode</Text>
                        <Switch
                            value={theme === 'dark'}
                            onValueChange={toggleTheme}
                            trackColor={{ false: "#767577", true: "#81b0ff" }}
                            thumbColor={theme === 'dark' ? "#f5dd4b" : "#f4f3f4"}
                            ios_backgroundColor="#3e3e3e"
                        />
                    </View>
                </View>
            </View>
        </View>
    );
}
