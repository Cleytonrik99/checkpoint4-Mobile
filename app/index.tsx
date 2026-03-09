import { Text, View } from "react-native";
import Input from "./components/input/input";
import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword} from "firebase/auth";
import { auth } from "../services/firebase";
import { useRouter } from "expo-router";
import Button from "./components/button/button";
import { FirebaseError } from "firebase/app";

export default function App() {
  const route = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function validarCampos() {
    if (!email || !senha) {
      alert("Preencha todos os campos.");
      return false;
    }
    return true;
  }

  function erroFirebase(error: unknown) {
    if (!(error instanceof FirebaseError)) {
      return "Ocorreu um erro inesperado na tentativa de login. Por favor, tente novamente.";
    }
  }

    async function logar() {
    if (!validarCampos()) return;

    try {
      const credential = await signInWithEmailAndPassword( auth, email, senha);
      const token = await credential.user.getIdToken();

      route.push({ pathname: "/loginsucesso", params: { email },});
    }

    catch (error) {
      const mensgErro = erroFirebase(error);
      const msgErFirebase = error instanceof FirebaseError ? error.code : String(error);

      route.push({ pathname: "/loginfalha", params: { msgErro: mensgErro, msgErroFirebase: msgErFirebase, },
      });
      
    }
}

    async function cadastro() {
    if (!validarCampos()) return;

    try {
      const credential = await createUserWithEmailAndPassword( auth, email, senha );
      const token = await credential.user.getIdToken();

      route.push({ pathname: "/cadastrosucesso", params: { email },});
    }

    catch (error) {
      const mensgErro = erroFirebase(error);
      const msgErFirebase = error instanceof FirebaseError ? error.code : String(error);

      route.push({ pathname: "/cadastrofalha", params: { msgErro: mensgErro, msgErroFirebase: msgErFirebase, },
      });
    }
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}> 

        <Input placeholder="Email" value={email} onChangeText={setEmail} />
        <Input placeholder="Senha" value={senha} onChangeText={setSenha} secureTextEntry />

        <Button title="Logar" onPress={logar} />
        <Button title="Cadastrar" onPress={cadastro} />

    </View>
  );
}