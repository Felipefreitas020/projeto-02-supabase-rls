import { View, Text, Button } from "react-native";

export default function ProfessorScreen({ navigation }) {
  return (
    <View style={{ padding: 20 }}>
      <Text>Painel do Professor</Text>

      <Button
        title="Perfil"
        onPress={() => navigation.navigate("Perfil", { role: "Professor" })}
      />
    </View>
  );
}