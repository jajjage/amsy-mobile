import React from 'react';
import { StyleSheet, View } from 'react-native';

export function SessionLoadingSkeleton() {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View style={styles.avatar} />
        <View style={styles.headerText}>
          <View style={[styles.block, styles.short]} />
          <View style={[styles.block, styles.medium]} />
        </View>
        <View style={styles.circle} />
      </View>
      <View style={styles.balanceCard}>
        <View style={[styles.block, styles.label]} />
        <View style={[styles.block, styles.amount]} />
        <View style={[styles.action, styles.actionWide]} />
      </View>
      <View style={styles.row}>
        <View style={styles.actionCard} />
        <View style={styles.actionCard} />
        <View style={styles.actionCard} />
        <View style={styles.actionCard} />
      </View>
      <View style={styles.sectionHeader}>
        <View style={[styles.block, styles.sectionTitle]} />
        <View style={[styles.block, styles.short]} />
      </View>
      {[0, 1, 2].map((item) => (
        <View key={item} style={styles.listRow}>
          <View style={styles.circle} />
          <View style={styles.headerText}>
            <View style={[styles.block, styles.medium]} />
            <View style={[styles.block, styles.short]} />
          </View>
          <View style={[styles.block, styles.amountSmall]} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingTop: 64 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 28 },
  headerText: { flex: 1, gap: 9 },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#E7EDF0' },
  circle: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E7EDF0' },
  block: { borderRadius: 8, backgroundColor: '#E7EDF0' },
  short: { width: '38%', height: 12 },
  medium: { width: '64%', height: 14 },
  balanceCard: { height: 182, padding: 20, borderRadius: 22, backgroundColor: '#F3F6F7', justifyContent: 'space-between' },
  label: { width: '42%', height: 13 },
  amount: { width: '58%', height: 29 },
  action: { height: 40, borderRadius: 14, backgroundColor: '#E7EDF0' },
  actionWide: { width: '48%' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 26 },
  actionCard: { width: 56, height: 56, borderRadius: 18, backgroundColor: '#F3F6F7' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { width: '42%', height: 18 },
  listRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#E7EDF0' },
  amountSmall: { width: 58, height: 14 },
});
