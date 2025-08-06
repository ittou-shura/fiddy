import { Tabs } from 'expo-router';
import Feather from 'react-native-vector-icons/Feather';
import { View } from 'react-native';
import { BankProvider } from '../../context/BankContext';
import Toast from 'react-native-toast-message'; // ✅ Import Toast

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
  return (
    <BankProvider>
      <>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarShowLabel: false,
            tabBarActiveTintColor: '#e05d8d',
            tabBarInactiveTintColor: '#ccc',
            tabBarStyle: {
              backgroundColor: '#181828',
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
                <TabBarIcon
                  name="credit-card"
                  color={color}
                  focused={focused}
                />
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

        <Toast /> {/* ✅ Add Toast component */}
      </>
    </BankProvider>
  );
}
