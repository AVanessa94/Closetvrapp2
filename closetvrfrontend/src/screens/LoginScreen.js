// src/screens/LoginScreen.js
import { useState }                             from 'react'
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, Alert
} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { login }    from '../api/client'
import { colors, spacing } from '../theme'

import { router } from 'expo-router'
export default function LoginScreen() {
  const [email,    setEmail]    = useState('')
  const [password, setPassword] = useState('')
  const [loading,  setLoading]  = useState(false)

  async function handleLogin() {
    if (!email || !password) {
      Alert.alert('Faltan campos', 'Completa el correo y la contraseña')
      return
    }
    setLoading(true)
    try {
      const { data } = await login(email, password)
      if (data.status === 'ok') {
        await AsyncStorage.setItem('token',    data.token)
        await AsyncStorage.setItem('userId',   String(data.user.id))
        await AsyncStorage.setItem('userName', data.user.nombre)
        router.replace('/prendas')  // replace para que no pueda volver atrás
      } else {
        Alert.alert('Error', data.message || 'Credenciales incorrectas')
      }

    }  catch (e) {
  Alert.alert('Error', e.message || 'Error desconocido')

    } finally {
      setLoading(false)
    }
  }

  return (
    // KeyboardAvoidingView sube el formulario cuando aparece el teclado
    <KeyboardAvoidingView
      style={s.pagina}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={s.encabezado}>
        <Text style={s.logo}>ClosetVR</Text>
        <Text style={s.slogan}>Tu ropa, tu mundo.</Text>
      </View>

      <View style={s.formulario}>
        <Text style={s.titulo}>Bienvenido</Text>
        <Text style={s.subtitulo}>Accede a tu nuevo.</Text>

        <Text style={s.label}>Correo electrónico</Text>
        <TextInput
          style={s.input}
          placeholder="tu@correo.com"
          placeholderTextColor={colors.muted}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={s.label}>Contraseña</Text>
        <TextInput
          style={s.input}
          placeholder="••••••••"
          placeholderTextColor={colors.muted}
          secureTextEntry        // oculta el texto como contraseña
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={[s.boton, loading && s.botonDesactivado]}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={s.botonTexto}>
            {loading ? 'Entrando...' : 'Entrar a ClosetVR'}
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  )
}

// Los estilos van aquí abajo, en el mismo archivo
const s = StyleSheet.create({
  pagina: {
    flex: 1,
    backgroundColor: colors.fondo,
  },
  encabezado: {
    flex: 1,
    backgroundColor: colors.superficie,
    justifyContent: 'flex-end',
    padding: spacing.xl,
  },
  logo: {
    fontSize: 32,
    color: colors.dorado,
    fontStyle: 'italic',
    marginBottom: spacing.sm,
  },
  slogan: {
    fontSize: 28,
    color: colors.papel,
    fontWeight: '300',
    marginBottom: spacing.xl,
  },
  formulario: {
    flex: 1.2,
    padding: spacing.xl,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    color: colors.papel,
    fontStyle: 'italic',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 13,
    color: colors.muted,
    marginBottom: spacing.xl,
  },
  label: {
    fontSize: 11,
    color: colors.muted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 6,
    fontWeight: '500',
  },
  input: {
    backgroundColor: colors.superficie,
    borderWidth: 1,
    borderColor: colors.borde,
    borderRadius: 6,
    color: colors.papel,
    fontSize: 15,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  boton: {
    backgroundColor: colors.dorado,
    borderRadius: 6,
    padding: spacing.md,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  botonDesactivado: {
    opacity: 0.6,
  },
  botonTexto: {
    color: colors.fondo,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
})