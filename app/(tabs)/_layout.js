import { Tabs } from 'expo-router';
import Feather from 'react-native-vector-icons/Feather';
import { View } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

function TabBarIcon({ name, color, focused }) {
  return (
    <View style={{ justifyContent: 'center', alignItems: 'center' }}>
      <Feather name={name} size={24} color={color} />
      {focused && (
        <View
          style={{
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: '#e05d8d',
            marginTop: 4,
          }}
        />
      )}
    </View>
  );
}

export default function Layout() {
  const { colors } = useContext(ThemeContext);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#e05d8d',
        tabBarInactiveTintColor: colors.subtext,
        tabBarStyle: {
          backgroundColor: colors.primary,
          borderTopWidth: 0,
          height: 70,
          paddingTop: 10,
          paddingBottom: 14,
        },
        tabBarItemStyle: {
          height: 70,
          justifyContent: 'center',
          alignItems: 'center',
          paddingTop: 0,
          paddingBottom: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="home" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="analytics"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="bar-chart" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="payment-portal"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="credit-card" color={color} focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="transaction-history"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabBarIcon name="clock" color={color} focused={focused} />
          ),
        }}
      />
    </Tabs>
  );
}
