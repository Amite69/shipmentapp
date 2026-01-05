import { ShipmentData } from '../types/shipment';

export const shipmentService = {
  createShipment: async (data: ShipmentData): Promise<{ id: string }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Creating shipment:', data);
        resolve({ id: `shipment_${Date.now()}` });
      }, 1000);
    });
  },

  updateShipment: async (
    id: string,
    data: Partial<ShipmentData>
  ): Promise<void> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Updating shipment:', id, data);
        resolve();
      }, 1000);
    });
  },
};