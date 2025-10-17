import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <View style={styles.header}>
        
          <Image 
            source={require('./assets/emsi.png')} 
            style={styles.logo}
          />

        
          <View style={styles.titleBlock}>
            <Text style={styles.title}>CARTE D'ETUDIANT</Text>
            <Text style={styles.year}>2025 - 2026</Text>
          </View>
        </View>

       
        <View style={styles.photoSection}>
          <View style={styles.photoFrame}>
            <Image
              source={require('./assets/femme.png')}
              style={styles.photo}
            />
          </View>
        </View>

        
        <View style={styles.infoSection}>
          <View style={styles.row}>
            <Text style={styles.label}>Nom :</Text>
            <Text style={styles.value}>TAZI</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Prenom :</Text>
            <Text style={styles.value}>KENZA</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Niveau :</Text>
            <Text style={styles.value}>4IIR</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>CIN :</Text>
            <Text style={styles.value}>XXXXXXXX</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Matricule :</Text>
            <Text style={styles.value}>C-2023-000577</Text>
          </View>
        </View>

        
        <Text style={styles.adrress}>
          380 Boulevard Brahim Roudani - Casablanca
        </Text>

        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '90%',
    maxWidth: 360,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e6e6e6',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  titleBlock: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 14,
    marginLeft: 10,
    fontWeight: '700',
    
    color: '#2e7d32',
  },
  year: {
    fontSize: 14,
    marginRight: 25,
    color: '#2e7d32',
    fontWeight: '600',
  },
  logo: {
    width: 175,
    height: 46,
  },
  photoSection: {
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  photoFrame: {
    width: 110,
    height: 110,
    borderRadius: 8,
    borderWidth: 3,
    borderColor: '#2e7d32',
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  infoSection: {
    marginTop: -120,
    marginBottom: 8,
    paddingLeft: 5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    width: 90,
  },
  value: {
    fontSize: 14,
    color: '#000',
  },
  adrress: {
    fontSize: 13,
    color: '#2e7d32',
    fontWeight: '700',
    marginTop: 10,
    textAlign: 'center',
  },
});


