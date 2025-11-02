import clsx from 'clsx';
import React, { useEffect, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

type Props = {
  type: 'success' | 'error' | 'warning';
  as?: 'snack' | 'global';
  className?: string;
  timeout?: number;
  message: string;
  absolute?: boolean;
  open: boolean;
  onCloseAction?: () => void;
};
export default function FormAlertMessage({
  type,
  as = 'snack',
  timeout = -1,
  message,
  absolute = false,
  className = '',
  open = false,
  onCloseAction = () => {},
}: Props) {
  useEffect(() => {
    if (!open) {
      return;
    }

    if (timeout > 0) {
      setTimeout(() => onCloseAction(), timeout);
    }
  }, [open]);

  const icon: any = useMemo(
    () =>
      type === 'success' ? 'checkmark-circle' : type === 'error' ? 'close-circle' : 'alert-circle',
    [type]
  );

  return (
    <View
      className={clsx(
        className,
        as === 'snack' ? 'bottom-16' : 'bottom-4',
        'z-50 flex-row items-center rounded-lg p-5 text-white shadow-sm',
        open ? 'flex' : 'hidden',
        absolute && 'absolute',
        type === 'success' ? 'bg-green-600' : type === 'error' ? 'bg-red-500' : 'bg-gray-600'
      )}>
      {icon && <Ionicons name={icon} size={25} color="white" />}
      <Text className="ms-3 text-lg font-normal text-white">{message}</Text>
      <Pressable className="ms-auto" onPress={onCloseAction}>
        <Ionicons name="close" size={20} color="white" />
      </Pressable>
    </View>
  );
}
