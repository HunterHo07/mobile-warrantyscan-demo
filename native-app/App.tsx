import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";

const warrantyItems = [
  {
    title: "Wireless Earbuds",
    detail: "24-month warranty | receipt saved",
  },
  {
    title: "Laptop Battery",
    detail: "Service reminder in 30 days",
  },
  {
    title: "Air Purifier",
    detail: "Filter plan and claim proof attached",
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.screen}>
        <Text style={styles.eyebrow}>Android-ready Expo source</Text>
        <Text style={styles.title}>WarrantyScan</Text>
        <Text style={styles.copy}>
          Turn receipts, item photos, and service dates into a practical
          ownership timeline with reminders before warranty expiry.
        </Text>

        <View style={styles.cameraCard}>
          <Text style={styles.cardLabel}>Scan Flow</Text>
          <View style={styles.receipt}>
            <Text style={styles.receiptTitle}>Wireless Earbuds</Text>
            <Text style={styles.receiptText}>Purchased 23 May 2026</Text>
            <Text style={styles.receiptText}>Warranty expires May 2028</Text>
          </View>
        </View>

        <View style={styles.timeline}>
          {warrantyItems.map((item) => (
            <View key={item.title} style={styles.timelineItem}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemDetail}>{item.detail}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#07111f",
  },
  screen: {
    padding: 24,
    gap: 18,
  },
  eyebrow: {
    color: "#22d3ee",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  title: {
    color: "#f5f8ff",
    fontSize: 44,
    fontWeight: "900",
  },
  copy: {
    color: "#9fb2ca",
    fontSize: 17,
    lineHeight: 26,
  },
  cameraCard: {
    marginTop: 10,
    padding: 22,
    borderRadius: 28,
    backgroundColor: "#0d1c30",
    borderColor: "rgba(34, 211, 238, 0.45)",
    borderWidth: 1,
  },
  cardLabel: {
    color: "#48e08b",
    fontWeight: "800",
    marginBottom: 18,
  },
  receipt: {
    gap: 8,
    padding: 20,
    borderRadius: 12,
    backgroundColor: "#f8fafc",
  },
  receiptTitle: {
    color: "#111827",
    fontSize: 20,
    fontWeight: "900",
  },
  receiptText: {
    color: "#475569",
  },
  timeline: {
    gap: 12,
  },
  timelineItem: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  itemTitle: {
    color: "#f5f8ff",
    fontSize: 18,
    fontWeight: "800",
  },
  itemDetail: {
    color: "#9fb2ca",
    marginTop: 6,
  },
});
