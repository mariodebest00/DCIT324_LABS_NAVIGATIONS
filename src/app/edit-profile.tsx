import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, TextInput, View, Button } from "react-native";
import { useProfile } from "@/context/ProfileContext";

export default function EditProfile() {
  const router = useRouter();
  const { profile, updateProfile } = useProfile();

  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [programme, setProgramme] = useState(profile.programme);

  const handleSave = () => {
    updateProfile({ name, bio, programme });
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text>Name</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text>Bio</Text>
      <TextInput style={styles.input} value={bio} onChangeText={setBio} />

      <Text>Programme</Text>
      <TextInput
        style={styles.input}
        value={programme}
        onChangeText={setProgramme}
      />

      <Button title="Save" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 8,
  },
});
