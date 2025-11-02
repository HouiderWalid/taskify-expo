import { View } from 'react-native';
import { Slot } from 'expo-router';

export default () => {
  return (
    <View className="bg-primary-500 h-screen items-center grow justify-center">
      <Slot />
    </View>
  );
};
