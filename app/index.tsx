import { LinearGradient } from "expo-linear-gradient";
import { Bluetooth, Scan } from "lucide-react-native";
import {
    FlatList,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import {
    BluetoothProvider,
    useBluetooth,
} from "../components/BluetoothProvider";
import Controller from "../components/Controller";

const MainContent = () => {
  const {
    connected,
    device,
    startDiscovery,
    scanForDevices,
    devices,
    connectToDevice,
    scanning,
  } = useBluetooth();

  if (connected && device) {
    return (
      <View style={styles.controllerContainer}>
        <View style={styles.deviceInfo}>
          <Text style={styles.connectedText}>
            CONNECTED TO: {device.name} ({device.address})
          </Text>
        </View>
        <Controller />
      </View>
    );
  }

  return (
    <View style={styles.scanContainer}>
      <View style={styles.hero}>
        <Text style={styles.title}>DEADLOCK</Text>
        <Text style={styles.subtitle}>CONTROLLER HUB</Text>
      </View>

      <TouchableOpacity
        style={styles.scanButton}
        onPress={scanForDevices}
        disabled={scanning}
      >
        <LinearGradient
          colors={["#FF0055", "#990033"]}
          style={styles.scanGradient}
        >
          {scanning ? (
            <Text style={styles.btnText}>SCANNING...</Text>
          ) : (
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Scan color="#fff" size={20} />
              <Text style={styles.btnText}> SCAN FOR VEHICLES</Text>
            </View>
          )}
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>AVAILABLE DEVICES</Text>

      <FlatList
        data={devices}
        keyExtractor={(item) => item.address}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => connectToDevice(item)}>
            <View style={styles.deviceItem}>
              <View style={styles.deviceIcon}>
                <Bluetooth color="#00ff88" size={24} />
              </View>
              <View>
                <Text style={styles.deviceName}>
                  {item.name || "Unknown Device"}
                </Text>
                <Text style={styles.deviceAddress}>{item.address}</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No devices found. Ensure Bluetooth is ON.
          </Text>
        }
        contentContainerStyle={{ paddingBottom: 50 }}
      />
    </View>
  );
};

export default function App() {
  return (
    <BluetoothProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <MainContent />
      </SafeAreaView>
    </BluetoothProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050505",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
  },
  controllerContainer: {
    flex: 1,
  },
  deviceInfo: {
    padding: 10,
    backgroundColor: "#111",
    alignItems: "center",
  },
  connectedText: {
    color: "#00ff88",
    fontFamily: Platform.OS === "android" ? "monospace" : "System",
    fontSize: 10,
  },
  scanContainer: {
    flex: 1,
    padding: 20,
  },
  hero: {
    marginBottom: 40,
    marginTop: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 42,
    fontWeight: "900",
    color: "#fff",
    letterSpacing: 2,
    fontStyle: "italic",
  },
  subtitle: {
    fontSize: 14,
    color: "#FF0055",
    letterSpacing: 4,
    fontWeight: "bold",
  },
  scanButton: {
    marginBottom: 30,
    borderRadius: 8,
    overflow: "hidden",
    elevation: 8,
  },
  scanGradient: {
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 10,
  },
  sectionTitle: {
    color: "#666",
    marginBottom: 10,
    fontSize: 12,
    fontWeight: "bold",
  },
  deviceItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#111",
    marginBottom: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#222",
  },
  deviceIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#003311",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  deviceName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  deviceAddress: {
    color: "#444",
    fontSize: 12,
  },
  emptyText: {
    color: "#444",
    textAlign: "center",
    marginTop: 20,
  },
});
