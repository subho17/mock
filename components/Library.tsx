import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const Library = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.line}>Library</Text>
      <Text style={styles.line2}>Doctor's approved audio episodes</Text>
    </View>
  )
}

export default Library

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  line: {
    textAlign: 'left',
    fontSize: 30,
    color: '#10363d',
    marginBottom: 4,
    color: '#080b35ff',
  },
  line2: {
    textAlign: 'left',
    fontSize: 18,
    color: '#10363d',
    marginBottom: 4,
  },
})