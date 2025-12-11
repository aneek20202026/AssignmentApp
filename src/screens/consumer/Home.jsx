import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StatusBar,
    StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../wrappers/AuthContext';
import { useNavigation } from '@react-navigation/native';

const ActivityIcon = () => <Text style={styles.icon}>💉</Text>;
const AnxietyIcon = () => <Text style={styles.icon}>💉</Text>;
const ObesityIcon = () => <Text style={styles.icon}>💉</Text>;
const DiabetesIcon = () => <Text style={styles.icon}>💉</Text>;
const InsomniaIcon = () => <Text style={styles.icon}>🌡️</Text>;
const HypothermiaIcon = () => <Text style={styles.icon}>🌡️</Text>;
const ProstateIcon = () => <Text style={styles.icon}>🌡️</Text>;
const FertilityIcon = () => <Text style={styles.icon}>🌡️</Text>;
const MenopauseIcon = () => <Text style={styles.icon}>🌡️</Text>;
const LibidoIcon = () => <Text style={styles.icon}>🌡️</Text>;

const BackArrow = () => (
    <View style={styles.arrowContainer}>
        <View style={styles.arrowLine} />
        <View style={styles.arrowHead} />
    </View>
);

const HomeIcon = () => (
    <View style={styles.homeIcon}>
        <View style={styles.homeRoof} />
        <View style={styles.homeBase} />
    </View>
);

const CalendarIcon = () => (
    <View style={styles.calendarIcon}>
        <View style={styles.calendarTop} />
        <View style={styles.calendarBody} />
    </View>
);

const PlusIcon = () => (
    <View style={styles.plusIcon}>
        <View style={styles.plusVertical} />
        <View style={styles.plusHorizontal} />
    </View>
);

const ChatIcon = () => (
    <View style={styles.chatIcon}>
        <View style={styles.chatBubble} />
        <View style={styles.chatTail} />
    </View>
);

const PersonIcon = () => (
    <View style={styles.personIcon}>
        <View style={styles.personHead} />
        <View style={styles.personBody} />
    </View>
);

