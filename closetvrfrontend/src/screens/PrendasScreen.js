// src/screens/PrendasScreen.js
import { useEffect, useState }                           from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import AsyncStorage                                       from '@react-native-async-storage/async-storage'
import { getPrendas, agregarCarrito, agregarFavorito, getFavoritos } from '../api/client'
import PrendaCard  from '../components/PrendaCard'
import { colors, spacing } from '../theme'

export default function PrendasScreen({ navigation }) {
  const [prendas, setPrendas] = useState([])
  const [favs,    setFavs]    = useState(new Set())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    cargarDatos()
  }, [])

  async function cargarDatos() {
    const userId = await AsyncStorage.getItem('userId')
    try {
      const [resPrendas, resFavs] = await Promise.all([
        getPrendas(),
        getFavoritos(userId),
      ])
      setPrendas(resPrendas.data.prendas || [])
      if (Array.isArray(resFavs.data)) {
        setFavs(new Set(resFavs.data.map(f => f.id_prenda)))
      }
    } catch {
      Alert.alert('Error', 'No se pudieron cargar las prendas')
    } finally {
      setLoading(false)
    }
  }

  async function handleCarrito(prenda_id) {
    await agregarCarrito(prenda_id)
    Alert.alert('✓', 'Agregado al carrito')
  }

  async function handleFavorito(prenda_id) {
    const userId = await AsyncStorage.getItem('userId')
    const nuevosFavs = new Set(favs)
    if (nuevosFavs.has(prenda_id)) {
      nuevosFavs.delete(prenda_id)
    } else {
      nuevosFavs.add(prenda_id)
      await agregarFavorito(userId, prenda_id)
    }
    setFavs(nuevosFavs)
  }

  async function salir() {
    await AsyncStorage.clear()
    navigation.replace('Login')
  }

  if (loading) {
    return (
      <View style={s.centro}>
        <Text style={s.cargando}>Cargando colección...</Text>
      </View>
    )
  }

  return (
    <View style={s.pagina}>

      {/* Header */}
      <View style={s.header}>
        <Text style={s.logo}>ClosetVR</Text>
        <View style={s.headerBotones}>
          <TouchableOpacity style={s.navBtn} onPress={() => navigation.navigate('Carrito')}>
            <Text style={s.navBtnTexto}>Carrito</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.navBtn} onPress={() => navigation.navigate('Favoritos')}>
            <Text style={s.navBtnTexto}>Favoritos</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={salir}>
            <Text style={s.salirTexto}>Salir</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Encabezado de sección */}
      <View style={s.seccion}>
        <Text style={s.titulo}>Colección <Text style={s.tituloEm}>actual</Text></Text>
        <Text style={s.conteo}>{prendas.length} prendas</Text>
      </View>

      {/* Lista de prendas — dos columnas */}
      <FlatList
        data={prendas}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}                         // muestra 2 columnas
        columnWrapperStyle={s.fila}
        contentContainerStyle={s.lista}
        renderItem={({ item }) => (
          <View style={s.columna}>
            <PrendaCard
              prenda={item}
              esFavorito={favs.has(item.id)}
              onCarrito={() => handleCarrito(item.id)}
              onFavorito={() => handleFavorito(item.id)}
            />
          </View>
        )}
      />
    </View>
  )
}

const s = StyleSheet.create({
  pagina: {
    flex: 1,
    backgroundColor: colors.fondo,
  },
  centro: {
    flex: 1,
    backgroundColor: colors.fondo,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cargando: {
    color: colors.muted,
    fontSize: 16,
    fontStyle: 'italic',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: 56,      // espacio para el notch del celular
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borde,
    backgroundColor: colors.fondo,
  },
  logo: {
    fontSize: 20,
    color: colors.dorado,
    fontStyle: 'italic',
  },
  headerBotones: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  navBtn: {
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: 4,
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  navBtnTexto: {
    color: colors.muted,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  salirTexto: {
    color: colors.error,
    fontSize: 11,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  seccion: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: spacing.md,
    padding: spacing.lg,
    paddingBottom: spacing.sm,
  },
  titulo: {
    fontSize: 22,
    color: colors.papel,
    fontStyle: 'italic',
  },
  tituloEm: {
    color: colors.dorado,
  },
  conteo: {
    fontSize: 11,
    color: colors.muted,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  lista: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  fila: {
    gap: spacing.md,
  },
  columna: {
    flex: 1,
  },
})