import { Link as RouterLink } from 'react-router-dom'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import CookieIcon from '@mui/icons-material/Cookie'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import Footer from './Footer.jsx'

const benefits = ['Pedidos en pocos clics', 'Seguimiento de tus entregas', 'Puntos dulces en cada compra']

export const AuthLayout = ({ title, subtitle, children, footer }) => (
  <Box sx={{ minHeight: '100svh', display: 'flex', flexDirection: 'column' }}>
    {/* React 19 mueve estas etiquetas al <head> */}
    <title>{`${title} | Dulce Antojo`}</title>
    <meta name="description" content={subtitle} />
    <meta name="robots" content="noindex" />

    <Box component="main" sx={{ flexGrow: 1, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
      <Box
        aria-hidden="true"
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 3,
          p: 8,
          color: '#FFFFFF',
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(145deg, #C2255C 0%, #9C1A47 100%)',
        }}
      >
        <Box sx={{ position: 'absolute', top: -80, right: -80, width: 260, height: 260, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.1)' }} />
        <Box sx={{ position: 'absolute', bottom: -60, left: -60, width: 200, height: 200, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.08)' }} />
        <CookieIcon sx={{ fontSize: 56 }} />
        <Typography variant="h3" component="p" sx={{ fontWeight: 700, lineHeight: 1.15 }}>
          Endulza tu día con Dulce Antojo
        </Typography>
        <Typography sx={{ maxWidth: 380, opacity: 0.95 }}>
          Dulcería artesanal con ingredientes de calidad, hecha cada mañana y entregada en tu puerta.
        </Typography>
        <Box sx={{ display: 'grid', gap: 1.5 }}>
          {benefits.map((text) => (
            <Box key={text} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <CheckCircleIcon sx={{ color: '#FFE3EC' }} />
              <Typography>{text}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ display: 'grid', placeItems: 'center', py: 5, px: 2 }}>
        <Container maxWidth="xs">
          <Box
            component={RouterLink}
            to="/"
            aria-label="Dulce Antojo, ir al inicio"
            sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 3, color: 'primary.main', textDecoration: 'none' }}
          >
            <CookieIcon />
            <Typography variant="h6" component="span" sx={{ color: 'text.primary' }}>
              Dulce Antojo
            </Typography>
          </Box>

          <Paper variant="outlined" sx={{ p: { xs: 3, sm: 4 } }}>
            <Typography variant="h5" component="h1" gutterBottom>
              {title}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              {subtitle}
            </Typography>
            {children}
          </Paper>

          <Box sx={{ mt: 3, textAlign: 'center' }}>{footer}</Box>
        </Container>
      </Box>
    </Box>

    <Footer compact />
  </Box>
)
export default AuthLayout
