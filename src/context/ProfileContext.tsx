import React, { createContext, useContext, useState } from "react";

export type Profile = {
	name: string;
	bio: string;
	programme: string;
	indexNumber: string;
	level: string;
};

const defaultProfile: Profile = {
	name: "MarioDeBest",
	bio: "Creator of Mario connect.",
	programme: "BSc. Computer Science",
	indexNumber: "MarioDeBest",
	level: "300",
};

type ProfileContextType = {
	profile: Profile;
	updateProfile: (updates: Partial<Profile>) => void;
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
	const [profile, setProfile] = useState<Profile>(defaultProfile);

	const updateProfile = (updates: Partial<Profile>) => {
		setProfile((prev) => ({ ...prev, ...updates }));
	};

	return (
		<ProfileContext.Provider value={{ profile, updateProfile }}>
			{children}
		</ProfileContext.Provider>
	);
}

export function useProfile() {
	const context = useContext(ProfileContext);
	if (!context) {
		throw new Error("useProfile must be used within a ProfileProvider");
	}
	return context;
}
