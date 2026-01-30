import React, { useEffect, useState } from "react";
import Select from "react-select";

export type Option = {
  value: string | number;
  label: string;
};

export interface SelectProps {
  options: Option[];
  defaultValue?: Option | any;
  className?: string;
  styles?: any;
  value?: Option | null | any;
  onChange?: (option: any) => void;
  isLoading?: boolean;
  isDisabled?: boolean;
  placeholder?: string;
  isMulti?: boolean;
}

const CommonSelect: React.FC<SelectProps> = ({
  options,
  defaultValue,
  className,
  value,
  onChange,
  isLoading,
  isDisabled,
  placeholder,
  isMulti,
}) => {
  const [selectedOption, setSelectedOption] = useState<Option | any>(
    value ?? defaultValue
  );

  const customStyles = {
    option: (base: any, state: any) => ({
      ...base,
      color: "#8C8E8F",
      backgroundColor: state.isSelected ? "#ddd" : "white",
      cursor: "pointer",
      "&:hover": {
        backgroundColor: state.isFocused ? "#3E007C" : "white",
        color: state.isFocused ? "#fff" : "#3E007C",
      },
    }),
  };

  const handleChange = (option: any) => {
    setSelectedOption(option);
    onChange?.(option);
  };
  /* eslint-disable react-hooks/exhaustive-deps */
  useEffect(() => {
    if (value !== undefined) {
      setSelectedOption(value);
      return;
    }
    setSelectedOption(defaultValue);
  }, [value, defaultValue]);

  return (
    <Select
      isMulti={isMulti}
      classNamePrefix="react-select"
      className={className}
      styles={customStyles}
      isLoading={isLoading}
      isDisabled={isDisabled}
      options={options}
      value={selectedOption}
      onChange={handleChange}
      placeholder={placeholder ?? "Select"}
    />
  );
};

export default CommonSelect;
