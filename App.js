import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { mockData } from './assets/mockData';
import Card from './components/card';

export default function App() {
  // const data = generateRandomCards(100);
  const data = mockData;

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Flex Grid Layout</Text>
      <ScrollView
        style={styles.pageContainer}
        showsVerticalScrollIndicator={false}
      >
        {data.map(item => (
          <Card
            key={item.id}
            item={item}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d8e4e4',
  },
  pageTitle: {
    paddingTop: 60,
    fontSize: 30,
    lineHeight: 30,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  pageContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#dce8eb',
  },
});
