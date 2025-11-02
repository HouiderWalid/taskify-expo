import { Text, TextInput, View } from 'react-native';
import { Control, Controller } from 'react-hook-form';
import { useMemo } from 'react';

type Props = {
  id: string;
  value?: any;
  setValue?: (value: any) => void;
  errorMessages?: any[];
  multiline?: boolean;
  numberOfLines?: number;
  name: string;
  label?: string;
  theme?: string;
  placeholder?: string;
  hideDetails?: boolean;
  control: Control<any>;
};

export default ({
  id,
  value = undefined,
  setValue = (value) => {},
  name,
  theme = undefined,
  errorMessages = [],
  multiline = false,
  numberOfLines = 1,
  label = '',
  placeholder = '',
  hideDetails = false,
  control,
}: Props) => {
  const titleStyle = useMemo(() => {
    switch (theme) {
      case 'blurry':
        return 'text-white';
      default:
        return 'text-black';
    }
  }, [theme]);

  const inputStyle = useMemo(() => {
    switch (theme) {
      case 'blurry':
        return 'placeholder:text-white/30 text-white';
      default:
        return 'placeholder:text-gray-400 text-black';
    }
  }, [theme]);

  const inputContainerStyle = useMemo(() => {
    switch (theme) {
      case 'blurry':
        return 'bg-white/20 focus-within::border-white';
      default:
        return '';
    }
  }, [theme]);

  const inputContainerBorderStyle = useMemo(()=>{
    switch (theme) {
      case 'blurry':
        return 'border-white/20';
      default:
        return 'border-gray-400';
    }
  }, [theme])

  const firstMessage = useMemo(() => errorMessages[0], [errorMessages]);

  return (
    <View>
      {label && <Text className={titleStyle + ' mb-2 text-xl'}>{label}</Text>}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => (
          <View
            className={`${firstMessage ? 'border-red-400' : inputContainerBorderStyle} ${inputContainerStyle} focus:ring-primary-500 w-full rounded-lg border px-4 py-2 outline-0`}>
            <TextInput
              className={`text-xl ${inputStyle}`}
              id={id}
              multiline={multiline}
              numberOfLines={numberOfLines}
              placeholder={placeholder}
              onChangeText={onChange}
              onBlur={onBlur}
              value={value}
            />
          </View>
        )}
      />
      {!hideDetails && <Text className="mt-0.5 h-5 text-xs text-red-400">{firstMessage}</Text>}
    </View>
  );
};
