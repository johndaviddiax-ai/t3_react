import Box from '@mui/material/Box'
import ToggleButton from '@mui/material/ToggleButton'
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup'
import Typography from '@mui/material/Typography'
import { roles } from '../data/roles.jsx'

// Envía un evento compatible con useForm: { target: { name, value } }.
export const RoleSelector = ({ value, onChange, name = 'role' }) => (
  <Box>
    <Typography id={`${name}-label`} variant="body2" color="text.secondary" sx={{ mb: 1 }}>
      Tipo de cuenta
    </Typography>
    <ToggleButtonGroup
      exclusive
      fullWidth
      color="primary"
      value={value}
      aria-labelledby={`${name}-label`}
      onChange={(_, newValue) => newValue && onChange({ target: { name, value: newValue } })}
    >
      {roles.map(({ value: roleValue, label, Icon }) => (
        <ToggleButton key={roleValue} value={roleValue} sx={{ gap: 1, textTransform: 'none' }}>
          <Icon fontSize="small" />
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  </Box>
)
export default RoleSelector
