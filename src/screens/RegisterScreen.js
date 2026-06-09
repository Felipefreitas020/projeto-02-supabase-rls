import { View, Text, TextInput, Button } from "react-native";
import { useState } from "react";
import { supabase } from "../services/supabase";

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [role, setRole] = useState("aluno");

  async function cadastrar() {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: senha,
    });

    if (error) {
      alert(error.message);
      return;
    }

    await supabase.from("profiles").insert([
      {
        id: data.user.id,
        nome,
        role,
      },
    ]);

    alert("Cadastro realizado!");
    navigation.navigate("Login");
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Cadastro</Text>

      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TextInput
        placeholder="professor ou aluno"
        value={role}
        onChangeText={setRole}
      />

      <Button
        title="Cadastrar"
        onPress={cadastrar}
      />
    </View>
  );
}