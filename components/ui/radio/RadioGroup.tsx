import { FlatList, Text, View } from 'react-native';
import { Control, Controller } from 'react-hook-form';
import { useMemo } from 'react';
import RadioButton from './RadioButton';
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

  const firstMessage = useMemo(() => errorMessages[0], [errorMessages]);

  return (
    <View>
      {label && <Text className={titleStyle + ' mb-2 text-xl'}>{label}</Text>}
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value } }) => {
          return (
            <FlatList
              data={items}
              renderItem={({ item }) => {
                const itemValue = get(item, itemValueKey);
                const isSelected = itemValue === value;

                function onButtonCheck(value: any) {
                  onChange(value);
                  onBlur();
                }

                return (
                  <RadioButton className="mb-2" value={itemValue} onCheck={onButtonCheck} selected={isSelected}>
                    {get(item, itemTextKey)}
                  </RadioButton>
                );
              }}
            />
          );
        }}
      />
      {!hideDetails && <Text className="mt-0.5 h-5 text-xs text-red-400">{firstMessage}</Text>}
    </View>
  );
};
