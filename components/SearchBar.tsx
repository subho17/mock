import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const SearchBar = () => (
  <View style={styles.container}>
    <View style={styles.inner}>
      <MaterialIcons name="search" size={20} color="#6b6b6b" style={styles.icon} />
      <TextInput
        style={styles.input}
        placeholder="Search for symptom or condition..."
        placeholderTextColor="#a09e9eff"
      />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
  margin: 8,
  marginBottom: 8,
  paddingHorizontal: 0,
  },
  input: {
    backgroundColor: 'transparent',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 8,
    fontSize: 16,
    color: "#333",
    flex: 1,
  },
  inner: {
    backgroundColor: '#f4f9fcff',
    borderRadius: 20,
  paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  width: '100%',
  },
  icon: {
    marginRight: 8,
  },
});

export default SearchBar;
