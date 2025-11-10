import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import React from 'react';

const Nav = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Healthcast</Text>
      <TouchableOpacity style={styles.avatarContainer} activeOpacity={0.8}>
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop&ixlib=rb-4.0.3&s=placeholder' }}
          style={styles.avatar}
          resizeMode="cover"
        />
      </TouchableOpacity>
    </View>
  );
};

export default Nav;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: 200,
  },
  avatarContainer: {
  width: 42,
  height: 44,
  borderRadius: 22,
  overflow: 'hidden',
  backgroundColor: '#ffffff66',
  alignItems: 'center',
  justifyContent: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});
