import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    StyleSheet,
    Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BackArrow = () => (
    <View style={styles.arrowContainer}>
        <View style={styles.arrowLine} />
        <View style={styles.arrowHead} />
    </View>
);

const CalendarIcon = () => (
    <View style={styles.calendarIconContainer}>
        <View style={styles.calendarTop} />
        <View style={styles.calendarBody}>
            <View style={styles.calendarDot} />
        </View>
    </View>
);

export default function DatePage() {
    const [selectedDate, setSelectedDate] = useState('05 Feb');
    const [selectedTime, setSelectedTime] = useState(null);

    const navigation=useNavigation()
    const route=useRoute()

    const doctor = {
        name: 'Dr. Premi',
        specialty: 'Male, Female Infertility',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
    };

    const dates = [
        { id: 1, date: '04 Feb', day: 'Wednesday', available: true },
        { id: 2, date: '05 Feb', day: 'Thursday', available: true },
        { id: 3, date: '06 Dec', day: 'Friday', available: true },
        { id: 4, date: '09 Feb', day: 'Monday', available: true },
        { id: 5, date: '10 Feb', day: 'Tuesday', available: true },
        { id: 6, date: '11 Feb', day: 'Wednesday', available: true },
        { id: 7, date: '12 Feb', day: 'Thursday', available: true },
        { id: 8, date: '13 Feb', day: 'Friday', available: true },
        { id: 9, date: '14 Feb', day: 'Saturday', available: true },
        { id: 10, date: '15 Feb', day: 'Sunday', available: true },
        { id: 11, date: '16 Feb', day: 'Monday', available: true },
        { id: 12, date: '17 Feb', day: 'Tuesday', available: true },
    ];

    const timeSlots = [
        '10:15 AM',
        '11:00 AM',
        '01:45 PM',
        '03:30 PM',
    ];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#E8EDE8" />

            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton}onPress={()=>navigation.goBack()}>
                    <BackArrow />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <Text style={styles.title}>Choose Date</Text>

                <View style={styles.monthSelector}>
                    <View style={styles.monthLine} />
                    <View style={styles.monthLine} />
                    <View style={styles.monthLine} />
                </View>

                <View style={styles.doctorCard}>
                    <Image
                        source={{ uri: doctor.image }}
                        style={styles.doctorImage}
                    />
                    <View style={styles.doctorInfo}>
                        <Text style={styles.doctorName}>{doctor.name}</Text>
                        <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
                    </View>
                </View>

                <View style={styles.labelContainer}>
                    <Text style={styles.labelText}>Pick Appointment Date</Text>
                </View>

                <View style={styles.dateGrid}>
                    {dates.map((dateItem) => (
                        <TouchableOpacity
                            key={dateItem.id}
                            onPress={() => setSelectedDate(dateItem.date)}
                            style={[
                                styles.dateCard,
                                selectedDate === dateItem.date && styles.selectedDateCard,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.dateText,
                                    selectedDate === dateItem.date && styles.selectedDateText,
                                ]}
                            >
                                {dateItem.date}
                            </Text>
                            <Text
                                style={[
                                    styles.dayText,
                                    selectedDate === dateItem.date && styles.selectedDayText,
                                ]}
                            >
                                {dateItem.day}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.timeSlotsContainer}>
                    {timeSlots.map((time, index) => (
                        <TouchableOpacity
                            key={index}
                            onPress={() => setSelectedTime(time)}
                            style={[
                                styles.timeSlot,
                                selectedTime === time && styles.selectedTimeSlot,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.timeText,
                                    selectedTime === time && styles.selectedTimeText,
                                ]}
                            >
                                {time}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.confirmButton} onPress={()=>{
                    navigation.navigate("Summary",{
                        ...route.params,
                        date:selectedDate,
                        time: selectedTime
                    })
                }}>
                    <CalendarIcon />
                    <Text style={styles.confirmButtonText}>Confirm Date & Time</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E8EDE8',
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
        backgroundColor: '#E8EDE8',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 32,
    },

    // Title
    title: {
        fontSize: 26,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 16,
        marginTop: 8,
    },

    monthSelector: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginBottom: 20,
    },
    monthLine: {
        width: 80,
        height: 3,
        backgroundColor: '#D1D5DB',
        borderRadius: 2,
    },

    doctorCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 12,
        borderRadius: 12,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
    },
    doctorImage: {
        width: 50,
        height: 50,
        borderRadius: 10,
        backgroundColor: '#E5E5E5',
    },
    doctorInfo: {
        marginLeft: 12,
        flex: 1,
    },
    doctorName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 2,
    },
    doctorSpecialty: {
        fontSize: 12,
        color: '#6B7280',
        lineHeight: 16,
    },

    labelContainer: {
        marginBottom: 12,
    },
    labelText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#4B5563',
    },

    dateGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    dateCard: {
        width: '30%',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    selectedDateCard: {
        backgroundColor: '#2F5233',
        borderColor: '#2F5233',
    },
    dateText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 4,
    },
    selectedDateText: {
        color: '#FFFFFF',
    },
    dayText: {
        fontSize: 11,
        color: '#6B7280',
    },
    selectedDayText: {
        color: '#FFFFFF',
    },

    timeSlotsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    timeSlot: {
        width: '48%',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    selectedTimeSlot: {
        backgroundColor: '#E8F5E9',
        borderColor: '#2F5233',
    },
    timeText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1F2937',
    },
    selectedTimeText: {
        color: '#2F5233',
    },

    confirmButton: {
        backgroundColor: '#2F5233',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 4,
    },
    confirmButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 8,
    },

    arrowContainer: {
        width: 24,
        height: 24,
        position: 'relative',
    },
    arrowLine: {
        position: 'absolute',
        left: 8,
        top: 11,
        width: 16,
        height: 2,
        backgroundColor: '#000',
    },
    arrowHead: {
        position: 'absolute',
        left: 6,
        top: 7,
        width: 10,
        height: 10,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#000',
        transform: [{ rotate: '45deg' }],
    },
    calendarIconContainer: {
        width: 20,
        height: 20,
    },
    calendarTop: {
        width: 18,
        height: 4,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 2,
        borderTopRightRadius: 2,
    },
    calendarBody: {
        width: 18,
        height: 14,
        borderWidth: 2,
        borderColor: '#FFFFFF',
        borderTopWidth: 0,
        borderBottomLeftRadius: 2,
        borderBottomRightRadius: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    calendarDot: {
        width: 3,
        height: 3,
        backgroundColor: '#FFFFFF',
        borderRadius: 2,
    },
});