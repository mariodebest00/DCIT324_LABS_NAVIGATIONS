import React from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const announcements = [
	{
		id: "1",
		title: "Mid-Semester Exams Timetable Released",
		date: "2026-07-20",
		text: "Check the SRC portal for your exam schedule.",
	},
	{
		id: "2",
		title: "Library Extended Hours",
		date: "2026-07-18",
		text: "The Balme Library will now be open until midnight during exams.",
	},
	{
		id: "3",
		title: "SRC General Meeting",
		date: "2026-07-15",
		text: "All students are invited to the Great Hall at 5pm.",
	},
	{
		id: "4",
		title: "Wi-Fi Maintenance Notice",
		date: "2026-07-10",
		text: "Campus Wi-Fi will be down for maintenance this weekend.",
	},
	{
		id: "5",
		title: "Career Fair 2026",
		date: "2026-07-05",
		text: "Top companies will be recruiting on campus next month.",
	},
];

export default function Announcements() {
	return (
		<View style={styles.container}>
			<Text style={styles.heading}>Announcements</Text>
			<FlatList
				data={announcements}
				keyExtractor={(item) => item.id}
				renderItem={({ item }) => (
					<View style={styles.item}>
						<Text style={styles.itemTitle}>{item.title}</Text>
						<Text>{item.date}</Text>
						<Text>{item.text}</Text>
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
