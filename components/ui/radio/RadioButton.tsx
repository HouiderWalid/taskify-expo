import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';

type Props = {
  value: any;
  className?:string
  selected: boolean;
  children: React.ReactNode;
  onCheck?: (value: any) => void;
};

export default ({ value, className, onCheck = () => {}, selected = false, children }: Props) => {
  return (
    <Pressable onPress={() => onCheck(value)} className={className + ' flex-row gap-2'}>
      <Ionicons name={('radio-button-' + (selected ? 'on' : 'off')) as any} size={25} />
      <Text className="text-xl">{children}</Text>
    </Pressable>
  );
};
