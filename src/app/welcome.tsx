import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Welcome() {
	const router = useRouter();

	return (
		<View style={styles.container}>
			<Text style={styles.title}>Mario connect</Text>
			<Text>Your student companion app</Text>
			<Button
				title="Get Started"
				onPress={() => router.replace("/(drawer)/(tabs)/home")}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		gap: 12,
	},
	title: {
		fontSize: 28,
		fontWeight: "bold",
	},
});
