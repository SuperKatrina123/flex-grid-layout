import React from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';

import MainPage from './components/MainPage';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="transparent" />
      <Text style={styles.pageTitle}>Flex Grid Layout</Text>
      <View style={styles.pageContainer}>
        <MainPage />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    paddingTop: 60,
    backgroundColor: '#d8e4e4',
  },
  pageTitle: {
    fontSize: 30,
    lineHeight: 30,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  pageContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});
