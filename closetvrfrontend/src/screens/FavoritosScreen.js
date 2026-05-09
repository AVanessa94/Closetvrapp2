// src/screens/FavoritosScreen.js
import { useEffect, useState }                              from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import AsyncStorage  from '@react-native-async-storage/async-storage'
import { getPrendas, getFavoritos } from '../api/client'
import PrendaCard    from '../components/PrendaCard'
import { colors, spacing } from '../theme'

export default function FavoritosScreen({ navigation }) {
  const [favoritas, setFavoritas] = useState([])
  const [loading,   setLoading]   = useState(true)

  useEffect(() => {
    cargarFavoritos()
  }, [])

  async function cargarFavoritos() {
    const userId = await AsyncStorage.getItem('userId')
    try {
      const [resPrendas, resFavs] = await Promise.all([
        getPrendas(),
        getFavoritos(userId),
      ])
      const prendas = resPrendas.data.prendas || []
      if (Array.isArray(resFavs.data)) {
        const ids = new Set(resFavs.data.map(f => f.id_prenda))
        setFavoritas(prendas.filter(p => ids.has(p.id)))
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={s.pagina}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.volver}>← Volver</Text>
        </TouchableOpacity>
        <Text style={s.logo}>Mis <Text style={s.logoEm}>Favoritos</Text></Text>
      </View>

      {loading ? (
        <View style={s.centro}>
          <Text style={s.muted}>Cargando...</Text>
        </View>
      ) : favoritas.length === 0 ? (
        <View style={s.centro}>
          <Text style={{ fontSize: 48, opacity: 0.3 }}>♡</Text>
          <Text style={s.emptyTitulo}>Sin favoritos aún</Text>
          <Text style={s.muted}>Dale ♥ a las prendas que te gusten</Text>
        </View>
      ) : (
        <FlatList
          data={favoritas}
          keyExtractor={(item) => String(item.id)}
          numColumns={2}
          columnWrapperStyle={{ gap: spacing.md }}
          contentContainerStyle={s.lista}
          renderItem={({ item }) => (
            <View style={{ flex: 1 }}>
              <PrendaCard prenda={item} esFavorito={true} onCarrito={() => {}} onFavorito={() => {}} />
            </View>
          )}
        />
      )}
    </View>
  )
}

const s = StyleSheet.create({
  pagina: { flex: 1, backgroundColor: colors.fondo },
  header: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.lg,
    paddingHorizontal: spacing.lg, paddingTop: 56, paddingBottom: spacing.md,
    borderBottomWidth: 1, borderBottomColor: colors.borde,
  },
  volver: { color: colors.dorado, fontSize: 14 },
  logo: { fontSize: 22, color: colors.papel, fontStyle: 'italic' },
  logoEm: { color: colors.dorado },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: spacing.sm },
  emptyTitulo: { fontSize: 18, color: colors.muted, fontStyle: 'italic' },
  muted: { color: colors.muted, fontSize: 13 },
  lista: { padding: spacing.md, paddingBottom: spacing.xl },
})