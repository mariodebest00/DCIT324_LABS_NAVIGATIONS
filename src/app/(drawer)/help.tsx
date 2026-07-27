import React from "react";
import { StyleSheet, Text, View } from "react-native";

const faqs = [
	{
		question: "How do I reset my student portal password?",
		answer: "Visit the IT helpdesk page and click 'Forgot Password'.",
	},
	{
		question: "Where can I find my exam timetable?",
		answer: "Check the Timetable tab on your Dashboard.",
	},
	{
		question: "How do I contact my academic advisor?",
		answer: "Email is available on your department's website.",
	},
];

export default function Help() {
	return (
		<View style={styles.container}>
			<Text style={styles.heading}>Help & Support</Text>
			{faqs.map((faq, index) => (
				<View key={index} style={styles.item}>
					<Text style={styles.question}>{faq.question}</Text>
					<Text>{faq.answer}</Text>
				</View>
			))}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, padding: 16 },
	heading: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
	item: { marginBottom: 16 },
	question: { fontWeight: "bold" },
});
