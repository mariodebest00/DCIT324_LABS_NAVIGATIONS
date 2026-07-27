import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function About() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Mario connect</Text>
			<Text>A simple student navigation app.</Text>
			<Text style={styles.author}>Created by MarioDeBest</Text>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16, gap: 8 },
	title: { fontSize: 22, fontWeight: "bold" },
	author: { marginTop: 16 },
});
