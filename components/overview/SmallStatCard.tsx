import clsx from 'clsx';
import { ActivityIndicator, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  value: any;
  icon: any;
  time: string;
  text: string;
  loading: boolean;
  className?: string;
};

export default function SmallStatCard(props: Props) {

  return (
    <View
      className="flex flex-col gap-8 rounded-xl border grow-0 border-gray-200 bg-white p-4 shadow-sm">
      <View className="flex flex-row justify-between">
        <Ionicons name={props.icon} size={40} color="blue" />
        <View className="flex flex-col items-end">
          <Text className="text-3xl font-bold text-primary-700">{props.text}</Text>
          <View>
            {props.loading ? (
              <ActivityIndicator size={22} className="text-primary-500" />
            ) : (
              <Text className="text-3xl font-bold text-primary-700">{props.value}</Text>
            )}
          </View>
        </View>
      </View>
      <View className="flex flex-row justify-between items-center gap-2 border border-0 border-t-2 border-t-gray-300 pt-1 text-gray-500">
        <Ionicons name="time" size={20} />
        <Text className="text-lg">{props.time}</Text>
      </View>
    </View>
  );
}
