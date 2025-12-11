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
    Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Simple icon components
const BackArrow = () => (
    <View style={styles.arrowContainer}>
        <View style={styles.arrowLine} />
        <View style={styles.arrowHead} />
    </View>
);

const DropdownIcon = () => (
    <View style={styles.dropdownIcon}>
        <View style={styles.dropdownArrow} />
    </View>
);

export default function BasicInfoScreen() {
    const [gender, setGender] = useState('Prefer not to say');
    const [showGenderModal, setShowGenderModal] = useState(false);
    const [age, setAge] = useState('28');
    const [height, setHeight] = useState('171');
    const [weight, setWeight] = useState('63');

    const navigation = useNavigation()
    const route = useRoute()

    const genderOptions = ['Male', 'Female', 'Prefer not to say'];

    const doctor = {
        name: 'Dr. Premi',
        specialty: 'Gynecology • 2 others',
        type: 'Instant Call • 9-10min',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
    };

    const selectGender = (selectedGender) => {
        setGender(selectedGender);
        setShowGenderModal(false);
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#E8EDE8" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <BackArrow />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Title */}
                <Text style={styles.title}>Basic Info</Text>

                {/* Doctor Info Card */}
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

                {/* Instruction Text */}
                <Text style={styles.instructionText}>
                    Please confirm your basic information
                </Text>

                {/* Gender Field */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.fieldLabel}>Gender</Text>
                    <TouchableOpacity
                        style={styles.inputContainer}
                        onPress={() => setShowGenderModal(true)}
                    >
                        <Text style={styles.inputText}>{gender}</Text>
                        <DropdownIcon />
                    </TouchableOpacity>
                </View>

                {/* Age Field */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.fieldLabel}>Age</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            value={age}
                            onChangeText={setAge}
                            keyboardType="numeric"
                            placeholder="Enter age"
                            placeholderTextColor="#9CA3AF"
                        />
                        <Text style={styles.unitText}>years</Text>
                    </View>
                </View>

                {/* Height Field */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.fieldLabel}>Height</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            value={height}
                            onChangeText={setHeight}
                            keyboardType="numeric"
                            placeholder="Enter height"
                            placeholderTextColor="#9CA3AF"
                        />
                        <Text style={styles.unitText}>cms</Text>
                    </View>
                </View>

                {/* Weight Field */}
                <View style={styles.fieldContainer}>
                    <Text style={styles.fieldLabel}>Weight</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.textInput}
                            value={weight}
                            onChangeText={setWeight}
                            keyboardType="numeric"
                            placeholder="Enter weight"
                            placeholderTextColor="#9CA3AF"
                        />
                        <Text style={styles.unitText}>kg</Text>
                    </View>
                </View>

                {/* Confirm Button */}
                <TouchableOpacity style={styles.confirmButton} onPress={() => navigation.navigate("Confirmation", {
                    ...route.params,
                    info: {
                        gender,age,height,weight
                    }
                })}>
                    <Text style={styles.confirmButtonText}>Confirm</Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Gender Selection Modal */}
            <Modal
                visible={showGenderModal}
                transparent={true}
                animationType="fade"
                onRequestClose={() => setShowGenderModal(false)}
            >
                <TouchableOpacity
                    style={styles.modalOverlay}
                    activeOpacity={1}
                    onPress={() => setShowGenderModal(false)}
                >
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Select Gender</Text>
                        {genderOptions.map((option) => (
                            <TouchableOpacity
                                key={option}
                                style={[
                                    styles.modalOption,
                                    gender === option && styles.selectedModalOption,
                                ]}
                                onPress={() => selectGender(option)}
                            >
                                <Text
                                    style={[
                                        styles.modalOptionText,
                                        gender === option && styles.selectedModalOptionText,
                                    ]}
                                >
                                    {option}
                                </Text>
                                {gender === option && (
                                    <View style={styles.checkMark}>
                                        <Text style={styles.checkMarkText}>✓</Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </TouchableOpacity>
            </Modal>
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

    // Instruction Text
    instructionText: {
        fontSize: 13,
        color: '#4B5563',
        marginBottom: 20,
        lineHeight: 18,
    },

    // Form Fields
    fieldContainer: {
        marginBottom: 20,
    },
    fieldLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: '#6B7280',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    inputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    inputText: {
        fontSize: 15,
        color: '#1F2937',
        fontWeight: '500',
    },
    textInput: {
        flex: 1,
        fontSize: 15,
        color: '#1F2937',
        fontWeight: '500',
        padding: 0,
    },
    unitText: {
        fontSize: 14,
        color: '#6B7280',
        fontWeight: '500',
        marginLeft: 8,
    },

    // Confirm Button
    confirmButton: {
        backgroundColor: '#2F5233',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 12,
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
    dropdownIcon: {
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dropdownArrow: {
        width: 8,
        height: 8,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#6B7280',
        transform: [{ rotate: '45deg' }],
        marginTop: -4,
    },

    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        width: '100%',
        maxWidth: 400,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1F2937',
        marginBottom: 16,
        textAlign: 'center',
    },
    modalOption: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
        backgroundColor: '#F9FAFB',
    },
    selectedModalOption: {
        backgroundColor: '#E8F5E9',
    },
    modalOptionText: {
        fontSize: 15,
        color: '#4B5563',
        fontWeight: '500',
    },
    selectedModalOptionText: {
        color: '#2F5233',
        fontWeight: '600',
    },
    checkMark: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#2F5233',
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkMarkText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
});