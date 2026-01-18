import { View, Text } from "react-native";
import React from "react";
import ThemedView from "@/presentation/shared/ThemedView";
import ThemedText from "@/presentation/shared/ThemedText";
import ThemedButton from "@/presentation/shared/ThemedButton";
import { router } from "expo-router";

const ModalWindow2 = () => {
  return (
    <ThemedView
      className=" justify-center items-center flex-1"
      bgColor="#A52182"
    >
      <ThemedText>Hola soy un modal 2!!!</ThemedText>
      <ThemedButton
            onPress={() => router.dismiss()}
        >cerrar modal</ThemedButton>
    </ThemedView>
  );
};

export default ModalWindow2;
