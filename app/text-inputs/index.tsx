import { ThemedCard } from "@/presentation/shared/ThemedCard";
import ThemedText from "@/presentation/shared/ThemedText";
import ThemedTextInput from "@/presentation/shared/ThemedTextInput";
import ThemedView from "@/presentation/shared/ThemedView";
import { useState } from "react";
import { View, Text, TextInput, ScrollView, KeyboardAvoidingView } from "react-native";

const TextInputsScreen = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  return (
    <KeyboardAvoidingView>
      <ScrollView>
      <ThemedView margin>
        <ThemedCard className=" mb-5">
          <ThemedTextInput
            placeholder="Nombre"
            autoCapitalize={"words"}
            autoCorrect={false}
            onChangeText={(text) => setForm({ ...form, name: text })}
          />
          <ThemedTextInput
            placeholder="Email"
            autoCorrect={false}
            keyboardType="email-address"
            onChangeText={(text) => setForm({ ...form, email: text })}
          />
          <ThemedTextInput
            placeholder="Telefono"
            autoCorrect={false}
            keyboardType="phone-pad"
            onChangeText={(text) => setForm({ ...form, phone: text })}
          />
        </ThemedCard>

        <ThemedCard>
          <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
        </ThemedCard>
        <ThemedCard>
          <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
        </ThemedCard>
        <ThemedCard>
          <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
        </ThemedCard>
        <ThemedCard>
          <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
        </ThemedCard>
        <ThemedCard>
          <ThemedText>{JSON.stringify(form, null, 2)}</ThemedText>
        </ThemedCard>

        <ThemedCard
          style={{
            marginTop:30,
            marginBottom:50
          }}
        >
          <ThemedTextInput
            placeholder="Telefono"
            autoCorrect={false}
            keyboardType="phone-pad"
            onChangeText={(text) => setForm({ ...form, phone: text })}
          />
        </ThemedCard>
      </ThemedView>
    </ScrollView>
    </KeyboardAvoidingView>
    
  );
};
export default TextInputsScreen;
