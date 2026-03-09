import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

function tratarErroFirebase(errorCode?: string) {
  switch (errorCode) {
    case "auth/network-request-failed":
      return "Não foi possível concluir o cadastro por falta de conexão. Confira sua internet.";

    case "auth/weak-password":
      return "A senha informada não atende ao mínimo de segurança. Use 6 caracteres ou mais.";

    case "auth/email-already-in-use":
      return "Já existe uma conta vinculada a esse e-mail. Entre na conta ou escolha outro endereço.";

    case "auth/too-many-requests":
      return "Houve muitas tentativas em sequência. Espere um pouco antes de tentar outra vez.";

    case "auth/invalid-email":
      return "O endereço de e-mail informado não é válido. Verifique o preenchimento.";

    default:
      return "Não foi possível concluir o cadastro.";
  }
}

export default function CadastroFalha() {
  const { msgErro, msgErroFirebase } = useLocalSearchParams<{
    msgErro?: string;
    msgErroFirebase?: string;
  }>();

  const mensagemFirebase = tratarErroFirebase(msgErroFirebase);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
      <Text>Cadastro Falhou</Text>

      <Text>
        {msgErro ?? "Ocorreu um erro inesperado no seu cadastro. Tente novamente."}
      </Text>

      <Text>{mensagemFirebase}</Text>
      
      <Text>{"Firebase: " + msgErroFirebase}</Text>
    </View>
  );
}