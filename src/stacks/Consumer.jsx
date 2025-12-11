import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from '../screens/consumer/Home'
import Doctors from '../screens/consumer/Doctors'
import Schedule from '../screens/consumer/Schedule'
import DatePage from '../screens/consumer/DatePage'
import Summary from '../screens/consumer/Summary'
import BasicInfo from '../screens/consumer/BasicInfo'
import Confirmation from '../screens/consumer/Confirmation'
import Bookings from '../screens/consumer/Bookings'
import AppointmentDetails from '../screens/consumer/AppointmentDetails'
import CallScreen from '../screens/consumer/CallScreen'

const Stack = createNativeStackNavigator();
export default function Consumer() {
    return (
        <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home"
                component={Home} options={{ headerShown: false }}
            />
            <Stack.Screen name="Doctors"
                component={Doctors}
                options={({ route }) => ({
                    headerShown:false
                })}
            />
            <Stack.Screen name="Schedule" component={Schedule} options={{ headerShown: false }}/>
            <Stack.Screen name="DatePage" component={DatePage} options={{ headerShown: false }}/>
            <Stack.Screen name="Summary" component={Summary} options={{ headerShown: false }}/>
            <Stack.Screen name="BasicInfo" component={BasicInfo} options={{ headerShown: false }}/>
            <Stack.Screen name="Confirmation" component={Confirmation} options={{ headerShown: false }}/>
            <Stack.Screen name="Bookings" component={Bookings} options={{ headerShown: false }}/>
            <Stack.Screen name="AppointmentDetails" component={AppointmentDetails} options={{ headerShown: false }}/>
            <Stack.Screen name="CallScreen" component={CallScreen} options={{ headerShown: false }}/>
        </Stack.Navigator>
    );
}