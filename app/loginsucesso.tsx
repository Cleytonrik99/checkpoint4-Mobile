import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function loginsucesso() {
  const { email } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Login Realizado com Sucesso</Text>
      <Text> {email} </Text>
    </View>
  );
}