import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import HomeScreen from './screen/HomeScreen';
import LibraryScreen from './screen/LibraryScreen';
import ProfileScreen from './screen/ProfileScreen';
import BotonNaveg from './components/BotonNaveg';
import PlayerBar from './components/PlayerBar';
import { musicData } from './data/musicData';

export default function VozzyMain({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('home');
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen 
                 onSongSelect={setCurrentSong} 
                 onPlayPause={setIsPlaying} 
               />;
      case 'search':
        return <SearchScreen 
                 onSongSelect={setCurrentSong} 
                 onPlayPause={setIsPlaying} 
               />;
      case 'library':
        return <LibraryScreen 
                 onSongSelect={setCurrentSong} 
                 onPlayPause={setIsPlaying} 
               />;
      case 'profile':
        return <ProfileScreen user={user} onLogout={onLogout} />;
      default:
        return <HomeScreen 
                 onSongSelect={setCurrentSong} 
                 onPlayPause={setIsPlaying} 
               />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {renderScreen()}
      </View>
      
      {currentSong && (
        <PlayerBar 
          song={currentSong} 
          isPlaying={isPlaying} 
          onPlayPause={setIsPlaying}
        />
      )}
      
      <BotonNaveg activeTab={activeTab} onTabChange={setActiveTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  content: {
    flex: 1,
    marginBottom: 60, // Espacio para el reproductor y navegación
  },
});