export default function Home() {
    const [selectedConcerns, setSelectedConcerns] = useState([]);
    const {logout}=useAuth()
    const navigation=useNavigation()

    const concerns = [
        { id: 1, name: 'Hypertension', Icon: ActivityIcon },
        { id: 2, name: 'Anxiety', Icon: AnxietyIcon },
        { id: 3, name: 'Obesity', Icon: ObesityIcon },
        { id: 4, name: 'Diabetes', Icon: DiabetesIcon },
        { id: 5, name: 'Obesity', Icon: ObesityIcon },
        { id: 6, name: 'Hypertension', Icon: ActivityIcon },
        { id: 7, name: 'Insomnia', Icon: InsomniaIcon },
        { id: 8, name: 'Hypothermia', Icon: HypothermiaIcon },
        { id: 9, name: 'Prostate', Icon: ProstateIcon },
        { id: 10, name: 'Fertility', Icon: FertilityIcon },
        { id: 11, name: 'Menopause', Icon: MenopauseIcon },
        { id: 12, name: 'Libido', Icon: LibidoIcon },
    ];

    const toggleConcern = (id, name) => {
        // setSelectedConcerns((prev) =>
        //     prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
        // );
        navigation.navigate('Doctors',{concern:name})
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#E8EDE8" />

            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton} onPress={()=>logout()}>
                    <BackArrow />
                </TouchableOpacity>
                <Text style={styles.title}>Select Concern</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>Top Concerns</Text>

                <View style={styles.grid}>
                    {concerns.map((concern) => {
                        const IconComponent = concern.Icon;
                        return (
                            <TouchableOpacity
                                key={concern.id}
                                onPress={() => toggleConcern(concern.id, concern.name)}
                                style={[
                                    styles.concernCard,
                                    selectedConcerns.includes(concern.id) && styles.selectedCard,
                                ]}
                            >
                                <View style={styles.iconContainer}>
                                    <IconComponent />
                                </View>
                                <Text style={styles.concernText}>{concern.name}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>

            <View style={styles.bottomNav}>
                <TouchableOpacity style={styles.navItem}>
                    <HomeIcon />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <CalendarIcon />
                </TouchableOpacity>
                <TouchableOpacity style={styles.centerNavItem}>
                    <View style={styles.centerButton}>
                        <PlusIcon />
                    </View>
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <ChatIcon />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem} onPress={()=>navigation.navigate("Bookings")}>
                    <PersonIcon />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#E8EDE8',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 24,
        backgroundColor: '#E8EDE8',
    },
    backButton: {
        marginBottom: 16,
        width: 32,
        height: 32,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        color: '#1F2937',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: '#4B5563',
        marginBottom: 16,
        marginTop: 8,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingBottom: 100,
    },
    concernCard: {
        width: '30%',
        aspectRatio: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        marginBottom: 16,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    selectedCard: {
        backgroundColor: '#C8E6C9',
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#E8F5E9',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    icon: {
        fontSize: 24,
    },
    concernText: {
        fontSize: 12,
        color: '#4B5563',
        textAlign: 'center',
        paddingHorizontal: 4,
    },
    bottomNav: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#2F5233',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
    },
    navItem: {
        padding: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    centerNavItem: {
        marginTop: -24,
    },
    centerButton: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#4A7C4E',
        alignItems: 'center',
        justifyContent: 'center',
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

    homeIcon: {
        width: 24,
        height: 24,
        position: 'relative',
    },
    homeRoof: {
        position: 'absolute',
        top: 3,
        left: 0,
        width: 24,
        height: 12,
        borderLeftWidth: 2,
        borderRightWidth: 2,
        borderTopWidth: 2,
        borderColor: '#FFFFFF',
        transform: [{ rotate: '0deg' }],
    },
    homeBase: {
        position: 'absolute',
        bottom: 2,
        left: 4,
        width: 16,
        height: 12,
        borderWidth: 2,
        borderColor: '#FFFFFF',
        borderTopWidth: 0,
    },

    calendarIcon: {
        width: 24,
        height: 24,
    },
    calendarTop: {
        width: 20,
        height: 4,
        backgroundColor: '#A0ABA0',
        borderTopLeftRadius: 2,
        borderTopRightRadius: 2,
        marginLeft: 2,
    },
    calendarBody: {
        width: 20,
        height: 16,
        borderWidth: 2,
        borderColor: '#A0ABA0',
        borderTopWidth: 0,
        borderBottomLeftRadius: 2,
        borderBottomRightRadius: 2,
        marginLeft: 2,
        marginTop: -1,
    },

    plusIcon: {
        width: 28,
        height: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    plusVertical: {
        position: 'absolute',
        width: 3,
        height: 20,
        backgroundColor: '#FFFFFF',
        borderRadius: 2,
    },
    plusHorizontal: {
        position: 'absolute',
        width: 20,
        height: 3,
        backgroundColor: '#FFFFFF',
        borderRadius: 2,
    },

    chatIcon: {
        width: 24,
        height: 24,
        position: 'relative',
    },
    chatBubble: {
        width: 20,
        height: 16,
        borderWidth: 2,
        borderColor: '#A0ABA0',
        borderRadius: 10,
        marginLeft: 2,
    },
    chatTail: {
        position: 'absolute',
        bottom: 0,
        left: 4,
        width: 6,
        height: 6,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#A0ABA0',
        transform: [{ rotate: '-45deg' }],
    },

    personIcon: {
        width: 24,
        height: 24,
        alignItems: 'center',
    },
    personHead: {
        width: 8,
        height: 8,
        borderRadius: 4,
        borderWidth: 2,
        borderColor: '#A0ABA0',
        marginTop: 2,
    },
    personBody: {
        width: 16,
        height: 10,
        borderWidth: 2,
        borderColor: '#A0ABA0',
        borderTopWidth: 0,
        borderBottomLeftRadius: 8,
        borderBottomRightRadius: 8,
        marginTop: 1,
    },
});