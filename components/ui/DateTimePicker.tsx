import RNDateTimePicker from '@react-native-community/datetimepicker';
import { Platform, Text, TextInput, View } from 'react-native';
import { useMemo, useRef, useState } from 'react';
import { Control, Controller } from 'react-hook-form';

type Props = {
  id: string;
  value?: any;
  setValue?: (value: any) => void;
  errorMessages?: any[];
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
  label = '',
  placeholder = '',
  hideDetails = false,
  control,
}: Props) => {
  const [show, setShow] = useState(false);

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

  const inputContainerBorderStyle = useMemo(() => {
    switch (theme) {
      case 'blurry':
        return 'border-white/20';
      default:
        return 'border-gray-400';
    }
  }, [theme]);

  const firstMessage = useMemo(() => errorMessages[0], [errorMessages]);
  const inputRef = useRef<TextInput>(null);

  return (
    <View>
      {label && <Text className={titleStyle + ' mb-2'}>{label}</Text>}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => {
          const onDateChanged = (event: any, selectedDate: any) => {
            inputRef.current?.blur();

            setShow(false);
            if (selectedDate) {
              onChange(selectedDate);
            }
          };

          return (
            <View
              className={`${firstMessage ? 'border-red-400' : inputContainerBorderStyle} ${inputContainerStyle} focus:ring-primary-500 w-full rounded-lg border px-4 py-2 outline-0`}>
              <TextInput
                id={id}
                ref={inputRef}
                value={value instanceof Date ? value.toDateString() : ''}
                onFocus={() => setShow(true)}
                onBlur={onBlur}
                placeholder={placeholder}
                className={`text-xl ${inputStyle}`}
              />

              {show && (
                <RNDateTimePicker
                  value={value}
                  mode="date"
                  display="spinner"
                  minimumDate={new Date()}
                  onChange={onDateChanged}
                />
              )}
            </View>
          );
        }}
      />
      {!hideDetails && <Text className="mt-0.5 h-5 text-xs text-red-400">{firstMessage}</Text>}
    </View>
  );
};
