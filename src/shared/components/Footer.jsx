import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Divider from '@mui/material/Divider'
import Grid from '@mui/material/Grid'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'
import { Link as RouterLink } from 'react-router-dom'
import CookieIcon from '@mui/icons-material/Cookie'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import ScheduleIcon from '@mui/icons-material/Schedule'
import FavoriteIcon from '@mui/icons-material/Favorite'

const year = new Date().getFullYear()
const light = '#FFE3EC'

const FooterTitle = ({ children }) => (
  <Typography variant="subtitle1" component="h2" sx={{ fontWeight: 700, color: '#FFFFFF', mb: 1.5 }}>
    {children}
  </Typography>
)

const FooterLink = ({ children, ...props }) => (
  <Link {...props} underline="hover" sx={{ color: light, display: 'block', py: 0.5 }}>
    {children}
  </Link>
)

const ContactRow = ({ Icon, children }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: light, py: 0.5 }}>
    <Icon fontSize="small" aria-hidden="true" />
    <Typography variant="body2" component="span">
      {children}
    </Typography>
  </Box>
)

// compact = barra sencilla para login, registro y paneles. Sin compact = footer completo (inicio).
export const Footer = ({ compact = false }) => {
  if (compact) {
    return (
      <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', py: 2.5, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
              flexWrap: 'wrap',
              color: 'text.secondary',
            }}
          >
            <Typography variant="body2">© {year} Dulce Antojo · Dulcería artesanal</Typography>
            <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              Hecho con <FavoriteIcon color="primary" sx={{ fontSize: 16 }} aria-label="cariño" /> y mucho azúcar
            </Typography>
          </Box>
        </Container>
      </Box>
    )
  }

  return (
    <Box component="footer" sx={{ bgcolor: '#3E2723', color: light, pt: { xs: 6, md: 8 }, pb: 3 }}>
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2, color: '#F783AC' }}>
              <CookieIcon />
              <Typography variant="h6" component="p" sx={{ color: '#FFFFFF' }}>
                Dulce Antojo
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ maxWidth: 320 }}>
              Chocolates, galletas y postres artesanales preparados cada mañana. Pide en línea y recíbelos frescos en casa.
            </Typography>
          </Grid>

          <Grid size={{ xs: 6, md: 2 }}>
            <FooterTitle>Explora</FooterTitle>
            <FooterLink href="#categorias">Categorías</FooterLink>
            <FooterLink href="#productos">Productos</FooterLink>
            <FooterLink href="#como-funciona">Cómo funciona</FooterLink>
            <FooterLink href="#nosotros">Nosotros</FooterLink>
          </Grid>

          <Grid size={{ xs: 6, md: 2 }}>
            <FooterTitle>Tu cuenta</FooterTitle>
            <FooterLink component={RouterLink} to="/login">
              Iniciar sesión
            </FooterLink>
            <FooterLink component={RouterLink} to="/register">
              Registrarse
            </FooterLink>
            <FooterLink component={RouterLink} to="/recover">
              Recuperar contraseña
            </FooterLink>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }} id="contacto">
            <FooterTitle>Contacto</FooterTitle>
            <ContactRow Icon={EmailIcon}>hola@dulceantojo.com</ContactRow>
            <ContactRow Icon={PhoneIcon}>+57 300 000 0000</ContactRow>
            <ContactRow Icon={ScheduleIcon}>Lunes a sábado, 8:00 a. m. a 7:00 p. m.</ContactRow>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(255, 227, 236, 0.2)' }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="body2">© {year} Dulce Antojo · Todos los derechos reservados</Typography>
          <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            Hecho con <FavoriteIcon sx={{ fontSize: 16, color: '#F783AC' }} aria-label="cariño" /> y mucho azúcar
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
export default Footer
