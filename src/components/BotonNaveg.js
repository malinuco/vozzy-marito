import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const BotonNaveg = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Inicio', icon: '🏠' },
    { id: 'library', label: 'Biblioteca', icon: '🎵' },
    { id: 'profile', label: 'Perfil', icon: '👤' },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => (
        <Pressable
          key={tab.id}
          style={styles.tab}
          onPress={() => onTabChange(tab.id)}
        >
          <Text style={[styles.icon, activeTab === tab.id && styles.activeIcon]}>
            {tab.icon}
          </Text>
          <Text style={[styles.label, activeTab === tab.id && styles.activeLabel]}>
            {tab.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    height: 60,
    backgroundColor: '#282828',
    borderTopWidth: 1,
    borderTopColor: '#333',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 20,
    color: '#b3b3b3',
    marginBottom: 4,
  },
  label: {
    fontSize: 12,
    color: '#b3b3b3',
  },
  activeIcon: {
    color: '#1DB954',
  },
  activeLabel: {
    color: '#1DB954',
    fontWeight: 'bold',
  },
});

export default BotonNaveg;
