import { useState } from 'react'
import { Link as RouterLink, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import FormControlLabel from '@mui/material/FormControlLabel'
import Link from '@mui/material/Link'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import AuthLayout from '../shared/components/AuthLayout.jsx'
import PasswordField from '../shared/components/PasswordField.jsx'
import RoleSelector from '../shared/components/RoleSelector.jsx'
import { useAuth } from '../shared/auth/useAuth.jsx'
import { dashboardPath } from '../shared/auth/paths.jsx'
import { useForm } from '../shared/hooks/useForm.jsx'
import { validateEmail, validateRequired } from '../shared/utils/validators.jsx'

const validate = (v) => ({
  email: validateEmail(v.email),
  password: validateRequired(v.password, 'Ingresa tu contraseña'),
})

export const Login = () => {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const state = useLocation().state ?? {}
  const [loginError, setLoginError] = useState('')
  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm(
    { role: state.role ?? 'cliente', email: state.email ?? '', password: '', remember: false },
    validate,
  )

  if (user) return <Navigate to={dashboardPath(user.role)} replace />

    const onValid = async (data) => {
    const result = await login(data)
    if (result.ok) return navigate(dashboardPath(result.user.role), { replace: true })
    // Sin cuenta: se envía al registro con los datos ya escritos.
    if (result.code === 'not_found') {
      return navigate('/register', { state: { email: data.email, role: data.role, notFound: true } })
    }
    setLoginError(result.error)
  }

  return (
    <AuthLayout
      title="Iniciar sesión"
      subtitle="Elige tu tipo de cuenta e ingresa tus datos."
      footer={
        <>
          <Typography variant="body2">
            ¿No tienes cuenta?{' '}
            <Link component={RouterLink} to="/register" underline="always">
              Regístrate
            </Link>
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Demo cliente: cliente@dulceantojo.com / Cliente123
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Demo admin: admin@dulceantojo.com / Admin123
          </Typography>
        </>
      }
    >
      <Box component="form" noValidate onSubmit={handleSubmit(onValid)} sx={{ display: 'grid', gap: 2 }}>
        {state.registered && <Alert severity="success">Cuenta creada. Ahora inicia sesión.</Alert>}
        {loginError && <Alert severity="error">{loginError}</Alert>}
        <RoleSelector value={values.role} onChange={handleChange} />
        <TextField
          label="Correo electrónico"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={Boolean(errors.email)}
          helperText={errors.email}
          fullWidth
          required
        />
        <PasswordField
          label="Contraseña"
          name="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.password}
          required
        />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <FormControlLabel
            control={<Checkbox name="remember" checked={values.remember} onChange={handleChange} />}
            label="Recordarme"
          />
          <Link component={RouterLink} to="/recover" variant="body2" underline="always">
            ¿Olvidaste tu contraseña?
          </Link>
        </Box>
        <Button type="submit" variant="contained" size="large" fullWidth>
          Entrar
        </Button>
      </Box>
    </AuthLayout>
  )
}
export default Login
