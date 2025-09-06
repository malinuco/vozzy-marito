import React, { useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, StatusBar, Platform } from 'react-native';
import Formulario from './src/Formulario';
import VozzyMain from './src/VozzyMain';

export default function App() {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#121212" />
      
      {!isLoggedIn ? (
        <Formulario onLogin={handleLogin} />
      ) : (
        <VozzyMain user={user} onLogout={handleLogout} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
});

