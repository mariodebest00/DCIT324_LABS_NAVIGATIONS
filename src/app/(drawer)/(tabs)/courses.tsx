import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const courses = [
	{ id: "1", code: "DCIT 324", title: "Mobile Computing", credits: 3 },
	{ id: "2", code: "DCIT 318", title: "Software Engineering", credits: 3 },
	{ id: "3", code: "DCIT 306", title: "Distributed Computing", credits: 3 },
	{ id: "4", code: "DCIT 311", title: "Human-Computer Interaction", credits: 2 },
	{ id: "5", code: "DCIT 313", title: "Computer Networks", credits: 3 },
];

export default function Courses() {
	return (
		<View style={styles.container}>
			<Text style={styles.heading}>Enrolled Courses</Text>
			<FlatList
				data={courses}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<View style={styles.item}>
						<Text style={styles.itemTitle}>
							{item.code} — {item.title}
						</Text>
						<Text>{item.credits} credit hours</Text>
					</View>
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
