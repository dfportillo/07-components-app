import React, { useRef } from "react";
import { Animated, Easing } from "react-native";

export const useAnimation = () => {
  const animatedOpacity = useRef(new Animated.Value(0)).current;
  const animatedTop = useRef(new Animated.Value(0)).current;

  const fadeIn = ({
    duration = 300,
    toValue = 1,
    useNativeDriver = true,
    easing = Easing.linear,
    callBack = () => {},
  }) => {
    Animated.timing(animatedOpacity, {
      toValue: toValue,
      duration: duration,
      useNativeDriver: useNativeDriver,
      easing: easing,
    }).start(callBack);
  };

  const fadeOut = ({
    duration = 300,
    toValue = 0,
    useNativeDriver = true,
    easing = Easing.ease,
    callBack = () => {},
  }) => {
    Animated.timing(animatedOpacity, {
      toValue: toValue,
      duration: duration,
      useNativeDriver: useNativeDriver,
      easing: easing,
    }).start(callBack);
  };

  const startMovingTop = ({
    initialPosition = -100,
    duration = 300,
    toValue = 1,
    useNativeDriver = true,
    easing = Easing.ease,
    callBack = () => {},
  }) => {

    animatedTop.setValue(initialPosition)

    Animated.timing(animatedTop, {
      toValue: toValue,
      duration: duration,
      easing: easing,
      useNativeDriver: useNativeDriver,
    }).start(callBack);
  };

  return {
    // values
    animatedOpacity,
    animatedTop,
    // methods
    fadeIn,
    fadeOut,
    startMovingTop,
  };
};
