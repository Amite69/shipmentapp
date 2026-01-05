// src/screens/NewShipmentScreen.tsx
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import RadioButton from '../components/common/RadioButton';
import SectionHeader from '../components/common/SectionHeader';
import { COLORS, SPACING } from '../constants/colors';
import { DESTINATIONS } from '../constants/destinations';
import { useShipmentForm } from '../hooks/useShipmentForm';
import { shipmentService } from '../services/shipmentService';

const NewShipmentScreen: React.FC = () => {
  const { data, errors, updateField, validate } = useShipmentForm();
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!validate()) {
      Alert.alert('Validation Error', 'Please fill in all required fields');
      return;
    }

    setLoading(true);
    try {
      const result = await shipmentService.createShipment(data);
      Alert.alert('Success', `Shipment created with ID: ${result.id}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to create shipment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>New shipment</Text>
        <TouchableOpacity style={styles.closeButton}>
          <Text style={styles.closeIcon}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <SectionHeader number="1" title="Enter shipment details" />
          
          <Input
            label="NAME YOUR SHIPMENT"
            value={data.name}
            onChangeText={(text) => updateField('name', text)}
            placeholder="Enter shipment name"
            error={errors.name}
          />

          <Input
            label="SHIPMENT DESCRIPTION"
            value={data.description}
            onChangeText={(text) => updateField('description', text)}
            placeholder="Enter description"
            error={errors.description}
          />
        </View>

        <View style={styles.section}>
          <SectionHeader number="2" title="Where is this shipment going?" />
          
          <View style={styles.shipsmartBanner}>
            <View style={styles.shipsmartIcon}>
              <View style={styles.iconBlue} />
              <View style={styles.iconYellow} />
            </View>
            <View style={styles.shipsmartText}>
              <Text style={styles.shipsmartTitle}>Ship with Shipsmart</Text>
              <Text style={styles.shipsmartSubtitle}>
                SHIP DIRECTLY TO YOUR ISLAND
              </Text>
            </View>
          </View>

          <Text style={styles.subsectionTitle}>Select a destination</Text>
          
          {DESTINATIONS.map((dest) => (
            <RadioButton
              key={dest.id}
              selected={data.destination === 'Anguilla' ? dest.id === 'Anguilla' : data.destination === dest.id}
              onPress={() => updateField('destination', dest.id)}
              label={dest.name}
              icon={dest.flag}
            />
          ))}

          <Text style={[styles.subsectionTitle, { marginTop: SPACING.xl }]}>How do you want to ship?</Text>
          
          <RadioButton
            selected={data.shippingMethod === 'ocean'}
            onPress={() => updateField('shippingMethod', 'ocean')}
            label="Via Ocean"
            icon= {<Ionicons name="boat-outline" size={24} color="#666" />}
          />
          
          <RadioButton
            selected={data.shippingMethod === 'air'}
            onPress={() => updateField('shippingMethod', 'air')}
            label="Via Air"
            icon={<Ionicons name="airplane-outline" size={24} color="#666" />}
          />
        </View>

        <View style={styles.section}>
          <SectionHeader number="3" title="Select delivery address" />
          
          <TouchableOpacity style={styles.addressSelector}>
            <View>
              <Text style={styles.addressTitle}>My addresses</Text>
              <Text style={styles.addressSubtitle}>
                Tap to select an address
              </Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.addAddressButton}>
            <Text style={styles.addAddressIcon}>+</Text>
            <Text style={styles.addAddressText}>ADD NEW ADDRESS</Text>
          </TouchableOpacity>
        </View>

        <Button
          title="Save shipment"
          onPress={handleSave}
          loading={loading}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    fontSize: 25,
    fontWeight: '600',
    color: COLORS.text,
  },
  closeButton: {
    width: 30,      
    height: 30,       
    borderRadius: 15,   
    backgroundColor: COLORS.transparent, 
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 20,
    color: COLORS.error,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.xl,
    paddingBottom: 40,
  },
  section: {
    marginBottom: SPACING.xxl,
  },
  shipsmartBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.lg,
    borderRadius: 8,
    marginBottom: SPACING.xl,
  },
  shipsmartIcon: {
    width: 32,
    height: 32,
    marginRight: SPACING.md,
    position: 'relative',
  },
  iconBlue: {
    width: 16,
    height: 16,
    backgroundColor: COLORS.primary,
    borderRadius: 4,
    position: 'absolute',
    top: 0,
    left: 0,
  },
  iconYellow: {
    width: 16,
    height: 16,
    backgroundColor: '#FFD700',
    borderRadius: 4,
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  shipsmartText: {
    flex: 1,
  },
  shipsmartTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 2,
  },
  shipsmartSubtitle: {
    fontSize: 11,
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
  },
  subsectionTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
    marginBottom: SPACING.md,
    marginTop: SPACING.sm,
  },
  addressSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    marginBottom: SPACING.md,
    backgroundColor: COLORS.white,
  },
  addressTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: COLORS.text,
    marginBottom: 4,
  },
  addressSubtitle: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },
  chevron: {
    fontSize: 24,
    color: COLORS.textSecondary,
  },

  addAddressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.md,
  },
  addAddressIcon: {
    fontSize: 18,
    color: COLORS.primary,
    marginRight: SPACING.sm,
    fontWeight: '600',
  },
  addAddressText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primary,
    letterSpacing: 0.5,
  },
});

export default NewShipmentScreen;
