import { View, Text, TextInputProps, TextInput } from "react-native";
import React from "react";

interface ThemedTextInputProps extends TextInputProps{
    className?:string

}

const ThemedTextInput = ({className,...rest}:ThemedTextInputProps) => {
  return (
    <TextInput 
        className={`py-4 px-2 text-black dark:text-white ${className}`}
        placeholderTextColor={`grey`}
        {...rest}
    />
  );
};

export default ThemedTextInput;
