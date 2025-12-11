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

const CheckIcon = () => (
    <View style={styles.checkIcon}>
        <View style={styles.checkMark} />
    </View>
);

export default function Schedule() {
    const [selectedConsultation, setSelectedConsultation] = useState('video');
    const navigation=useNavigation()
    const route=useRoute()
    

    const doctor = {
        name: 'Dr. Premi',
        specialty: 'Male, Female Infertility',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
    };

    const consultationTypes = [
        {
            id: 'phone',
            type: 'Phone Consultation',
            duration: '20min',
            price: '₹ 15/min',
            subtext: '(Online)',
        },
        {
            id: 'video',
            type: 'Video Consultation',
            duration: '30min',
            price: '₹ 35/min',
            subtext: '(Online)',
        },
        {
            id: 'chat',
            type: 'Chat Consultation',
            duration: '30 texts / Valid 72 hours',
            price: '₹ 50',
            subtext: 'DR Consultation via chat (Online)',
        },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#E8EDE8" />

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
                <Text style={styles.title}>Choose Consultation</Text>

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

                <View style={styles.consultationContainer}>
                    {consultationTypes.map((consultation) => (
                        <TouchableOpacity
                            key={consultation.id}
                            onPress={() => setSelectedConsultation(consultation.id)}
                            style={[
                                styles.consultationOption,
                                selectedConsultation === consultation.id && styles.selectedOption,
                            ]}
                        >
                            <View style={styles.optionContent}>
                                <View style={styles.optionLeft}>
                                    <Text style={styles.consultationType}>{consultation.type}</Text>
                                    {consultation.duration && (
                                        <Text style={styles.duration}>{consultation.duration}</Text>
                                    )}
                                    <Text style={styles.subtext}>{consultation.subtext}</Text>
                                </View>
                                <View style={styles.optionRight}>
                                    <Text style={styles.price}>{consultation.price}</Text>
                                    {selectedConsultation === consultation.id && (
                                        <View style={styles.checkCircle}>
                                            <CheckIcon />
                                        </View>
                                    )}
                                    {selectedConsultation !== consultation.id && (
                                        <View style={styles.emptyCircle} />
                                    )}
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity style={styles.proceedButton} 
                onPress={()=>navigation.navigate("DatePage",{
                ...route.params,
                cons_type: selectedConsultation,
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

    title: {
        fontSize: 26,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 24,
        marginTop: 8,
    },

    doctorCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    doctorImage: {
        width: 60,
        height: 60,
        borderRadius: 12,
        backgroundColor: '#E5E5E5',
    },
    doctorInfo: {
        marginLeft: 12,
        flex: 1,
    },
    doctorName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 4,
    },
    doctorSpecialty: {
        fontSize: 13,
        color: '#6B7280',
        lineHeight: 18,
    },

    consultationContainer: {
        marginBottom: 24,
    },
    consultationOption: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
    },
    selectedOption: {
        borderColor: '#2F5233',
        backgroundColor: '#F0F7F1',
    },
    optionContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    optionLeft: {
        flex: 1,
        paddingRight: 12,
    },
    consultationType: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 4,
    },
    duration: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 4,
    },
    subtext: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 2,
    },
    optionRight: {
        alignItems: 'center',
    },
    price: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1F2937',
        marginBottom: 8,
    },
    checkCircle: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#2F5233',
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyCircle: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: '#D1D5DB',
        backgroundColor: '#FFFFFF',
    },

    proceedButton: {
        backgroundColor: '#2F5233',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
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
    checkIcon: {
        width: 16,
        height: 16,
    },
    checkMark: {
        position: 'absolute',
        left: 2,
        top: 6,
        width: 10,
        height: 5,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#FFFFFF',
        transform: [{ rotate: '-45deg' }],
    },
});