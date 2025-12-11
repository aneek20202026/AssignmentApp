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

const StarIcon = ({ filled }) => (
    <Text style={styles.starIcon}>{filled ? '⭐' : '☆'}</Text>
);

const FilterIcon = () => (
    <View style={styles.filterIcon}>
        <View style={styles.filterLine1} />
        <View style={styles.filterLine2} />
        <View style={styles.filterLine3} />
    </View>
);

const ClockIcon = () => (
    <View style={styles.clockIcon}>
        <View style={styles.clockCircle} />
        <View style={styles.clockHand} />
    </View>
);

const LocationIcon = () => (
    <Text style={styles.locationIcon}>📍</Text>
);

export default function Doctors() {
    const [selectedTab, setSelectedTab] = useState('All');
    const navigation=useNavigation()
    const route=useRoute()

    const doctors = [
        {
            id: 1,
            name: 'Dr. Premi',
            specialty: 'Cardiologist',
            experience: '7 years',
            hospital: 'Hind English, Howrah',
            distance: '2.5 Km',
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
        },
        {
            id: 2,
            name: 'Dr. Premi',
            specialty: 'Gynecologist',
            experience: '2 years',
            hospital: 'Hind English, Howrah',
            distance: '2.5 Km',
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
        },
        {
            id: 3,
            name: 'Dr. Premi',
            specialty: 'Gynecologist',
            experience: '2 years',
            hospital: 'Hind English, Howrah',
            distance: '2.5 Km',
            rating: 4.5,
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
        },
    ];

    const tabs = ['All', 'Hair', 'Diabetes'];

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={()=>navigation.goBack()}>
                    <BackArrow />
                </TouchableOpacity>
                <TouchableOpacity style={styles.filterButton}>
                    <FilterIcon />
                </TouchableOpacity>
            </View>

            {/* Tabs */}
            <View style={styles.tabContainer}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.tabScrollContent}
                >
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            onPress={() => setSelectedTab(tab)}
                            style={[
                                styles.tab,
                                selectedTab === tab && styles.activeTab,
                            ]}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    selectedTab === tab && styles.activeTabText,
                                ]}
                            >
                                {tab}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Doctor List */}
            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {doctors.map((doctor) => (
                    <View key={doctor.id} style={styles.doctorCard}>
                        <View style={styles.doctorHeader}>
                            <Image
                                source={{ uri: doctor.image }}
                                style={styles.doctorImage}
                            />
                            <View style={styles.doctorInfo}>
                                <View style={styles.nameRow}>
                                    <Text style={styles.doctorName}>{doctor.name}</Text>
                                    <View style={styles.ratingContainer}>
                                        <StarIcon filled={true} />
                                        <Text style={styles.ratingText}>{doctor.rating}</Text>
                                    </View>
                                </View>
                                <Text style={styles.specialty}>{doctor.specialty}</Text>
                                <Text style={styles.experience}>{doctor.experience}</Text>
                                <View style={styles.locationRow}>
                                    <LocationIcon />
                                    <Text style={styles.hospital}>{doctor.hospital}</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.footer}>
                            <View style={styles.scheduleContainer}>
                                <Text style={styles.scheduleLabel}>Schedule</Text>
                                <View style={styles.timeRow}>
                                    <ClockIcon />
                                    <Text style={styles.timeText}>{doctor.distance}</Text>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.bookButton} onPress={()=>navigation.navigate("Schedule", route.params)}>
                                <Text style={styles.bookButtonText}>Book Call</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                ))}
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    filterButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },

    tabContainer: {
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5E5',
    },
    tabScrollContent: {
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    tab: {
        paddingHorizontal: 20,
        paddingVertical: 8,
        marginRight: 12,
        borderRadius: 20,
        backgroundColor: '#F5F5F5',
    },
    activeTab: {
        backgroundColor: '#E8F5E9',
    },
    tabText: {
        fontSize: 14,
        color: '#666666',
        fontWeight: '500',
    },
    activeTabText: {
        color: '#2F5233',
    },

    content: {
        flex: 1,
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 32,
    },

    doctorCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    doctorHeader: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    doctorImage: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: '#E5E5E5',
    },
    doctorInfo: {
        flex: 1,
        marginLeft: 12,
    },
    nameRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    doctorName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1F2937',
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF8E1',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    ratingText: {
        fontSize: 12,
        color: '#F59E0B',
        marginLeft: 2,
        fontWeight: '600',
    },
    specialty: {
        fontSize: 14,
        color: '#2F5233',
        fontWeight: '500',
        marginBottom: 2,
    },
    experience: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 6,
    },
    locationRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    hospital: {
        fontSize: 12,
        color: '#6B7280',
        marginLeft: 2,
    },

    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
    },
    scheduleContainer: {
        flex: 1,
    },
    scheduleLabel: {
        fontSize: 12,
        color: '#6B7280',
        marginBottom: 4,
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    timeText: {
        fontSize: 13,
        color: '#1F2937',
        marginLeft: 4,
        fontWeight: '500',
    },
    bookButton: {
        backgroundColor: '#2F5233',
        paddingHorizontal: 32,
        paddingVertical: 12,
        borderRadius: 24,
    },
    bookButtonText: {
        color: '#FFFFFF',
        fontSize: 14,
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
    starIcon: {
        fontSize: 14,
    },
    filterIcon: {
        width: 24,
        height: 24,
        justifyContent: 'space-around',
        paddingVertical: 4,
    },
    filterLine1: {
        width: 24,
        height: 2,
        backgroundColor: '#000',
        borderRadius: 1,
    },
    filterLine2: {
        width: 18,
        height: 2,
        backgroundColor: '#000',
        borderRadius: 1,
        alignSelf: 'center',
    },
    filterLine3: {
        width: 14,
        height: 2,
        backgroundColor: '#000',
        borderRadius: 1,
        alignSelf: 'center',
    },
    clockIcon: {
        width: 16,
        height: 16,
        position: 'relative',
    },
    clockCircle: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#6B7280',
    },
    clockHand: {
        position: 'absolute',
        top: 8,
        left: 8,
        width: 6,
        height: 2,
        backgroundColor: '#6B7280',
        transformOrigin: 'left center',
    },
    locationIcon: {
        fontSize: 14,
    },
});