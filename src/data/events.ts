export type CampusEvent = {
	id: string;
	title: string;
	date: string;
	description: string;
};

export const events: CampusEvent[] = [
	{
		id: "1",
		title: "Freshers' Night",
		date: "2026-08-01",
		description: "Welcome party for new students at the Night Market.",
	},
	{
		id: "2",
		title: "Inter-Hall Football Finals",
		date: "2026-07-30",
		description: "Legon Hall vs Commonwealth Hall at the Sports Stadium.",
	},
	{
		id: "3",
		title: "Tech Talk: AI on Campus",
		date: "2026-07-28",
		description: "A panel discussion on AI tools for students, Great Hall.",
	},
	{
		id: "4",
		title: "Blood Donation Drive",
		date: "2026-07-25",
		description: "Organized by the Red Cross Society at the Health Centre.",
	},
	{
		id: "5",
		title: "Career Fair 2026",
		date: "2026-07-22",
		description: "Meet recruiters from top companies at the Night Market.",
	},
];
