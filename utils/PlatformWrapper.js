import { Platform } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

export async function pickCSVFile() {
  if (Platform.OS === 'web') {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.csv';
      input.onchange = async () => {
        const file = input.files[0];
        if (!file) return reject('No file selected');

        const reader = new FileReader();
        reader.onload = () => {
          resolve({ name: file.name, content: reader.result });
        };
        reader.onerror = reject;
        reader.readAsText(file);
      };
      input.click();
    });
  } else {
    const result = await DocumentPicker.getDocumentAsync({ type: 'text/csv' });
    if (result.canceled) return null;

    const uri = result.assets[0].uri;
    const content = await FileSystem.readAsStringAsync(uri);
    return { name: result.assets[0].name, content };
  }
}
