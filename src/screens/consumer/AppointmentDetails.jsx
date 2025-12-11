import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, StatusBar } from 'react-native';

export default function AppointmentDetails() {
  const [expandedSection, setExpandedSection] = useState('appointment');
  const nav=useNavigation()

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={()=>nav.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Appointment Details</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Doctor Profile */}
        <View style={styles.profileSection}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop' }}
            style={styles.profileImage}
          />
          <Text style={styles.doctorName}>Dr Premi</Text>
        </View>

        {/* Appointment Details Section */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.sectionHeader}
            onPress={() => toggleSection('appointment')}
          >
            <Text style={styles.sectionTitle}>Appointment Details</Text>
            <Text style={styles.chevron}>{expandedSection === 'appointment' ? '∧' : '∨'}</Text>
          </TouchableOpacity>
          
          {expandedSection === 'appointment' && (
            <View style={styles.sectionContent}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Appointment Date</Text>
                <Text style={styles.detailValue}>Wed 1 Jan 2025</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>Clinic A</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Time</Text>
                <Text style={styles.detailValue}>9:00</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Purpose</Text>
                <Text style={styles.detailValue}>First Visit</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Appointment Time</Text>
                <Text style={styles.detailValue}>24 Dec 2024</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Status</Text>
                <Text style={styles.detailValue}>Not changed</Text>
              </View>
            </View>
          )}
        </View>

        {/* Symptoms Details Section */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.sectionHeader}
            onPress={() => toggleSection('symptoms')}
          >
            <Text style={styles.sectionTitle}>Symptoms Details</Text>
            <Text style={styles.chevron}>{expandedSection === 'symptoms' ? '∧' : '∨'}</Text>
          </TouchableOpacity>
          
          {expandedSection === 'symptoms' && (
            <View style={styles.sectionContent}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Symptoms</Text>
                <Text style={styles.detailValue}>Cough</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Onset</Text>
                <Text style={styles.detailValue}>2 weeks ago</Text>
              </View>
            </View>
          )}
        </View>

        {/* Diagnose Details Section */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.sectionHeader}
            onPress={() => toggleSection('diagnose')}
          >
            <Text style={styles.sectionTitle}>Diagnose Details</Text>
            <Text style={styles.chevron}>{expandedSection === 'diagnose' ? '∧' : '∨'}</Text>
          </TouchableOpacity>
          
          {expandedSection === 'diagnose' && (
            <View style={styles.sectionContent}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Diagnosis</Text>
                <Text style={styles.detailValue}>Viral</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Treatment</Text>
                <Text style={styles.detailValue}>Rest</Text>
              </View>
            </View>
          )}
        </View>

        {/* Booking Details Section */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.sectionHeader}
            onPress={() => toggleSection('booking')}
          >
            <Text style={styles.sectionTitle}>Booking Details</Text>
            <Text style={styles.chevron}>{expandedSection === 'booking' ? '∧' : '∨'}</Text>
          </TouchableOpacity>
          
          {expandedSection === 'booking' && (
            <View style={styles.sectionContent}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Booking ID</Text>
                <Text style={styles.detailValue}>12 Dec 2024</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Location</Text>
                <Text style={styles.detailValue}>Clinic A</Text>
              </View>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Time</Text>
                <Text style={styles.detailValue}>9:00am</Text>
              </View>
            </View>
          )}
        </View>

        {/* Medical Report Section */}
        <View style={styles.section}>
          <TouchableOpacity 
            style={styles.sectionHeader}
            onPress={() => toggleSection('medical')}
          >
            <Text style={styles.sectionTitle}>Medical Report</Text>
            <Text style={styles.chevron}>{expandedSection === 'medical' ? '∧' : '∨'}</Text>
          </TouchableOpacity>
          
          {expandedSection === 'medical' && (
            <View style={styles.sectionContent}>
              <TouchableOpacity style={styles.attachButton}>
                <Text style={styles.attachButtonText}>Attach report</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#f5f5f5',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 4,
  },
  backIcon: {
    fontSize: 24,
    color: '#000',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  placeholder: {
    width: 32,
  },
  content: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  doctorName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  section: {
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000',
  },
  chevron: {
    fontSize: 16,
    color: '#999',
  },
  sectionContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
  },
  detailValue: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  attachButton: {
    backgroundColor: '#4a7c59',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 12,
  },
  attachButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});