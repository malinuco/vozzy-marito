import React from 'react';
import { View, Text, ScrollView, Image, Pressable, StyleSheet, Dimensions } from 'react-native';
import { musicData } from '../data/musicData';

const { width } = Dimensions.get('window');

const HomeScreen = ({ onSongSelect, onPlayPause }) => {
  const featuredPlaylists = [
    {
      id: 1,
      title: 'Top Hits 2024',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      songs: 25,
    },
    {
      id: 2,
      title: 'Chill Vibes',
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop',
      songs: 20,
    },
    {
      id: 3,
      title: 'Workout Mix',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop',
      songs: 30,
    },
    {
      id: 4,
      title: 'Rock Classics',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop',
      songs: 22,
    },
  ];

  const handleSongPress = (song) => {
    onSongSelect(song);
    onPlayPause(true);
  };

  const handlePlaylistPress = (playlist) => {
    // Navegar a la playlist o mostrar sus canciones
    console.log('Playlist seleccionada:', playlist.title);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Bienvenido a Vozzy</Text>
        <Text style={styles.subtitle}>Tu música, a un toque</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Playlists destacadas</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {featuredPlaylists.map((playlist) => (
            <Pressable 
              key={playlist.id} 
              style={styles.playlistCard}
              onPress={() => handlePlaylistPress(playlist)}
            >
              <Image source={{ uri: playlist.image }} style={styles.playlistImage} />
              <View style={styles.playlistInfo}>
                <Text style={styles.playlistTitle} numberOfLines={1}>{playlist.title}</Text>
                <Text style={styles.playlistSongs}>{playlist.songs} canciones</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recientemente escuchadas</Text>
        {musicData.slice(0, 3).map((song) => (
          <Pressable 
            key={song.id} 
            style={styles.songItem}
            onPress={() => handleSongPress(song)}
          >
            <Image source={{ uri: song.image }} style={styles.songImage} />
            <View style={styles.songInfo}>
              <Text style={styles.songTitle} numberOfLines={1}>{song.title}</Text>
              <Text style={styles.songArtist} numberOfLines={1}>{song.artist}</Text>
            </View>
            <Text style={styles.songDuration}>{song.duration}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nuevos lanzamientos</Text>
        <View style={styles.newReleases}>
          {musicData.slice(3, 7).map((song) => (
            <Pressable 
              key={song.id} 
              style={styles.releaseCard}
              onPress={() => handleSongPress(song)}
            >
              <Image source={{ uri: song.image }} style={styles.releaseImage} />
              <View style={styles.releaseInfo}>
                <Text style={styles.releaseTitle} numberOfLines={1}>{song.title}</Text>
                <Text style={styles.releaseArtist} numberOfLines={1}>{song.artist}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Artistas populares</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.artistCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop' }} 
              style={styles.artistImage} 
            />
            <Text style={styles.artistName}>Queen</Text>
          </View>
          <View style={styles.artistCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=200&h=200&fit=crop' }} 
              style={styles.artistImage} 
            />
            <Text style={styles.artistName}>The Weeknd</Text>
          </View>
          <View style={styles.artistCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop' }} 
              style={styles.artistImage} 
            />
            <Text style={styles.artistName}>Ed Sheeran</Text>
          </View>
        </ScrollView>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    color: '#b3b3b3',
    fontSize: 16,
  },
  section: {
    marginBottom: 25,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  horizontalScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  playlistCard: {
    width: 150,
    marginRight: 16,
  },
  playlistImage: {
    width: 150,
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  playlistInfo: {
    paddingHorizontal: 5,
  },
  playlistTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  playlistSongs: {
    color: '#b3b3b3',
    fontSize: 12,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 12,
  },
  songImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  songArtist: {
    color: '#b3b3b3',
    fontSize: 14,
  },
  songDuration: {
    color: '#b3b3b3',
    fontSize: 14,
  },
  newReleases: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  releaseCard: {
    width: (width - 50) / 2,
    marginBottom: 16,
  },
  releaseImage: {
    width: '100%',
    height: 150,
    borderRadius: 8,
    marginBottom: 8,
  },
  releaseInfo: {
    paddingHorizontal: 5,
  },
  releaseTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  releaseArtist: {
    color: '#b3b3b3',
    fontSize: 12,
  },
  artistCard: {
    alignItems: 'center',
    marginRight: 20,
  },
  artistImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 8,
  },
  artistName: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default HomeScreen;