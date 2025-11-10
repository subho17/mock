import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { IconSymbol } from './ui/icon-symbol';

const chips = ["Categories", "Symptoms", "Duration"];

const ICON_MAP: Record<string, string> = {
  Categories: 'list.bullet',
  Symptoms: 'healing',
  Duration: 'clock.fill',
};

const FilterChips = () => (
  <View style={styles.chipRow}>
    {chips.map(chip => (
      <TouchableOpacity key={chip} style={styles.chip}>
        <View style={styles.chipInner}>
          <IconSymbol name={ICON_MAP[chip] as any} size={14} color="#234574" />
          <Text style={[styles.chipText, { marginLeft: 6 }]}>{chip}</Text>
        </View>
      </TouchableOpacity>
    ))}
  </View>
);

const styles = StyleSheet.create({
  chipRow: {
    flexDirection: 'row',
    marginLeft: 16,
    marginBottom: 12,
  },
  chip: {
    backgroundColor: '#fcfdffff',
    borderRadius: 16,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 10,
  },
  chipText: {
    color: '#0d2341ff',
    fontSize: 10,
    fontWeight: '300',
  },
  chipInner: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default FilterChips;
