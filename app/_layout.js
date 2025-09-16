import { ThemeProvider } from '../context/ThemeContext';
import { Slot } from 'expo-router';
import { BankProvider } from '../context/BankContext';
import Toast from 'react-native-toast-message';

export default function RootLayout() {
  return (
    <ThemeProvider>
      <BankProvider>
        <Slot />
        <Toast />
      </BankProvider>
    </ThemeProvider>
  );
}
