import { Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function cadastrosucesso() {
  const { email } = useLocalSearchParams();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Cadastro Realizado com Sucesso</Text>
      <Text> {email} </Text>
    </View>
  );
}