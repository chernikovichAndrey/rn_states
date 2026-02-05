import { Alert } from 'react-native';
import { string } from '@/shared';

export const showErrorAlert = (message: string, onPress: () => void): void => {
  Alert.alert(string.error, message, [{ text: string.ok, onPress }]);
};
