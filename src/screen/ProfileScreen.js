import React, { useState } from 'react';
import { View, Text, Pressable, Image, ScrollView, StyleSheet, Modal, Alert } from 'react-native';

const ProfileScreen = ({ user, onLogout }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [audioQuality, setAudioQuality] = useState('Alta (320 kbps)');

  const userStats = {
    playlists: 12,
    followers: 345,
    following: 87,
    likedSongs: 156,
  };

  const showAccountInfo = () => {
    setModalContent(
      <View>
        <Text style={styles.modalTitle}>Información de Cuenta</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Nombre de usuario:</Text>
          <Text style={styles.infoValue}>{user.username}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Correo electrónico:</Text>
          <Text style={styles.infoValue}>{user.email}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Miembro desde:</Text>
          <Text style={styles.infoValue}>15 Marzo 2024</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Plan actual:</Text>
          <Text style={[styles.infoValue, {color: '#1DB954'}]}>Premium</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Fecha de renovación:</Text>
          <Text style={styles.infoValue}>15 de cada mes</Text>
        </View>
        <Pressable 
          style={styles.modalButton}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.modalButtonText}>Cerrar</Text>
        </Pressable>
      </View>
    );
    setModalVisible(true);
  };

  const showPrivacyInfo = () => {
    setModalContent(
      <View>
        <Text style={styles.modalTitle}>Configuración de Privacidad</Text>
        
        <View style={styles.privacyOption}>
          <Text style={styles.privacyLabel}>Perfil público</Text>
          <Text style={styles.privacyStatus}>Activado</Text>
        </View>
        
        <View style={styles.privacyOption}>
          <Text style={styles.privacyLabel}>Mostrar actividad de escucha</Text>
          <Text style={styles.privacyStatus}>Solo seguidores</Text>
        </View>
        
        <View style={styles.privacyOption}>
          <Text style={styles.privacyLabel}>Permitir mensajes privados</Text>
          <Text style={styles.privacyStatus}>De cualquier usuario</Text>
        </View>
        
        <View style={styles.privacyOption}>
          <Text style={styles.privacyLabel}>Compartir datos para recomendaciones</Text>
          <Text style={styles.privacyStatus}>Activado</Text>
        </View>
        
        <View style={styles.privacyOption}>
          <Text style={styles.privacyLabel}>Cuenta verificada</Text>
          <Text style={[styles.privacyStatus, {color: '#1DB954'}]}>Verificada ✓</Text>
        </View>

        <Text style={styles.privacyNote}>
          Tus datos están protegidos bajo nuestra política de privacidad. 
          Puedes actualizar estas configuraciones en cualquier momento.
        </Text>

        <Pressable 
          style={styles.modalButton}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.modalButtonText}>Cerrar</Text>
        </Pressable>
      </View>
    );
    setModalVisible(true);
  };

  const showNotifications = () => {
    const notifications = [
      {
        id: 1,
        title: 'Nuevo álbum disponible',
        message: 'Tu artista favorito "Coldplay" ha lanzado nuevo material',
        time: 'Hace 2 horas',
        read: false
      },
      {
        id: 2,
        title: 'Playlist actualizada',
        message: '"Top Hits 2024" se ha actualizado con nuevas canciones',
        time: 'Ayer',
        read: true
      },
      {
        id: 3,
        title: 'Concierto próximo',
        message: 'Recordatorio: Concierto de Ed Sheeran en 2 semanas',
        time: 'Hace 3 días',
        read: true
      },
      {
        id: 4,
        title: 'Suscripción Premium',
        message: 'Tu suscripción se renovará automáticamente en 5 días',
        time: 'Hace 5 días',
        read: true
      }
    ];

    setModalContent(
      <View>
        <Text style={styles.modalTitle}>Notificaciones</Text>
        
        {notifications.map(notification => (
          <View key={notification.id} style={[
            styles.notificationItem,
            !notification.read && styles.unreadNotification
          ]}>
            <Text style={styles.notificationTitle}>{notification.title}</Text>
            <Text style={styles.notificationMessage}>{notification.message}</Text>
            <Text style={styles.notificationTime}>{notification.time}</Text>
          </View>
        ))}

        <Pressable 
          style={styles.modalButton}
          onPress={() => {
            setModalVisible(false);
            Alert.alert('Éxito', 'Todas las notificaciones marcadas como leídas');
          }}
        >
          <Text style={styles.modalButtonText}>Marcar todas como leídas</Text>
        </Pressable>

        <Pressable 
          style={[styles.modalButton, {backgroundColor: '#333'}]}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.modalButtonText}>Cerrar</Text>
        </Pressable>
      </View>
    );
    setModalVisible(true);
  };

  const showAudioQuality = () => {
    const qualityOptions = [
      { label: 'Baja (96 kbps)', value: 'low' },
      { label: 'Normal (160 kbps)', value: 'normal' },
      { label: 'Alta (320 kbps)', value: 'high' },
      { label: 'Ultra HD (FLAC)', value: 'ultra' }
    ];

    setModalContent(
      <View>
        <Text style={styles.modalTitle}>Calidad de Audio</Text>
        <Text style={styles.qualityDescription}>
          Selecciona la calidad de streaming para tu música. 
          Calidades más altas consumen más datos.
        </Text>

        <Text style={styles.currentQuality}>
          Calidad actual: <Text style={{color: '#1DB954'}}>{audioQuality}</Text>
        </Text>

        {qualityOptions.map(option => (
          <Pressable
            key={option.value}
            style={[
              styles.qualityOption,
              audioQuality === option.label && styles.selectedQuality
            ]}
            onPress={() => {
              setAudioQuality(option.label);
              Alert.alert('Calidad actualizada', `Calidad establecida en: ${option.label}`);
            }}
          >
            <Text style={[
              styles.qualityText,
              audioQuality === option.label && styles.selectedQualityText
            ]}>
              {option.label}
            </Text>
            {audioQuality === option.label && (
              <Text style={styles.selectedIcon}>✓</Text>
            )}
          </Pressable>
        ))}

        <Text style={styles.qualityNote}>
          💡 Recomendación: Usa "Alta (320 kbps)" para la mejor experiencia de audio
        </Text>

        <Pressable 
          style={styles.modalButton}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.modalButtonText}>Aplicar y cerrar</Text>
        </Pressable>
      </View>
    );
    setModalVisible(true);
  };

  const showTerms = () => {
    setModalContent(
      <View>
        <Text style={styles.modalTitle}>Términos y Condiciones</Text>
        <ScrollView style={styles.termsScroll}>
          <Text style={styles.termsText}>
            Última actualización: 15 de Marzo de 2024{'\n\n'}

            <Text style={styles.termsSection}>1. ACEPTACIÓN DE TÉRMINOS</Text>
            Al utilizar Vozzy, aceptas cumplir con estos términos y condiciones.{'\n\n'}

            <Text style={styles.termsSection}>2. SUSCRIPCIÓN PREMIUM</Text>
            • Acceso ilimitado a todo el catálogo{'\n'}
            • Descarga de canciones para modo offline{'\n'}
            • Audio de alta calidad (320 kbps){'\n'}
            • Sin anuncios{'\n\n'}

            <Text style={styles.termsSection}>3. USO ACEPTABLE</Text>
            No puedes utilizar el servicio para:{'\n'}
            • Distribuir contenido ilegal{'\n'}
            • Reverse engineering de la aplicación{'\n'}
            • Uso comercial no autorizado{'\n\n'}

            <Text style={styles.termsSection}>4. PROPIEDAD INTELECTUAL</Text>
            Todo el contenido musical es propiedad de los respectivos titulares de derechos.{'\n\n'}

            <Text style={styles.termsSection}>5. CANCELACIÓN</Text>
            Puedes cancelar tu suscripción en cualquier momento desde la configuración de tu cuenta.
          </Text>
        </ScrollView>

        <Pressable 
          style={styles.modalButton}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.modalButtonText}>Entendido</Text>
        </Pressable>
      </View>
    );
    setModalVisible(true);
  };

  const showPrivacyPolicy = () => {
    setModalContent(
      <View>
        <Text style={styles.modalTitle}>Política de Privacidad</Text>
        <ScrollView style={styles.termsScroll}>
          <Text style={styles.termsText}>
            En Vozzy valoramos tu privacidad.{'\n\n'}

            <Text style={styles.termsSection}>DATOS QUE RECOPILAMOS</Text>
            • Información de cuenta (email, nombre){'\n'}
            • Preferencias musicales y hábitos de escucha{'\n'}
            • Datos de dispositivo y uso de la app{'\n\n'}

            <Text style={styles.termsSection}>CÓMO USAMOS TUS DATOS</Text>
            • Personalizar recomendaciones musicales{'\n'}
            • Mejorar nuestro servicio{'\n'}
            • Comunicaciones sobre tu cuenta{'\n\n'}

            <Text style={styles.termsSection}>COMPARTIR DATOS</Text>
            No vendemos tus datos personales. Solo compartimos información:{'\n'}
            • Con proveedores de servicios esenciales{'\n'}
            • Cuando es requerido por ley{'\n'}
            • Con tu consentimiento explícito{'\n\n'}

            <Text style={styles.termsSection}>TUS DERECHOS</Text>
            Puedes solicitar acceso, corrección o eliminación de tus datos personales en cualquier momento.
          </Text>
        </ScrollView>

        <Pressable 
          style={styles.modalButton}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.modalButtonText}>Entendido</Text>
        </Pressable>
      </View>
    );
    setModalVisible(true);
  };

  const showSupport = () => {
    setModalContent(
      <View>
        <Text style={styles.modalTitle}>Soporte y Ayuda</Text>
        
        <Text style={styles.supportText}>
          ¿Necesitas ayuda? Estamos aquí para asistirte.
        </Text>

        <View style={styles.supportOption}>
          <Text style={styles.supportTitle}>📧 Email de soporte</Text>
          <Text style={styles.supportDetail}>soporte@vozzy.com</Text>
        </View>

        <View style={styles.supportOption}>
          <Text style={styles.supportTitle}>🕒 Horario de atención</Text>
          <Text style={styles.supportDetail}>Lunes a Viernes: 9:00 - 18:00</Text>
        </View>

        <View style={styles.supportOption}>
          <Text style={styles.supportTitle}>📱 Chat en vivo</Text>
          <Text style={styles.supportDetail}>Disponible 24/7 en la app</Text>
        </View>

        <View style={styles.supportOption}>
          <Text style={styles.supportTitle}>❓ Preguntas frecuentes</Text>
          <Text style={styles.supportDetail}>Consulta nuestra base de conocimientos</Text>
        </View>

        <Pressable 
          style={styles.modalButton}
          onPress={() => {
            setModalVisible(false);
            Alert.alert('Soporte', 'Se ha abierto tu app de email para contactar a soporte');
          }}
        >
          <Text style={styles.modalButtonText}>Contactar soporte</Text>
        </Pressable>

        <Pressable 
          style={[styles.modalButton, {backgroundColor: '#333'}]}
          onPress={() => setModalVisible(false)}
        >
          <Text style={styles.modalButtonText}>Cerrar</Text>
        </Pressable>
      </View>
    );
    setModalVisible(true);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://source.unsplash.com/random/100x100/?person' }} 
          style={styles.profileImage}
        />
        <Text style={styles.username}>{user.username}</Text>
        <Text style={styles.email}>{user.email}</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{userStats.playlists}</Text>
          <Text style={styles.statLabel}>Playlists</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{userStats.followers}</Text>
          <Text style={styles.statLabel}>Seguidores</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{userStats.following}</Text>
          <Text style={styles.statLabel}>Siguiendo</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{userStats.likedSongs}</Text>
          <Text style={styles.statLabel}>Canciones gustadas</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Configuración</Text>
        <Pressable style={styles.optionButton} onPress={showAccountInfo}>
          <Text style={styles.optionText}>Cuenta</Text>
        </Pressable>
        <Pressable style={styles.optionButton} onPress={showPrivacyInfo}>
          <Text style={styles.optionText}>Privacidad</Text>
        </Pressable>
        <Pressable style={styles.optionButton} onPress={showNotifications}>
          <Text style={styles.optionText}>Notificaciones</Text>
        </Pressable>
        <Pressable style={styles.optionButton} onPress={showAudioQuality}>
          <Text style={styles.optionText}>Calidad de audio</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Acerca de</Text>
        <Pressable style={styles.optionButton} onPress={showTerms}>
          <Text style={styles.optionText}>Términos y condiciones</Text>
        </Pressable>
        <Pressable style={styles.optionButton} onPress={showPrivacyPolicy}>
          <Text style={styles.optionText}>Política de privacidad</Text>
        </Pressable>
        <Pressable style={styles.optionButton} onPress={showSupport}>
          <Text style={styles.optionText}>Soporte</Text>
        </Pressable>
      </View>

      <Pressable style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutText}>Cerrar sesión</Text>
      </Pressable>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {modalContent}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    padding: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  username: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    color: '#b3b3b3',
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
    backgroundColor: '#282828',
    borderRadius: 12,
    padding: 20,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    color: '#1DB954',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#b3b3b3',
    fontSize: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    paddingLeft: 8,
  },
  optionButton: {
    backgroundColor: '#282828',
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
  },
  optionText: {
    color: '#ffffff',
    fontSize: 16,
  },
  logoutButton: {
    backgroundColor: '#ff4d4d',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  logoutText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  modalContent: {
    backgroundColor: '#282828',
    padding: 20,
    borderRadius: 12,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButton: {
    backgroundColor: '#1DB954',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  modalButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  infoLabel: {
    color: '#b3b3b3',
    fontSize: 14,
  },
  infoValue: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
  },
  privacyOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  privacyLabel: {
    color: '#ffffff',
    fontSize: 14,
  },
  privacyStatus: {
    color: '#1DB954',
    fontSize: 12,
    fontWeight: '500',
  },
  privacyNote: {
    color: '#b3b3b3',
    fontSize: 12,
    fontStyle: 'italic',
    marginTop: 15,
    textAlign: 'center',
  },
  notificationItem: {
    backgroundColor: '#333',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  unreadNotification: {
    borderLeftWidth: 3,
    borderLeftColor: '#1DB954',
  },
  notificationTitle: {
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  notificationMessage: {
    color: '#b3b3b3',
    fontSize: 14,
    marginBottom: 4,
  },
  notificationTime: {
    color: '#888',
    fontSize: 12,
  },
  qualityDescription: {
    color: '#b3b3b3',
    textAlign: 'center',
    marginBottom: 15,
  },
  currentQuality: {
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '500',
  },
  qualityOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#333',
    borderRadius: 8,
    marginBottom: 8,
  },
  selectedQuality: {
    backgroundColor: '#1DB954',
  },
  qualityText: {
    color: '#ffffff',
  },
  selectedQualityText: {
    fontWeight: 'bold',
  },
  selectedIcon: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  qualityNote: {
    color: '#1DB954',
    textAlign: 'center',
    marginTop: 10,
    fontStyle: 'italic',
  },
  termsScroll: {
    maxHeight: 300,
    marginBottom: 15,
  },
  termsText: {
    color: '#b3b3b3',
    lineHeight: 20,
  },
  termsSection: {
    color: '#ffffff',
    fontWeight: 'bold',
    marginTop: 10,
  },
  supportText: {
    color: '#b3b3b3',
    textAlign: 'center',
    marginBottom: 20,
  },
  supportOption: {
    backgroundColor: '#333',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  supportTitle: {
    color: '#ffffff',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  supportDetail: {
    color: '#b3b3b3',
  },
});

export default ProfileScreen;