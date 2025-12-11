// AppointmentConfirmedScreen.js
import { useNavigation, useRoute } from '@react-navigation/native';
import React from 'react';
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

// Simple icon components
const CheckCircleIcon = () => (
  <View style={styles.checkCircle}>
    <View style={styles.checkMark} />
  </View>
);

export default function Confirmation() {
  const [paymentSuccess, setPaymentSuccess] = React.useState(false);
  const {addBooking}=useAuth()

  const navigation=useNavigation()
  const route=useRoute()
  console.log(route.params)

  const appointmentDetails = {
    expert: 'Dr. Premi',
    date: `${route.params?.date} 2026`,
    time: route.params?.time,
    consultationType: route.params?.cons_type,
    walletBalance: '₹ 660',
    consultationFee: '₹ 50',
    doctorImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
  };

  const handlePayment = () => {
    // Simulate payment processing
    addBooking(route.params)
    setPaymentSuccess(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {!paymentSuccess ? (
          <>
            {/* Doctor Image with Check Badge */}
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: appointmentDetails.doctorImage }}
                style={styles.doctorImage}
              />
              <View style={styles.checkBadge}>
                <CheckCircleIcon />
              </View>
            </View>

            {/* Title */}
            <Text style={styles.title}>Appointment Confirmed</Text>
            
            {/* Subtitle */}
            <Text style={styles.subtitle}>
              Thank you for choosing our Experts to help guide you
            </Text>

            {/* Details Card */}
            <View style={styles.detailsCard}>
              {/* Expert */}
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Expert</Text>
                <Text style={styles.detailValue}>{appointmentDetails.expert}</Text>
              </View>

              {/* Appointment Date */}
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Appointment Date</Text>
                <Text style={styles.detailValue}>{appointmentDetails.date}</Text>
              </View>

              {/* Appointment Time */}
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Appointment Time</Text>
                <Text style={styles.detailValue}>{appointmentDetails.time}</Text>
              </View>

              {/* Consultation Type */}
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Consultation Type</Text>
                <Text style={styles.detailValue}>{appointmentDetails.consultationType}</Text>
              </View>

              {/* Current Wallet Balance */}
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Current Wallet Balance</Text>
                <Text style={styles.detailValue}>{appointmentDetails.walletBalance}</Text>
              </View>

              {/* Consultation Fee */}
              <View style={[styles.detailRow, styles.lastRow]}>
                <Text style={styles.detailLabel}>Consultation Fee</Text>
                <Text style={styles.detailValue}>{appointmentDetails.consultationFee}</Text>
              </View>
            </View>

            {/* Make Payment Button */}
            <TouchableOpacity style={styles.paymentButton} onPress={handlePayment}>
              <Text style={styles.paymentButtonText}>Make payment</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            {/* Payment Success View */}
            <View style={styles.imageContainer}>
              <Image
                source={{ uri: appointmentDetails.doctorImage }}
                style={styles.doctorImage}
              />
              <View style={styles.checkBadge}>
                <CheckCircleIcon />
              </View>
            </View>

            {/* Success Title */}
            <Text style={styles.title}>Paid ₹50</Text>
            
            {/* Success Subtitle */}
            <Text style={styles.subtitle}>
              Chat Consultation Booked Successfully
            </Text>

            {/* Wallet Icon */}
            <View style={styles.walletIconContainer}>
              <Text style={styles.walletIcon}>👛</Text>
            </View>

            {/* Available Balance Label */}
            <Text style={styles.balanceLabel}>Available Balance</Text>
            
            {/* Balance Amount */}
            <Text style={styles.balanceAmount}>₹ 660</Text>

            {/* Check Bookings Button */}
            <TouchableOpacity style={styles.bookingsButton} onPress={()=>navigation.navigate("Bookings")}>
              <Text style={styles.bookingsButtonText}>Check Bookings</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 32,
    alignItems: 'center',
  },
  
  // Doctor Image Section
  imageContainer: {
    position: 'relative',
    marginBottom: 24,
  },
  doctorImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E5E5E5',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  checkBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  checkCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkMark: {
    width: 10,
    height: 16,
    borderRightWidth: 3,
    borderBottomWidth: 3,
    borderColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
    marginBottom: 4,
  },
  
  // Title and Subtitle
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 13,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  
  // Details Card
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  detailLabel: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
    flex: 1,
  },
  detailValue: {
    fontSize: 13,
    color: '#1F2937',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
  },
  
  // Payment Button
  paymentButton: {
    backgroundColor: '#2F5233',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  paymentButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  
  // Payment Success Styles
  walletIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  walletIcon: {
    fontSize: 32,
  },
  balanceLabel: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 8,
    textAlign: 'center',
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 40,
    textAlign: 'center',
  },
  bookingsButton: {
    backgroundColor: '#2F5233',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  bookingsButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});