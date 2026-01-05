import { useCallback, useState } from 'react';
import { ShipmentData } from '../types/shipment';

export const useShipmentForm = () => {
  const [data, setData] = useState<ShipmentData>({
    name: '',
    description: '',
    destination: '',
    shippingMethod: 'ocean',
    addressId: null,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ShipmentData, string>>>({});

  const updateField = useCallback((field: keyof ShipmentData, value: any) => {
    setData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  }, [errors]);

  const validate = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof ShipmentData, string>> = {};

    if (!data.name.trim()) {
      newErrors.name = 'Shipment name is required';
    }

    if (!data.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!data.destination) {
      newErrors.destination = 'Please select a destination';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [data]);

  const reset = useCallback(() => {
    setData({
      name: '',
      description: '',
      destination: '',
      shippingMethod: 'ocean',
      addressId: null,
    });
    setErrors({});
  }, []);

  return {
    data,
    errors,
    updateField,
    validate,
    reset,
  };
};