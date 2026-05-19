import React, { useState } from 'react';
import {
  StyleSheet
} from 'react-native';

import MainForm from '@/components/customs/form/main-form';

const data = [
  { id: '1', title: 'ស្កេន QR Code' },
  { id: '2', title: 'Gallery' },
  { id: '3', title: 'Settings' },
];

const HomeScreen = () => {
  const [isGrid, setIsGrid] = useState(false);


  return <MainForm />

};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBlockEnd : 8,
  },

  headerTitle: {
    fontSize : 18,
    color: '#111',
  },

  toggleBtn: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#4F46E5',

    justifyContent: 'center',
    alignItems: 'center',
  },

  listContainer: {
    // backgroundColor : "red"
  },

  columnWrapper: {
    justifyContent: 'space-between',
  },

  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 18,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },

  gridCard: {
    width: '49%',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },

  cardText: {
    fontSize: 18,
    color: '#222',
  },
});
