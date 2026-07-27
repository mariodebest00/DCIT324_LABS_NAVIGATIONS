import React from "react";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";
import { events } from "@/data/events";

export default function Feed() {
	const router = useRouter();

	return (
		<View style={styles.container}>
			<Text style={styles.heading}>Campus Feed</Text>
			<FlatList
				data={events}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<TouchableOpacity
						style={styles.item}
						onPress={() => router.push(`/(drawer)/(tabs)/home/${item.id}`)}
					>
						<Text style={styles.itemTitle}>{item.title}</Text>
						<Text>{item.date}</Text>
					</TouchableOpacity>
				)}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	heading: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
	item: { marginBottom: 16 },
	itemTitle: { fontWeight: "bold" },
});
