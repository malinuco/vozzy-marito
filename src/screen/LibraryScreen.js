import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet, Modal, Dimensions } from 'react-native';
import { musicData } from '../data/musicData';

const { width } = Dimensions.get('window');

const LibraryScreen = ({ onSongSelect, onPlayPause }) => {
  const [activeTab, setActiveTab] = useState('playlists');
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [playlistModalVisible, setPlaylistModalVisible] = useState(false);
  
  // Datos de ejemplo para la biblioteca
  const userPlaylists = [
    {
      id: 1,
      title: 'Mis Favoritas',
      image: 'https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop',
      songs: 15,
      description: 'Tus canciones favoritas de todos los tiempos',
      songsList: musicData.slice(0, 3)
    },
    {
      id: 2,
      title: 'Para Estudiar',
      image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=400&fit=crop',
      songs: 20,
      description: 'Música tranquila para concentrarte',
      songsList: musicData.slice(2, 5)
    },
    {
      id: 3,
      title: 'Viaje en Carro',
      image: 'https://images.unsplash.com/photo-1542744095-fcf48d80b0fd?w=400&h=400&fit=crop',
      songs: 25,
      description: 'Las mejores canciones para carretera',
      songsList: musicData.slice(4, 7)
    },
  ];

  const favoriteSongs = musicData.slice(0, 5);
  const recentlyPlayed = musicData.slice(2, 7);

  const handleSongPress = (song) => {
    onSongSelect(song);
    onPlayPause(true);
  };

  const handlePlaylistPress = (playlist) => {
    setSelectedPlaylist(playlist);
    setPlaylistModalVisible(true);
  };

  const renderPlaylistSongs = () => {
    if (!selectedPlaylist) return null;

    return (
      <View>
        <View style={styles.playlistHeader}>
          <Image source={{ uri: selectedPlaylist.image }} style={styles.playlistHeaderImage} />
          <View style={styles.playlistHeaderInfo}>
            <Text style={styles.playlistHeaderTitle}>{selectedPlaylist.title}</Text>
            <Text style={styles.playlistHeaderDescription}>{selectedPlaylist.description}</Text>
            <Text style={styles.playlistHeaderSongs}>{selectedPlaylist.songs} canciones</Text>
          </View>
        </View>

        <Text style={styles.songsListTitle}>Canciones en esta playlist</Text>
        
        {selectedPlaylist.songsList.map(song => (
          <Pressable
            key={song.id}
            style={styles.songItem}
            onPress={() => {
              handleSongPress(song);
              setPlaylistModalVisible(false);
            }}
          >
            <Image source={{ uri: song.image }} style={styles.songImage} />
            <View style={styles.songInfo}>
              <Text style={styles.songTitle}>{song.title}</Text>
              <Text style={styles.songArtist}>{song.artist}</Text>
            </View>
            <Text style={styles.songDuration}>{song.duration}</Text>
          </Pressable>
        ))}
      </View>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'playlists':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionDescription}>
              Tus playlists personales creadas y guardadas
            </Text>
            {userPlaylists.map(playlist => (
              <Pressable
                key={playlist.id}
                style={styles.playlistItem}
                onPress={() => handlePlaylistPress(playlist)}
              >
                <Image source={{ uri: playlist.image }} style={styles.playlistImage} />
                <View style={styles.playlistInfo}>
                  <Text style={styles.playlistTitle}>{playlist.title}</Text>
                  <Text style={styles.playlistSongs}>{playlist.songs} canciones</Text>
                </View>
                <Text style={styles.playlistArrow}>›</Text>
              </Pressable>
            ))}
          </View>
        );
      
      case 'favorites':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionDescription}>
              Canciones que has marcado como favoritas
            </Text>
            {favoriteSongs.map(song => (
              <Pressable
                key={song.id}
                style={styles.songItem}
                onPress={() => handleSongPress(song)}
              >
                <Image source={{ uri: song.image }} style={styles.songImage} />
                <View style={styles.songInfo}>
                  <Text style={styles.songTitle}>{song.title}</Text>
                  <Text style={styles.songArtist}>{song.artist}</Text>
                </View>
                <Text style={styles.songDuration}>{song.duration}</Text>
                <Text style={styles.heartIcon}>❤️</Text>
              </Pressable>
            ))}
          </View>
        );
      
      case 'recent':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.sectionDescription}>
              Canciones que has escuchado recientemente
            </Text>
            {recentlyPlayed.map(song => (
              <Pressable
                key={song.id}
                style={styles.songItem}
                onPress={() => handleSongPress(song)}
              >
                <Image source={{ uri: song.image }} style={styles.songImage} />
                <View style={styles.songInfo}>
                  <Text style={styles.songTitle}>{song.title}</Text>
                  <Text style={styles.songArtist}>{song.artist}</Text>
                </View>
                <Text style={styles.songDuration}>{song.duration}</Text>
                <Text style={styles.recentIcon}>🕒</Text>
              </Pressable>
            ))}
          </View>
        );
      
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tu Biblioteca</Text>
      </View>
      
      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, activeTab === 'playlists' && styles.activeTab]}
          onPress={() => setActiveTab('playlists')}
        >
          <Text style={[styles.tabText, activeTab === 'playlists' && styles.activeTabText]}>
            Playlists
          </Text>
        </Pressable>
        
        <Pressable
          style={[styles.tab, activeTab === 'favorites' && styles.activeTab]}
          onPress={() => setActiveTab('favorites')}
        >
          <Text style={[styles.tabText, activeTab === 'favorites' && styles.activeTabText]}>
            Favoritas
          </Text>
        </Pressable>
        
        <Pressable
          style={[styles.tab, activeTab === 'recent' && styles.activeTab]}
          onPress={() => setActiveTab('recent')}
        >
          <Text style={[styles.tabText, activeTab === 'recent' && styles.activeTabText]}>
            Recientes
          </Text>
        </Pressable>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderContent()}
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={false}
        visible={playlistModalVisible}
        onRequestClose={() => setPlaylistModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Pressable 
              style={styles.backButton}
              onPress={() => setPlaylistModalVisible(false)}
            >
              <Text style={styles.backButtonText}>← Volver</Text>
            </Pressable>
            <Text style={styles.modalTitle}>Playlist</Text>
          </View>
          
          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {renderPlaylistSongs()}
          </ScrollView>

          <Pressable 
            style={styles.playButton}
            onPress={() => {
              if (selectedPlaylist && selectedPlaylist.songsList.length > 0) {
                handleSongPress(selectedPlaylist.songsList[0]);
                setPlaylistModalVisible(false);
              }
            }}
          >
            <Text style={styles.playButtonText}>Reproducir playlist</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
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
  },
  tabs: {
    flexDirection: 'row',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
    paddingHorizontal: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#1DB954',
  },
  tabText: {
    color: '#b3b3b3',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#1DB954',
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  tabContent: {
    paddingBottom: 20,
  },
  sectionDescription: {
    color: '#b3b3b3',
    marginBottom: 16,
    fontSize: 14,
  },
  playlistItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 12,
  },
  playlistImage: {
    width: 60,
    height: 60,
    borderRadius: 6,
    marginRight: 12,
  },
  playlistInfo: {
    flex: 1,
  },
  playlistTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  playlistSongs: {
    color: '#b3b3b3',
    fontSize: 14,
  },
  playlistArrow: {
    color: '#b3b3b3',
    fontSize: 24,
    fontWeight: 'bold',
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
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
  },
  songArtist: {
    color: '#b3b3b3',
    fontSize: 14,
  },
  songDuration: {
    color: '#b3b3b3',
    fontSize: 14,
    marginRight: 10,
  },
  heartIcon: {
    fontSize: 16,
  },
  recentIcon: {
    fontSize: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#121212',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#1a1a1a',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    marginRight: 16,
  },
  backButtonText: {
    color: '#1DB954',
    fontSize: 16,
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  playlistHeader: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  playlistHeaderImage: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginRight: 16,
  },
  playlistHeaderInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  playlistHeaderTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  playlistHeaderDescription: {
    color: '#b3b3b3',
    fontSize: 14,
    marginBottom: 8,
  },
  playlistHeaderSongs: {
    color: '#1DB954',
    fontSize: 14,
  },
  songsListTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  playButton: {
    backgroundColor: '#1DB954',
    margin: 20,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  playButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LibraryScreen;