import { FlatList, Pressable, Text, TextInput, View } from 'react-native';
import { Control, Controller } from 'react-hook-form';
import { useMemo, useRef, useState } from 'react';
import { get } from 'lodash-es';

type Props = {
  id: string;
  value?: any;
  items: any[];
  itemTextKey?: string;
  itemValueKey?: string;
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
  items = [],
  itemTextKey = 'text',
  itemValueKey = 'value',
  name,
  theme = undefined,
  errorMessages = [],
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

  const inputContainerBorderStyle = useMemo(() => {
    switch (theme) {
      case 'blurry':
        return 'border-white/20';
      default:
        return 'border-gray-400';
    }
  }, [theme]);

  const firstMessage = useMemo(() => errorMessages[0], [errorMessages]);

  return (
    <View>
      {label && <Text className={titleStyle + ' mb-2 text-xl'}>{label}</Text>}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => {
          let [isTextInputFocused, setIsTextInputFocused] = useState(false);
          const [search, setSearch] = useState('');
          const input = useRef<TextInput>(null);
          const selected = items.find((item) => get(item, itemValueKey) === value);
          const selectedText = get(selected, itemTextKey);

          const filteredItems = items.filter((item) =>
            new RegExp(search, 'gi').test(get(item, itemTextKey))
          );

          function onInputTextBlur() {
            setIsTextInputFocused(false);
            onBlur();
          }

          return (
            <View
              className={`${firstMessage ? 'border-red-400' : inputContainerBorderStyle} ${inputContainerStyle} focus:ring-primary-500 w-full rounded-lg border px-4 py-2 outline-0`}>
              <View className="flex-row items-center gap-2">
                <Text className={`text-xl ${selectedText ? '' : 'hidden'}`} onPress={() => input.current?.focus()}>
                  {selectedText}
                </Text>
                <TextInput
                  value={search}
                  onChangeText={(value) => setSearch(value)}
                  ref={input}
                  className={`text-xl ${inputStyle} w-full`}
                  id={id}
                  placeholder={selectedText ? '' : placeholder}
                  onFocus={() => setIsTextInputFocused(true)}
                  onBlur={onInputTextBlur}
                />
              </View>

              <FlatList
                keyboardShouldPersistTaps="always"
                style={{ display: isTextInputFocused ? 'flex' : 'none', height: 200 }}
                data={filteredItems}
                renderItem={({ item }) => {
                  const itemText = get(item, itemTextKey);
                  const itemValue = get(item, itemValueKey);
                  const isSelected = itemValue === value;
                  return (
                    <Pressable
                      className={`active:bg-gray-200 ${isSelected ? 'bg-primary-200' : ''} p-4`}
                      onPress={() => {
                        setSearch('');
                        onChange(itemValue);
                        input.current?.blur();
                      }}>
                      <Text className="text-xl">{itemText}</Text>
                    </Pressable>
                  );
                }}
              />
            </View>
          );
        }}
      />
      {!hideDetails && <Text className="mt-0.5 h-5 text-xs text-red-400">{firstMessage}</Text>}
    </View>
  );
};
