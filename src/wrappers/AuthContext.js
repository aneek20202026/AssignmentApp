import { createContext, useState, useEffect, useContext } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    // const API = "https://backendhub.co.in/e-commerce/"

    const [user, setUser] = useState(null);
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        checkAuth()
    }, []);

    const checkAuth = async () => {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
            const jsonStored = JSON.parse(storedUser);
            setUser(jsonStored);
        }
        const storeddata = await AsyncStorage.getItem("bookings");
        if (storeddata) {
            const jsonStored = JSON.parse(storeddata);
            setBookings(jsonStored);
        }
    };

    const login = async (data) => {
        setUser(data);
        await AsyncStorage.setItem("user", JSON.stringify(data));
    };

    const logout = async () => {
        setUser(null);
        setBookings([])
        await AsyncStorage.removeItem("user");
        await AsyncStorage.removeItem("bookings");
    };

    const addBooking=async (data)=>{
        const newBooking=[
            ...bookings,
            {
                ...data,
                completed:false
            }
        ]
        setBookings(newBooking)
        await AsyncStorage.setItem("bookings", JSON.stringify(newBooking));
    }

    return (
        <AuthContext.Provider value={{
            user, login, logout,  addBooking, bookings
        }}>
            {children}
        </AuthContext.Provider>
    );
};
