import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Audio } from 'expo-av';

// Datos de ejemplo de canciones
const musicData = [
  {
    id: 1,
    title: 'Bohemian Rhapsody',
    artist: 'Queen',
    previewUrl: 'https://cdn.freesound.org/previews/346/346295_5121236-lq.mp3',
    image: 'https://i.ytimg.com/vi/fJ9rUzIMcZQ/maxresdefault.jpg',
  },
  {
    id: 2,
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    previewUrl: 'https://cdn.freesound.org/previews/381/381094_5121236-lq.mp3',
    image: 'https://i.ytimg.com/vi/4NRXx6U8ABQ/maxresdefault.jpg',
  },
  {
    id: 3,
    title: 'Shape of You',
    artist: 'Ed Sheeran',
    previewUrl: 'https://cdn.freesound.org/previews/376/376048_5121236-lq.mp3',
    image: 'https://i.ytimg.com/vi/JGwWNGJdvx8/maxresdefault.jpg',
  },
  {
    id: 4,
    title: 'Bad Guy',
    artist: 'Billie Eilish',
    previewUrl: 'https://cdn.freesound.org/previews/412/412089_5121236-lq.mp3',
    image: 'https://i.ytimg.com/vi/DyDfgMOUjCI/maxresdefault.jpg',
  },
  {
    id: 5,
    title: 'Uptown Funk',
    artist: 'Mark Ronson ft. Bruno Mars',
    previewUrl: 'https://cdn.freesound.org/previews/415/415209_5121236-lq.mp3',
    image: 'https://i.ytimg.com/vi/OPf0YbXqDm0/maxresdefault.jpg',
  },
];

export default function VozzyPlayer({ user, onLogout }) {
  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animación de entrada
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  async function playSound(song) {
    if (sound) {
      await sound.unloadAsync();
    }

    if (currentSong && currentSong.id === song.id && isPlaying) {
      // Si ya está reproduciendo la misma canción, pausarla
      await sound.pauseAsync();
      setIsPlaying(false);
      return;
    }

    const { sound: newSound } = await Audio.Sound.createAsync(
      { uri: song.previewUrl },
      { shouldPlay: true }
    );

    setSound(newSound);
    setCurrentSong(song);
    setIsPlaying(true);

    newSound.setOnPlaybackStatusUpdate((status) => {
      if (status.didJustFinish) {
        setIsPlaying(false);
      }
    });
  }

  async function stopSound() {
    if (sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setIsPlaying(false);
      setCurrentSong(null);
    }
  }

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Hola, {user.username}</Text>
        <Pressable onPress={onLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Cerrar sesión</Text>
        </Pressable>
      </View>

      <ScrollView style={styles.scrollView}>
        <Text style={styles.sectionTitle}>Canciones populares</Text>
        
        {musicData.map((song) => (
          <TouchableOpacity
            key={song.id}
            style={[
              styles.songItem,
              currentSong?.id === song.id && styles.activeSongItem
            ]}
            onPress={() => playSound(song)}
          >
            <Image source={{ uri: song.image }} style={styles.songImage} />
            <View style={styles.songInfo}>
              <Text style={styles.songTitle}>{song.title}</Text>
              <Text style={styles.songArtist}>{song.artist}</Text>
            </View>
            <View style={styles.playButton}>
              <Text style={styles.playButtonText}>
                {currentSong?.id === song.id && isPlaying ? '❚❚' : '▶'}
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {currentSong && (
        <View style={styles.playerControls}>
          <Text style={styles.nowPlaying}>Reproduciendo: {currentSong.title}</Text>
          <Pressable onPress={stopSound} style={styles.stopButton}>
            <Text style={styles.stopButtonText}>Detener</Text>
          </Pressable>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#282828',
  },
  greeting: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoutButton: {
    padding: 8,
    backgroundColor: '#1DB954',
    borderRadius: 20,
  },
  logoutText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  scrollView: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#282828',
    borderRadius: 8,
    marginBottom: 12,
    padding: 12,
  },
  activeSongItem: {
    backgroundColor: '#333333',
    borderColor: '#1DB954',
    borderWidth: 1,
  },
  songImage: {
    width: 50,
    height: 50,
    borderRadius: 4,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  songArtist: {
    color: '#b3b3b3',
    fontSize: 14,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1DB954',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  playerControls: {
    padding: 16,
    backgroundColor: '#282828',
    alignItems: 'center',
  },
  nowPlaying: {
    color: '#ffffff',
    fontSize: 16,
    marginBottom: 12,
  },
  stopButton: {
    backgroundColor: '#ff4d4d',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  stopButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
});
