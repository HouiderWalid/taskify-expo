import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import React, { useMemo } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  id?: any;
  className?: string;
  loading?: boolean;
  variant?: 'plain' | 'filled' | 'filled-reversed' | 'outlined' | 'outlined-reversed';
  disabled?: boolean;
  to?: string;
  icon?: string;
  type?: 'button' | 'submit';
  iconPosition?: 'before' | 'after';
  onClick?: () => void;
  children?: React.ReactNode;
};

export default ({
  id = null,
  className = '',
  loading = false,
  variant = 'plain',
  disabled = false,
  type = 'button',
  iconPosition = 'before',
  icon,
  to,
  onClick,
  children,
}: Props) => {
  const variantStyle = useMemo(() => {
    if (disabled) {
      return 'bg-gray-200 text-gray-500';
    }

    switch (variant) {
      case 'filled':
        return 'bg-primary-800 text-white active:bg-primary-950';
      case 'filled-reversed':
        return 'bg-white text-primary-800 active:bg-primary-950';
      case 'outlined':
        return 'border bg-white border-primary-800 text-primary-800 active:bg-white-200';
      case 'outlined-reversed':
        return 'border border-white-800 text-white-800 active:bg-white-200';
      case 'plain':
        return 'text-primary-800';
    }
  }, [disabled, variant]);

  const iconColor = useMemo(() => {
    switch (variant) {
      case 'filled':
      case 'filled-reversed':
        return 'white';
      default:
        return 'black'
    }
  }, [disabled, variant]);

  const router = useRouter();

  function onButtonClick() {
    if (to) {
      router.push(to);
    }

    if (onClick) {
      onClick();
    }
  }

  return (
    <Pressable
      onPress={onButtonClick}
      className={`${className} ${icon && !children ? 'rounded-full' : 'rounded-lg'} ${variantStyle} gap flex cursor-pointer items-center justify-center px-5 py-4 text-center`}>
      {loading ? (
        <ActivityIndicator size={25} className="text-primary-500" />
      ) : (
        <View className="w-fit flex-row items-center justify-center gap-4">
          {iconPosition === 'after' && children}
          {icon && <Ionicons name={icon as any} size={25} color={iconColor} />}
          {iconPosition === 'before' && children}
        </View>
      )}
    </Pressable>
  );
};
