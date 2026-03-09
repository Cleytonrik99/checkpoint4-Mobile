import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

function tratarErroFirebase(errorCode?: string) {
  switch (errorCode) {
    case "auth/network-request-failed":
      return "Não foi possível realizar o login por falta de conexão. Verifique sua internet.";

    case "auth/user-not-found":
      return "Não encontramos nenhuma conta com esse e-mail. Confira os dados informados.";

    case "auth/invalid-credential":
      return "Os dados informados não são válidos. Verifique o e-mail e a senha.";

    case "auth/wrong-password":
      return "A senha digitada está incorreta. Tente novamente.";

    case "auth/too-many-requests":
      return "Muitas tentativas de login foram feitas. Aguarde um momento e tente de novo.";

    case "auth/invalid-email":
      return "O e-mail informado não está em um formato válido.";

    default:
      return "Não foi possível concluir o login.";
  }
}

export default function LoginFalha() {
  const { msgErro, msgErroFirebase } = useLocalSearchParams<{
    msgErro?: string;
    msgErroFirebase?: string;
  }>();

  const mensagemFirebase = tratarErroFirebase(msgErroFirebase);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }}>
      <Text>Login Falhou</Text>
      
      <Text>
        {msgErro ?? "Ocorreu um erro inesperado no seu login. Tente novamente."}
      </Text>

      <Text>{mensagemFirebase}</Text>

      <Text>{"Firebase: " + msgErroFirebase}</Text>
    </View>
  );
}