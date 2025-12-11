// MyBookingsScreen.js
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
import { useAuth } from '../../wrappers/AuthContext';
// import { 
//          ZegoUIKitPrebuiltCallInvitationButton,
//          } from 
//          '@zegocloud/zego-uikit-prebuilt-call-rn';

// Simple icon components
const BackArrow = () => (
  <View style={styles.arrowContainer}>
    <View style={styles.arrowLine} />
    <View style={styles.arrowHead} />
  </View>
);

const CalendarIcon = () => (
  <View style={styles.calendarIcon}>
    <View style={styles.calendarTop} />
    <View style={styles.calendarBody} />
  </View>
);

const ClockIcon = () => (
  <View style={styles.clockIcon}>
    <View style={styles.clockCircle} />
    <View style={styles.clockHand} />
  </View>
);

const FilterIcon = () => (
  <View style={styles.filterIconContainer}>
    <View style={styles.filterBar1} />
    <View style={styles.filterBar2} />
    <View style={styles.filterBar3} />
  </View>
);

const ChevronRightIcon = () => (
  <View style={styles.chevronRight}>
    <View style={styles.chevronArrow} />
  </View>
);

export default function Bookings() {
  const [selectedTab, setSelectedTab] = useState('Appointments');
  const {bookings}=useAuth()
  const navigation=useNavigation()

  console.log(bookings)

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#E8EDE8" />

      {/* Header */}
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
        {/* Title */}
        <Text style={styles.title}>My Bookings</Text>

        {/* Tabs */}
        <View style={styles.tabContainer}>
          <TouchableOpacity
            style={[
              styles.tab,
              selectedTab === 'Appointments' && styles.activeTab,
            ]}
            onPress={() => setSelectedTab('Appointments')}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === 'Appointments' && styles.activeTabText,
              ]}
            >
              Appointments
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tab,
              selectedTab === 'Orders' && styles.activeTab,
            ]}
            onPress={() => setSelectedTab('Orders')}
          >
            <Text
              style={[
                styles.tabText,
                selectedTab === 'Orders' && styles.activeTabText,
              ]}
            >
              Orders
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filter Button */}
        <TouchableOpacity style={styles.filterButton}>
          <Text style={styles.filterText}>Filter Appointments</Text>
          <FilterIcon />
        </TouchableOpacity>

        {/* Bookings List */}
        {bookings.map((booking, idx) => (
          <View key={idx} style={styles.bookingCard}>
            {/* Doctor Info Header */}
            <View style={styles.bookingHeader}>
              <View style={styles.doctorInfo}>
                <Text style={styles.doctorName}>Dr. Premi</Text>
                <Text style={styles.specialty}>Orthodonist</Text>
              </View>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop' }}
                style={styles.doctorImage}
              />
            </View>

            {/* Status Badge */}
            <View style={styles.statusContainer}>
              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: "#FFA726" + '20' },
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    { color: "#FFA726"},
                  ]}
                >
                  {booking.completed ? "Commpleted":"Upcoming"}
                </Text>
              </View>
            </View>

            {/* Date and Time */}
            <View style={styles.dateTimeContainer}>
              <View style={styles.dateTimeItem}>
                <CalendarIcon />
                <Text style={styles.dateTimeText}>{booking.date} 2026</Text>
              </View>
              <View style={styles.dateTimeItem}>
                <ClockIcon />
                <Text style={styles.dateTimeText}>{booking.time}</Text>
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.viewDetailsButton} 
              onPress={()=>navigation.navigate("AppointmentDetails")}>
                <Text style={styles.viewDetailsText}>View Details</Text>
              </TouchableOpacity>
              {booking.completed===false && (
                <TouchableOpacity style={styles.startCallButton} onPress={
                  ()=>navigation.navigate("CallScreen", {
                  userID: "user_doc",
                  userName: "Doctor",
                  callID: "room123"
                })}>
                  <Text style={styles.startCallText}>Start Call</Text>
                </TouchableOpacity>
                // <ZegoUIKitPrebuiltCallInvitationButton
                //   invitees={[{ userID: "user_doc", userName: "Doctor" }]}
                //   isVideoCall={true}
                // />
              )}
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
  
  // Tabs
  tabContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  tab: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
  },
  activeTab: {
    backgroundColor: '#1F2937',
  },
  tabText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  
  // Filter Button
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  filterText: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
  },
  
  // Booking Card
  bookingCard: {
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
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  doctorInfo: {
    flex: 1,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  specialty: {
    fontSize: 13,
    color: '#6B7280',
  },
  doctorImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#E5E5E5',
  },
  
  // Status
  statusContainer: {
    marginBottom: 12,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  
  // Date and Time
  dateTimeContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 16,
  },
  dateTimeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dateTimeText: {
    fontSize: 12,
    color: '#6B7280',
  },
  
  // Action Buttons
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  viewDetailsButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2F5233',
    alignItems: 'center',
  },
  viewDetailsText: {
    fontSize: 14,
    color: '#2F5233',
    fontWeight: '600',
  },
  startCallButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#2F5233',
    alignItems: 'center',
  },
  startCallText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  
  // Prescription Banner
  prescriptionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F3E5F5',
    padding: 12,
    borderRadius: 12,
    marginTop: 12,
  },
  prescriptionContent: {
    flex: 1,
  },
  prescriptionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7B1FA2',
    marginBottom: 2,
  },
  prescriptionSubtitle: {
    fontSize: 12,
    color: '#6B7280',
  },
  
  // Icons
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
  calendarIcon: {
    width: 16,
    height: 16,
  },
  calendarTop: {
    width: 14,
    height: 3,
    backgroundColor: '#6B7280',
    borderTopLeftRadius: 1,
    borderTopRightRadius: 1,
  },
  calendarBody: {
    width: 14,
    height: 11,
    borderWidth: 1.5,
    borderColor: '#6B7280',
    borderTopWidth: 0,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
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
    borderWidth: 1.5,
    borderColor: '#6B7280',
  },
  clockHand: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 5,
    height: 1.5,
    backgroundColor: '#6B7280',
  },
  filterIconContainer: {
    width: 20,
    height: 20,
    justifyContent: 'space-around',
    paddingVertical: 3,
  },
  filterBar1: {
    width: 20,
    height: 2,
    backgroundColor: '#1F2937',
    borderRadius: 1,
  },
  filterBar2: {
    width: 16,
    height: 2,
    backgroundColor: '#1F2937',
    borderRadius: 1,
    alignSelf: 'center',
  },
  filterBar3: {
    width: 12,
    height: 2,
    backgroundColor: '#1F2937',
    borderRadius: 1,
    alignSelf: 'center',
  },
  chevronRight: {
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevronArrow: {
    width: 6,
    height: 6,
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderColor: '#7B1FA2',
    transform: [{ rotate: '45deg' }],
  },
});