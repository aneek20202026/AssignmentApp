import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Bookings from '../screens/doctor/Bookings'

const Stack = createNativeStackNavigator();
export default function Doctor() {
    return (
        <Stack.Navigator initialRouteName="DefaultDashboard">
            <Stack.Screen name="DefaultDashboard" component={Bookings} options={{ headerShown: false }}/>
            
        </Stack.Navigator>
    );
}