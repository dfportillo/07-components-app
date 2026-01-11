import { View, Pressable, Platform } from "react-native";
import React from "react";
import { Switch } from "react-native-gesture-handler";
import ThemedText from "./ThemedText";
import { useThemeColor } from "@/hooks/use-theme-color";

interface ThemdSwitchProps {
  text?: string;
  value: boolean;
  className?: string;
  onValueChange: (value: boolean) => void;
}

const isAndroid = Platform.OS ==='android' // rev de sistema operativo

const ThemdSwitch = ({
  text,
  value,
  className,
  onValueChange,
}: ThemdSwitchProps) => {


    const swtichActiveColor = useThemeColor({},'primary')
    const trackColorTrue = useThemeColor({},'secondary')

  return (
    <Pressable 
        className={`flex flex-row items-center justify-between ${className}`}
        onPress={() => onValueChange(!value)}
        >
        {text ? <ThemedText type="h2">{text}</ThemedText>:<View />}
      <Switch 
        value={value} 
        onValueChange={onValueChange} 
        thumbColor={isAndroid?swtichActiveColor:''}
        trackColor={{
            false:'grey',
            true:trackColorTrue
        }}
        />
    </Pressable>
  );
};

export default ThemdSwitch;
