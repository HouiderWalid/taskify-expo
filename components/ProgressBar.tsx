import {Text, View} from "react-native";

type Props = {
    value: any,
    title?: string,
}

export default function ProgressBar(props: Props) {

    return (
      <View className="flex flex-col gap-3">
        <View className="flex justify-between">
          <Text>{props.title}</Text>
          <Text>{props.value}%</Text>
        </View>
        <View className="h-2.5 w-full rounded-full flex-row bg-gray-200">
            <Text style={{
                      width: props.value + '%',
                      height: 8,
                      backgroundColor: 'blue'
                  }}
            />
        </View>
      </View>
    );
}