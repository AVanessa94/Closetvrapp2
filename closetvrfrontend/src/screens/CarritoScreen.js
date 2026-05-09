// src/screens/CarritoScreen.js
import { useEffect, useState }                              from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import { getCarrito }  from '../api/client'
import { colors, spacing } from '../theme'

export default function CarritoScreen({ navigation }) {
  const [items,   setItems]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCarrito()
      .then(({ data }) => setItems(data.carrito || []))
      .finally(() => setLoading(false))
  }, [])

  return (
    <View style={s.pagina}>

      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.volver}>← Volver</Text>
        </TouchableOpacity>
        <Text style={s.logo}>Mi <Text style={s.logoEm}>Carrito</Text></Text>
      </View>

      {loading ? (
        <View style={s.centro}>
          <Text style={s.muted}>Cargando...</Text>
        </View>
      ) : items.length === 0 ? (
        <View style={s.centro}>
          <Text style={s.emptyEmoji}>🛍</Text>
          <Text style={s.emptyTitulo}>Carrito vacío</Text>
          <Text style={s.muted}>Agrega prendas desde la colección</Text>
        </View>
      ) : (
        <FlatList
          data={items}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={s.lista}
          renderItem={({ item }) => (
            <View style={s.item}>
              <View style={s.itemThumb}>
                <Text style={{ fontSize: 28 }}>👗</Text>
              </View>
              <View style={s.itemInfo}>
                <Text style={s.itemNombre}>{item.nombre}</Text>
                <View style={s.cantidadBadge}>
                  <Text style={s.cantidadTexto}>Cantidad: </Text>
                  <Text style={s.cantidadNum}>{item.cantidad}</Text>
                </View>
              </View>
            </View>
          )}
        />
      )}
    </View>
  )
}

const s = StyleSheet.create({
  pagina: {
    flex: 1,
    backgroundColor: colors.fondo,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.lg,
    paddingTop: 56,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.borde,
  },
  volver: {
    color: colors.dorado,
    fontSize: 14,
  },
  logo: {
    fontSize: 22,
    color: colors.papel,
    fontStyle: 'italic',
  },
  logoEm: {
    color: colors.dorado,
  },
  centro: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: spacing.sm,
    opacity: 0.3,
  },
  emptyTitulo: {
    fontSize: 18,
    color: colors.muted,
    fontStyle: 'italic',
  },
  muted: {
    color: colors.muted,
    fontSize: 13,
  },
  lista: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  item: {
    backgroundColor: colors.superficie,
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  itemThumb: {
    width: 56,
    height: 72,
    backgroundColor: colors.superficie2,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
    gap: 6,
  },
  itemNombre: {
    fontSize: 16,
    color: colors.papel,
    fontStyle: 'italic',
  },
  cantidadBadge: {
    flexDirection: 'row',
    backgroundColor: colors.superficie2,
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 8,
    alignSelf: 'flex-start',
  },
  cantidadTexto: {
    fontSize: 12,
    color: colors.muted,
  },
  cantidadNum: {
    fontSize: 12,
    color: colors.dorado,
    fontWeight: '600',
  },
})