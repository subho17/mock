import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

type CategoryIconKey = 'Body Systems' | 'Medical Conditions' | 'Diagnostics';
const placeholder = require('../assets/images/react-logo.png');
const icons: Record<CategoryIconKey, any> = {
  'Body Systems': placeholder,
  'Medical Conditions': placeholder,
  'Diagnostics': placeholder,
};

type Props = {
  title: string;
  episodes: number | string;
  updated: string;
  items: string[];
  icon: CategoryIconKey;
};

const EpisodeCategoryCard = ({ title, episodes, updated, items, icon }: Props) => (
  <View style={styles.card}>
    <Image source={icons[icon]} style={styles.icon} />
    <View style={{ flex: 1 }}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>
        {episodes} Episodes ・ Updated {updated}
      </Text>
      {items.map((item, idx) => (
        <Text key={idx} style={styles.itemText}>• {item}</Text>
      ))}
    </View>
  </View>
);

export default EpisodeCategoryCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F6F8FB',
    borderRadius: 16,
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  icon: {
    width: 48,
    height: 48,
    marginRight: 12,
  },
  title: {
    fontWeight: '700',
    fontSize: 17,
    color: '#1A2137',
    marginBottom: 3,
  },
  subtitle: {
    color: '#6C757D',
    fontSize: 13,
    marginBottom: 6,
  },
  itemText: {
    fontSize: 14,
    color: '#3C4048',
    marginBottom: 2,
  },
});
