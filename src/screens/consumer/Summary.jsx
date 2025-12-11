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
    TextInput,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const BackArrow = () => (
    <View style={styles.arrowContainer}>
        <View style={styles.arrowLine} />
        <View style={styles.arrowHead} />
    </View>
);

export default function Summary() {
    const navigation=useNavigation()
    const route=useRoute()
    
    const [concernText, setConcernText] = useState(route.params.concern);
    const [severity, setSeverity] = useState('Moderate');
    const [duration, setDuration] = useState('28');
    const [timeUnit, setTimeUnit] = useState('Days');


    const doctor = {
        name: 'Dr. Premi',
        specialty: 'Gynecology • 2 others',
        type: 'Instant Call • 9-10min',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
    };

    const severityLevels = ['Mild', 'Moderate', 'Severe'];
    const timeUnits = ['Days', 'Weeks', 'Months', 'Year'];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={()=>navigation.goBack()}>
                    <BackArrow />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <Text style={styles.title}>Your Concern</Text>

                <View style={styles.doctorCard}>
                    <Image
                        source={{ uri: doctor.image }}
                        style={styles.doctorImage}
                    />
                    <View style={styles.doctorInfo}>
                        <Text style={styles.doctorName}>{doctor.name}</Text>
                        <Text style={styles.doctorSpecialty}>{doctor.specialty}</Text>
                        <Text style={styles.doctorType}>{doctor.type}</Text>
                    </View>
                </View>

                <View style={styles.inputSection}>
                    <Text style={styles.label}>Write down your concern</Text>
                    <TextInput
                        style={styles.input}
                        value={concernText}
                        onChangeText={setConcernText}
                        placeholder="Enter your concern"
                        placeholderTextColor="#9CA3AF"
                        disabled
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>Select severity of your concern</Text>

                    <View style={styles.sliderContainer}>
                        <View style={styles.sliderTrack}>
                            <View
                                style={[
                                    styles.sliderFill,
                                    { width: severity === 'Mild' ? '16.67%' : severity === 'Moderate' ? '50%' : '83.33%' }
                                ]}
                            />
                            <View
                                style={[
                                    styles.sliderThumb,
                                    {
                                        left: severity === 'Mild' ? '16.67%' : severity === 'Moderate' ? '50%' : '83.33%',
                                    }
                                ]}
                            />
                        </View>
                    </View>

                    <View style={styles.severityLabels}>
                        {severityLevels.map((level) => (
                            <TouchableOpacity
                                key={level}
                                onPress={() => setSeverity(level)}
                                style={styles.severityLabelContainer}
                            >
                                <Text
                                    style={[
                                        styles.severityLabel,
                                        severity === level && styles.activeSeverityLabel,
                                    ]}
                                >
                                    {level}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>How long have you been facing?</Text>

                    <TextInput
                        style={styles.durationInput}
                        value={duration}
                        onChangeText={setDuration}
                        keyboardType="numeric"
                        placeholder="0"
                        placeholderTextColor="#9CA3AF"
                    />

                    <View style={styles.radioContainer}>
                        {timeUnits.map((unit) => (
                            <TouchableOpacity
                                key={unit}
                                onPress={() => setTimeUnit(unit)}
                                style={styles.radioOption}
                            >
                                <View style={styles.radioCircle}>
                                    {timeUnit === unit && <View style={styles.radioSelected} />}
                                </View>
                                <Text style={styles.radioLabel}>{unit}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <TouchableOpacity style={styles.proceedButton} onPress={()=>navigation.navigate("BasicInfo",{
                    ...route.params,
                    summary:{
                        concernText, severity, duration, timeUnit
                    }
                })}>
                    <Text style={styles.proceedButtonText}>Proceed</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 8,
        backgroundColor: '#F5F5F5',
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
        marginBottom: 20,
        marginTop: 8,
    },

    // Doctor Card
    doctorCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 12,
        borderRadius: 12,
        marginBottom: 24,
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
        marginBottom: 3,
    },
    doctorSpecialty: {
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 2,
    },
    doctorType: {
        fontSize: 12,
        color: '#6B7280',
    },

    // Sections
    section: {
        marginBottom: 24,
    },
    inputSection: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '500',
        color: '#4B5563',
        marginBottom: 12,
    },

    // Input
    input: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        fontSize: 15,
        color: '#1F2937',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },

    // Severity Slider
    sliderContainer: {
        marginBottom: 12,
    },
    sliderTrack: {
        height: 8,
        backgroundColor: '#E5E7EB',
        borderRadius: 4,
        position: 'relative',
    },
    sliderFill: {
        position: 'absolute',
        left: 0,
        top: 0,
        height: 8,
        backgroundColor: '#2F5233',
        borderRadius: 4,
    },
    sliderThumb: {
        position: 'absolute',
        top: -4,
        width: 16,
        height: 16,
        borderRadius: 8,
        backgroundColor: '#2F5233',
        marginLeft: -8,
    },
    severityLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
    },
    severityLabelContainer: {
        flex: 1,
        alignItems: 'center',
    },
    severityLabel: {
        fontSize: 13,
        color: '#6B7280',
        fontWeight: '500',
    },
    activeSeverityLabel: {
        color: '#2F5233',
        fontWeight: '600',
    },

    // Duration Input
    durationInput: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        fontSize: 18,
        color: '#1F2937',
        fontWeight: '600',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },

    // Radio Buttons
    radioContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#2F5233',
        marginRight: 6,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioSelected: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#2F5233',
    },
    radioLabel: {
        fontSize: 13,
        color: '#4B5563',
        fontWeight: '500',
    },

    // Proceed Button
    proceedButton: {
        backgroundColor: '#2F5233',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 4,
    },
    proceedButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },

    // Icon Styles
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
});