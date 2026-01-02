import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// ===== SCREENS =====
import Login from "../screens/Login";
import Home from "../screens/Home";
import Gallery from "../screens/Gallery.js";

import PatientReports from "../screens/PatientReports";
import Appointment from "../screens/Appointment";
import MyAppointment from "../screens/MyAppointment.js";
import News from "../screens/News";

import Medicine from "../screens/Medicine";
import Contact from "../screens/Contact";
import Doctors from "../screens/Doctors";
import Notifications from "../screens/Notifications.js";
import Profile from "../screens/Profile.js";


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>

        {/* Auth */}
        <Stack.Screen name="Login" component={Login} />

        {/* Home */}
        <Stack.Screen name="Home" component={Home} />

        {/* Other Pages */}
        <Stack.Screen name="PatientReports" component={PatientReports} />
        <Stack.Screen name="Appointment" component={Appointment} />
        <Stack.Screen name="MyAppointment" component={MyAppointment} />
        <Stack.Screen name="News" component={News} />
        <Stack.Screen name="Gallery" component={Gallery} />
        
        <Stack.Screen name="Medicine" component={Medicine} />
        <Stack.Screen name="Contact" component={Contact} />
        <Stack.Screen name="Doctors" component={Doctors} />
        <Stack.Screen name="Notifications" component={Notifications} />
        <Stack.Screen name="Profile" component={Profile} />
        

      </Stack.Navigator>
    </NavigationContainer>
  );
}
