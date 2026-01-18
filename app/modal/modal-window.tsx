import React from "react";
import ThemedView from "@/presentation/shared/ThemedView";
import ThemedText from "@/presentation/shared/ThemedText";
import { StatusBar } from "expo-status-bar";
import { Platform } from "react-native";
import ThemedButton from "@/presentation/shared/ThemedButton";
import { router } from "expo-router";

const ModalWindow = () => {
  return (
    <ThemedView
      className=" justify-center items-center flex-1"
      bgColor="#A52182"
    >
      <ThemedText>Hola soy un modal!!!</ThemedText>

        <ThemedButton 
            className=" my-2"
            onPress={() => router.push('/modal/modal-widow-2')}
            >modal 2</ThemedButton>
        <ThemedButton
            onPress={() => router.dismiss()}
        >cerrar modal</ThemedButton>

      <StatusBar style={Platform.OS === "ios" ? "light" : "dark"} />
    </ThemedView>
  );
};

export default ModalWindow;
