import {
  SidebarInputType,
  type SerializedConnectInput,
} from '@useparagon/connect';
import { useMemo, useState } from 'react';

import { Combobox, Field, Option } from '@zendeskgarden/react-dropdowns';
import { useFieldOptions } from '@/lib/hooks';

type Props = {
  integration: string;
  field: SerializedConnectInput<SidebarInputType.DynamicEnum>;
  required: boolean;
  value: string;
  onChange: (value: string | null) => void;
};

export function DynamicEnumField(props: Props) {
  const [search, setSearch] = useState('');
  const { data: options } = useFieldOptions({
    integration: props.integration,
    sourceType: props.field.sourceType as string,
    search: search || undefined,
  });

  const selectedOption = useMemo(
    () => options.data.find((option) => option.value === props.value),
    [options.data, props.value],
  );

  const handleChange = (changes: {
    type: string;
    inputValue?: string;
    selectionValue?: string | string[] | null;
  }) => {
    // Handle input value changes (for search)
    if (changes.inputValue !== undefined) {
      setSearch(changes.inputValue);
    }

    // Handle selection changes
    if (changes.selectionValue !== undefined) {
      const newValue = Array.isArray(changes.selectionValue)
        ? changes.selectionValue[0]
        : changes.selectionValue;
      props.onChange(newValue);
    }
  };

  return (
    <Field>
      {props.field.title && (
        <Field.Label htmlFor={props.field.id}>
          {props.field.title}
          {props.required && ' *'}
        </Field.Label>
      )}
      <Combobox
        inputValue={search}
        selectionValue={props.value}
        onChange={handleChange}
        placeholder={selectedOption?.label || 'Select an option...'}
        isEditable
      >
        {options.data.map((option) => (
          <Option key={option.value} value={option.value} label={option.label}>
            {option.label}
          </Option>
        ))}
      </Combobox>
    </Field>
  );
}
