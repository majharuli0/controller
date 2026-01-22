import React, { createContext, useContext, useEffect, useState } from "react";
import { Alert, ToastAndroid } from "react-native";
import RNBluetoothClassic, {
  BluetoothDevice,
} from "react-native-bluetooth-classic";

interface BluetoothContextType {
  device: BluetoothDevice | undefined;
  connected: boolean;
  scanning: boolean;
  devices: BluetoothDevice[];
  scanForDevices: () => Promise<void>;
  connectToDevice: (device: BluetoothDevice) => Promise<void>;
  disconnectFromDevice: () => Promise<void>;
  sendCommand: (cmd: string) => Promise<void>;
}

const BluetoothContext = createContext<BluetoothContextType>(
  {} as BluetoothContextType,
);

export const useBluetooth = () => useContext(BluetoothContext);

export const BluetoothProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [device, setDevice] = useState<BluetoothDevice | undefined>(undefined);
  const [connected, setConnected] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [devices, setDevices] = useState<BluetoothDevice[]>([]);

  useEffect(() => {
    checkBluetoothEnabled();

    const sub = RNBluetoothClassic.onDeviceDisconnected((event) => {
      if (device && event.address === device.address) {
        setConnected(false);
        setDevice(undefined);
        ToastAndroid.show("Device Disconnected", ToastAndroid.SHORT);
        Vibration.vibrate(200);
      }
    });

    return () => sub.remove();
  }, [device]);

  const checkBluetoothEnabled = async () => {
    try {
      const enabled = await RNBluetoothClassic.isBluetoothEnabled();
      if (!enabled) {
        await RNBluetoothClassic.requestBluetoothEnabled();
      }
    } catch (err) {
      console.warn("Bluetooth Init Error:", err);
    }
  };

  const scanForDevices = async () => {
    setScanning(true);
    setDevices([]);
    try {
      // Get paired devices first
      const paired = await RNBluetoothClassic.getBondedDevices();
      // Start discovery for new devices
      // Note: Discovery on Android can be slow and might not find the device if it's already paired.
      // We combine paired + discovered.
      let discovered: BluetoothDevice[] = [];
      try {
        discovered = await RNBluetoothClassic.startDiscovery();
      } catch (e) {
        console.log("Discovery failed or cancelled", e);
      }

      const uniqueDevices = [...paired, ...discovered].filter(
        (v, i, a) => a.findIndex((t) => t.address === v.address) === i,
      );
      setDevices(uniqueDevices);
    } catch (err) {
      ToastAndroid.show("Scanning failed", ToastAndroid.SHORT);
      console.error(err);
    } finally {
      setScanning(false);
    }
  };

  const connectToDevice = async (selectedDevice: BluetoothDevice) => {
    try {
      const isConnected = await selectedDevice.isConnected();
      if (isConnected) {
        setDevice(selectedDevice);
        setConnected(true);
        ToastAndroid.show(
          `Already connected to ${selectedDevice.name}`,
          ToastAndroid.SHORT,
        );
        return;
      }

      ToastAndroid.show(
        `Connecting to ${selectedDevice.name}...`,
        ToastAndroid.SHORT,
      );
      await selectedDevice.connect();
      setDevice(selectedDevice);
      setConnected(true);
      ToastAndroid.show(`Connected! 💀`, ToastAndroid.SHORT);
    } catch (err) {
      Alert.alert(
        "Connection Failed",
        "Could not connect to the device. Make sure it is on and in range.",
      );
      setConnected(false);
    }
  };

  const disconnectFromDevice = async () => {
    if (device) {
      await device.disconnect();
      setDevice(undefined);
      setConnected(false);
    }
  };

  const sendCommand = async (cmd: string) => {
    if (!device || !connected) return;
    try {
      await device.write(cmd);
    } catch (err) {
      console.error("Write failed", err);
      setConnected(false);
      setDevice(undefined);
      ToastAndroid.show("Connection Lost", ToastAndroid.SHORT);
      Vibration.vibrate(200);
    }
  };

  return (
    <BluetoothContext.Provider
      value={{
        device,
        connected,
        scanning,
        devices,
        scanForDevices,
        connectToDevice,
        disconnectFromDevice,
        sendCommand,
      }}
    >
      {children}
    </BluetoothContext.Provider>
  );
};
