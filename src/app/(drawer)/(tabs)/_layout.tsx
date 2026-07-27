import { Tabs } from "expo-router";
import {HomeIcon as HomeIconSolid} from "react-native-heroicons/solid"
import {HomeIcon as HomeIconOutline} from "react-native-heroicons/outline"

export default function TabsLayout() {
	return (
		<Tabs>
      <Tabs.Screen name="home" options={{
        title: "Home", tabBarIcon: ({ size, color, focused }) => {
          focused ?
        <HomeIconSolid size={size} color={color}/> : <HomeIconOutline size={size} color={color}/>
      }}} />
			<Tabs.Screen name="courses" options={{ title: "Courses" }} />
			<Tabs.Screen name="timetable" options={{ title: "Timetable" }} />
			<Tabs.Screen name="profile" options={{ title: "Profile" }} />
		</Tabs>
	);
}
