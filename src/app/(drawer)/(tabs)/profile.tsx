import React from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { useRouter } from "expo-router";
import { useProfile } from "@/context/ProfileContext";

export default function Profile() {
	const router = useRouter();
	const { profile } = useProfile();

	return (
		<View style={styles.container}>
			<Text style={styles.heading}>Profile</Text>
			<Text>Name: {profile.name}</Text>
			<Text>Index Number: {profile.indexNumber}</Text>
			<Text>Programme: {profile.programme}</Text>
			<Text>Level: {profile.level}</Text>
			<Text>Bio: {profile.bio}</Text>
			<Button title="Edit Profile" onPress={() => router.push("/edit-profile")} />
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16, gap: 8 },
	heading: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
});
