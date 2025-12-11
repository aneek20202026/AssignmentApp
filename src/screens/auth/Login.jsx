import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../wrappers/AuthContext";

export default function Login({ navigation }) {
    const { login } = useAuth()
    return (
        <SafeAreaView style={styles.container}>

            <View style={styles.header}>
                <Text style={styles.headerText}>Select Role</Text>
            </View>

            <View style={styles.centerContainer}>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => login({user_type:"consumer"})}
                >
                    <Text style={styles.buttonText}>Consumer</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.doctorButton]}
                    onPress={() => login({user_type:"doctor"})}
                >
                    <Text style={styles.buttonText}>Doctor</Text>
                </TouchableOpacity>

            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F8F3",
    },

    header: {
        marginTop: 30,
        paddingHorizontal: 24,
    },

    headerText: {
        fontSize: 26,
        fontWeight: "600",
        color: "#2C3A2F",
    },

    centerContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    button: {
        width: 250,
        paddingVertical: 18,
        borderRadius: 28,
        backgroundColor: "#DDE8D2",
        alignItems: "center",
        justifyContent: "center",
        marginVertical: 12,
        elevation: 2,
    },

    doctorButton: {
        backgroundColor: "#C8DCC0",
    },

    buttonText: {
        fontSize: 20,
        color: "#2C3A2F",
        fontWeight: "500",
    },
});
