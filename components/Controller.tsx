import { LinearGradient } from "expo-linear-gradient";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
  RotateCw,
  Skull,
  Zap,
} from "lucide-react-native";
import { useState } from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  Vibration,
  View,
} from "react-native";
import { useBluetooth } from "./BluetoothProvider";

const Controller = () => {
  const { sendCommand, connected } = useBluetooth();
  const [speed, setSpeed] = useState<"LOW" | "MED" | "HIGH">("MED");

  const handlePressIn = (cmd: string) => {
    if (!connected) return;
    Vibration.vibrate(50);
    sendCommand(cmd);
  };

  const handlePressOut = (stopCmd: string) => {
    if (!connected) return;
    sendCommand(stopCmd);
  };

  const handleSpeedChange = (level: "LOW" | "MED" | "HIGH", cmd: string) => {
    setSpeed(level);
    if (connected) {
      sendCommand(cmd);
      Vibration.vibrate(20);
    }
  };

  // Speed mapping: 1=Low, 2=Med, 3=High (Assuming updated ESP32 code)
  // If ESP32 isn't updated, these will just be ignored or handled if logic exists.

  return (
    <View style={styles.container}>
      {/* Status Header */}
      <View style={styles.header}>
        <Text style={styles.statusText}>
          {connected ? "ONLINE 🟢" : "OFFLINE 🔴"}
        </Text>
        <Skull color={connected ? "#0f0" : "#555"} size={24} />
      </View>

      {/* Speed Control */}
      <View style={styles.speedContainer}>
        <TouchableOpacity
          onPress={() => handleSpeedChange("LOW", "1")}
          style={[styles.speedBtn, speed === "LOW" && styles.activeSpeed]}
        >
          <Text style={styles.speedText}>LOW</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleSpeedChange("MED", "2")}
          style={[styles.speedBtn, speed === "MED" && styles.activeSpeed]}
        >
          <Text style={styles.speedText}>MED</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleSpeedChange("HIGH", "3")}
          style={[styles.speedBtn, speed === "HIGH" && styles.activeSpeed]}
        >
          <Text style={styles.speedText}>HIGH</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.controlsRow}>
        {/* D-PAD Left Side */}
        <View style={styles.dpad}>
          <View style={styles.dpadRow}>
            <ControlButton
              icon={<ArrowUp color="#000" />}
              cmd="F"
              stopCmd="S"
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              style={styles.upBtn}
            />
          </View>
          <View style={styles.dpadRowMiddle}>
            <ControlButton
              icon={<ArrowLeft color="#000" />}
              cmd="L"
              stopCmd="S"
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              style={styles.leftBtn}
            />
            <View style={styles.dpadCenter} />
            <ControlButton
              icon={<ArrowRight color="#000" />}
              cmd="R"
              stopCmd="S"
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              style={styles.rightBtn}
            />
          </View>
          <View style={styles.dpadRow}>
            <ControlButton
              icon={<ArrowDown color="#000" />}
              cmd="B"
              stopCmd="S"
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              style={styles.downBtn}
            />
          </View>
        </View>

        {/* Action Buttons Right Side */}
        <View style={styles.actions}>
          <View style={styles.actionRow}>
            <ActionButton
              icon={<RotateCcw color="#fff" />}
              cmd="Z"
              stopCmd="S"
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              color="#FF0055"
              label="SPIN L"
            />
            <ActionButton
              icon={<RotateCw color="#fff" />}
              cmd="C"
              stopCmd="S"
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              color="#FF0055"
              label="SPIN R"
            />
          </View>
          <View style={styles.actionRow}>
            <ActionButton
              icon={<Zap color="#fff" />}
              cmd="X"
              stopCmd="S"
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              color="#FFAA00"
              label="BRAKE"
            />
          </View>
        </View>
      </View>
    </View>
  );
};

const ControlButton = ({
  icon,
  cmd,
  stopCmd,
  onPressIn,
  onPressOut,
  style,
}: any) => (
  <TouchableOpacity
    activeOpacity={0.7}
    onPressIn={() => onPressIn(cmd)}
    onPressOut={() => onPressOut(stopCmd)}
  >
    <LinearGradient
      colors={["#00ff88", "#00cc6a"]}
      style={[styles.dpadBtn, style]}
    >
      {icon}
    </LinearGradient>
  </TouchableOpacity>
);

const ActionButton = ({
  icon,
  cmd,
  stopCmd,
  onPressIn,
  onPressOut,
  color,
  label,
}: any) => (
  <View style={{ alignItems: "center", margin: 10 }}>
    <TouchableOpacity
      activeOpacity={0.7}
      onPressIn={() => onPressIn(cmd)}
      onPressOut={() => onPressOut(stopCmd)}
    >
      <LinearGradient colors={[color, "#990000"]} style={styles.actionBtn}>
        {icon}
      </LinearGradient>
    </TouchableOpacity>
    <Text style={styles.actionLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "#111",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#333",
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontFamily: Platform.OS === "android" ? "monospace" : "System",
    fontSize: 16,
  },
  speedContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
    backgroundColor: "#1a1a1a",
    borderRadius: 25,
    padding: 5,
  },
  speedBtn: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  activeSpeed: {
    backgroundColor: "#00cc6a",
  },
  speedText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  controlsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
  },
  dpad: {
    alignItems: "center",
    justifyContent: "center",
  },
  dpadRow: {
    flexDirection: "row",
  },
  dpadRowMiddle: {
    flexDirection: "row",
    alignItems: "center",
  },
  dpadBtn: {
    width: 70,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "#004422",
    elevation: 5,
    shadowColor: "#00ff88",
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  upBtn: {
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    marginBottom: 5,
  },
  downBtn: { borderTopLeftRadius: 5, borderTopRightRadius: 5, marginTop: 5 },
  leftBtn: {
    borderTopRightRadius: 5,
    borderBottomRightRadius: 5,
    marginRight: 5,
  },
  rightBtn: {
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    marginLeft: 5,
  },
  dpadCenter: {
    width: 70,
    height: 70,
    backgroundColor: "#000",
  },
  actions: {
    alignItems: "center",
    justifyContent: "center",
  },
  actionRow: {
    flexDirection: "row",
  },
  actionBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#550000",
    elevation: 5,
  },
  actionLabel: {
    color: "#aaa",
    fontSize: 10,
    marginTop: 5,
    fontWeight: "bold",
  },
});

export default Controller;
