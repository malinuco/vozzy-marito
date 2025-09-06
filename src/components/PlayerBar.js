import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

const PlayerBar = ({ song, isPlaying, onPlayPause, onSongSelect }) => {
  if (!song) return null;

  return (
    <View style={styles.container}>
      <Pressable 
        style={styles.songInfoContainer}
        onPress={() => onSongSelect(song)}
      >
        <Image source={{ uri: song.image }} style={styles.songImage} />
        
        <View style={styles.songInfo}>
          <Text style={styles.songTitle} numberOfLines={1}>
            {song.title}
          </Text>
          <Text style={styles.songArtist} numberOfLines={1}>
            {song.artist}
          </Text>
        </View>
      </Pressable>
      
      <Pressable 
        style={styles.playButton}
        onPress={onPlayPause}
      >
        <Text style={styles.playButtonIcon}>
          {isPlaying ? '⏸' : '▶'}
        </Text>
      </Pressable>

      <Pressable 
        style={styles.nextButton}
        onPress={() => console.log('Siguiente canción')}
      >
        <Text style={styles.nextButtonIcon}>⏭</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 70,
    backgroundColor: '#282828',
    borderTopWidth: 1,
    borderTopColor: '#333',
    paddingHorizontal: 16,
    position: 'absolute',
    bottom: 60,
    left: 0,
    right: 0,
  },
  songInfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  songImage: {
    width: 45,
    height: 45,
    borderRadius: 4,
    marginRight: 12,
  },
  songInfo: {
    flex: 1,
  },
  songTitle: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  songArtist: {
    color: '#b3b3b3',
    fontSize: 12,
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1DB954',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  playButtonIcon: {
    fontSize: 16,
    color: '#ffffff',
    marginLeft: 2,
  },
  nextButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333',
  },
  nextButtonIcon: {
    fontSize: 16,
    color: '#ffffff',
  },
});

export default PlayerBar;