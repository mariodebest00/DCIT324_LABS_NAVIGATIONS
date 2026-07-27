import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const classes = [
	{ id: "1", day: "Monday", time: "8:00 - 10:00", course: "DCIT 324", venue: "JQB 12" },
	{ id: "2", day: "Monday", time: "10:00 - 12:00", course: "DCIT 318", venue: "Boyeley Hall" },
	{ id: "3", day: "Tuesday", time: "9:00 - 11:00", course: "DCIT 306", venue: "JQB 9" },
	{ id: "4", day: "Wednesday", time: "13:00 - 15:00", course: "DCIT 311", venue: "JQB 3" },
	{ id: "5", day: "Thursday", time: "8:00 - 10:00", course: "DCIT 313", venue: "N7" },
];

export default function Timetable() {
	return (
		<View style={styles.container}>
			<Text style={styles.heading}>Timetable</Text>
			<FlatList
				data={classes}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<View style={styles.item}>
						<Text style={styles.itemTitle}>
							{item.day} · {item.time}
						</Text>
						<Text>
							{item.course} — {item.venue}
						</Text>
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
