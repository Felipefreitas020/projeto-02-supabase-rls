import { View, Text, Button } from "react-native";
import { supabase } from "../services/supabase";

export default function ProfileScreen({ navigation }) {
  async function logout() {
    await supabase.auth.signOut();
    navigation.replace("Login");
  }

  return (
    <View style={{ padding: 20 }}>
      <Text>Perfil</Text>

      <Button
        title="Sair"
        onPress={logout}
      />
    </View>
  );
}