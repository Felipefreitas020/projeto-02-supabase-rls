import { View, Text, Button } from "react-native";

export default function AlunoScreen({ navigation }) {
  return (
    <View style={{ padding: 20 }}>
      <Text>Painel do Aluno</Text>

      <Text>Visualizar notas e avisos</Text>

      <Button
        title="Perfil"
        onPress={() => navigation.navigate("Perfil")}
      />
    </View>
  );
}