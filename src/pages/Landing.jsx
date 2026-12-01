import { Link as RouterLink } from 'react-router-dom'
import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Rating from '@mui/material/Rating'
import Typography from '@mui/material/Typography'
import VerifiedIcon from '@mui/icons-material/Verified'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import FavoriteIcon from '@mui/icons-material/Favorite'
import CakeIcon from '@mui/icons-material/Cake'
import CookieIcon from '@mui/icons-material/Cookie'
import IcecreamIcon from '@mui/icons-material/Icecream'
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard'
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag'
import StarIcon from '@mui/icons-material/Star'
import Appbar from '../shared/components/Appbar.jsx'
import Footer from '../shared/components/Footer.jsx'
import ProductCard from '../shared/components/ProductCard.jsx'
import { candyTones } from '../shared/theme.jsx'
import { categories, products } from '../shared/data/products.jsx'

const features = [
  { title: 'Ingredientes de calidad', text: 'Chocolate real, mantequilla y frutas naturales.', Icon: VerifiedIcon },
  { title: 'Envío rápido', text: 'Entregas el mismo día en tu ciudad.', Icon: LocalShippingIcon },
  { title: 'Hecho con cariño', text: 'Recetas artesanales preparadas cada mañana.', Icon: FavoriteIcon },
]

const heroTiles = [
  { Icon: CakeIcon, tone: 'pink' },
  { Icon: CookieIcon, tone: 'caramel' },
  { Icon: IcecreamIcon, tone: 'mint' },
  { Icon: CardGiftcardIcon, tone: 'lavender' },
]

const stats = [
  { value: '+500', label: 'Clientes felices' },
  { value: '4.9', label: 'Calificación promedio' },
  { value: '100%', label: 'Artesanal' },
  { value: 'Hoy', label: 'Entrega el mismo día' },
]

const steps = [
  { title: 'Elige tus dulces', text: 'Explora las categorías y escoge tus favoritos.', Icon: CookieIcon, tone: 'caramel' },
  { title: 'Haz tu pedido', text: 'Crea tu cuenta y confirma en pocos clics.', Icon: ShoppingBagIcon, tone: 'pink' },
  { title: 'Recíbelos en casa', text: 'Los llevamos frescos hasta tu puerta.', Icon: LocalShippingIcon, tone: 'mint' },
]

const testimonials = [
  { name: 'Laura Gómez', text: 'Los brownies llegaron tibios y deliciosos. Ya es mi antojo de cada viernes.', rating: 5 },
  { name: 'Andrés Ruiz', text: 'La caja de bombones fue el regalo perfecto. Se veía hermosa y sabía aún mejor.', rating: 5 },
  { name: 'Sofía Pérez', text: 'Pedí las galletas con chips para una reunión y volaron. ¡Repetiré seguro!', rating: 4.5 },
]

const SectionTitle = ({ title, text }) => (
  <Box sx={{ textAlign: 'center', mb: 5 }}>
    <Typography variant="h4" component="h2" gutterBottom>
      {title}
    </Typography>
    <Typography color="text.secondary">{text}</Typography>
  </Box>
)

export const Landing = () => (
  <>
    <Box
      component="a"
      href="#contenido"
      sx={{
        position: 'absolute',
        left: 8,
        top: -48,
        zIndex: 2000,
        px: 2,
        py: 1,
        borderRadius: 1,
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        '&:focus': { top: 8 },
      }}
    >
      Saltar al contenido
    </Box>
    <Appbar />
    <main id="contenido">
      {/* Hero */}
      <Box
        component="section"
        sx={{
          py: { xs: 6, md: 10 },
          background: 'linear-gradient(180deg, #FFE3EC 0%, #FFF8F1 100%)',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 1.5,
                  py: 0.5,
                  mb: 2,
                  borderRadius: 999,
                  bgcolor: 'background.paper',
                  border: 1,
                  borderColor: 'divider',
                  color: 'primary.dark',
                }}
              >
                <StarIcon sx={{ fontSize: 18 }} />
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  4.9 · +500 clientes felices
                </Typography>
              </Box>
              <Typography variant="h2" component="h1" sx={{ fontSize: { xs: '2.25rem', md: '3.5rem' }, mb: 2 }}>
                Dulces que alegran <Box component="span" sx={{ color: 'primary.main' }}>tu día</Box>
              </Typography>
              <Typography variant="h6" component="p" color="text.secondary" sx={{ fontWeight: 400, mb: 4, maxWidth: 520 }}>
                Chocolates, galletas y postres artesanales. Pide en línea y recíbelos frescos en la puerta de tu casa.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button href="#productos" variant="contained" size="large">
                  Ver productos
                </Button>
                <Button component={RouterLink} to="/register" variant="outlined" size="large">
                  Crear cuenta
                </Button>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }} aria-hidden="true">
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, maxWidth: 420, mx: 'auto' }}>
                {heroTiles.map(({ Icon, tone }, index) => (
                  <Box
                    key={tone}
                    sx={{
                      bgcolor: candyTones[tone].bg,
                      color: candyTones[tone].fg,
                      aspectRatio: '1',
                      borderRadius: index % 2 === 0 ? '40% 60% 55% 45%' : '55% 45% 40% 60%',
                      display: 'grid',
                      placeItems: 'center',
                      boxShadow: '0 12px 24px rgba(194, 37, 92, 0.12)',
                      mt: index % 2 === 1 ? 4 : 0,
                      mb: index % 2 === 0 ? 4 : 0,
                    }}
                  >
                    <Icon sx={{ fontSize: 64 }} />
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Cifras */}
      <Box component="section" aria-label="Dulce Antojo en cifras" sx={{ py: 4, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {stats.map(({ value, label }) => (
              <Grid key={label} size={{ xs: 6, md: 3 }} sx={{ textAlign: 'center' }}>
                <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>
                  {value}
                </Typography>
                <Typography variant="body2">{label}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Categorías */}
      <Box component="section" id="categorias" sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <SectionTitle title="Nuestras categorías" text="Encuentra el antojo perfecto." />
          <Grid container spacing={3}>
            {categories.map(({ id, name, text, Icon, tone }) => (
              <Grid key={id} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: '100%', textAlign: 'center' }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box
                      sx={{
                        bgcolor: candyTones[tone].bg,
                        color: candyTones[tone].fg,
                        width: 64,
                        height: 64,
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        mx: 'auto',
                        mb: 2,
                      }}
                    >
                      <Icon fontSize="large" />
                    </Box>
                    <Typography variant="h6" component="h3">
                      {name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {text}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Productos */}
      <Box component="section" id="productos" sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <SectionTitle title="Los favoritos de la casa" text="Lo más pedido por nuestros clientes." />
          <Grid container spacing={3}>
            {products.map((product) => (
              <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Cómo funciona */}
      <Box component="section" id="como-funciona" sx={{ py: { xs: 6, md: 8 }, bgcolor: '#FFEFD5' }}>
        <Container maxWidth="lg">
          <SectionTitle title="Cómo funciona" text="Tu antojo en tres pasos sencillos." />
          <Grid container spacing={4}>
            {steps.map(({ title, text, Icon, tone }, index) => (
              <Grid key={title} size={{ xs: 12, md: 4 }} sx={{ textAlign: 'center' }}>
                <Box sx={{ position: 'relative', width: 72, height: 72, mx: 'auto', mb: 2 }}>
                  <Box
                    sx={{
                      bgcolor: candyTones[tone].bg,
                      color: candyTones[tone].fg,
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      border: 3,
                      borderColor: 'background.paper',
                    }}
                  >
                    <Icon fontSize="large" />
                  </Box>
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      top: -4,
                      right: -4,
                      width: 26,
                      height: 26,
                      borderRadius: '50%',
                      bgcolor: 'primary.main',
                      color: 'primary.contrastText',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 14,
                      fontWeight: 700,
                    }}
                  >
                    {index + 1}
                  </Box>
                </Box>
                <Typography variant="h6" component="h3" gutterBottom>
                  {title}
                </Typography>
                <Typography color="text.secondary">{text}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Por qué */}
      <Box component="section" id="nosotros" sx={{ py: { xs: 6, md: 8 }, bgcolor: 'background.paper' }}>
        <Container maxWidth="lg">
          <SectionTitle title="¿Por qué Dulce Antojo?" text="Cuidamos cada detalle, de la cocina a tu mesa." />
          <Grid container spacing={4}>
            {features.map(({ title, text, Icon }) => (
              <Grid key={title} size={{ xs: 12, md: 4 }} sx={{ textAlign: 'center' }}>
                <Icon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="h6" component="h3" gutterBottom>
                  {title}
                </Typography>
                <Typography color="text.secondary">{text}</Typography>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Testimonios */}
      <Box component="section" id="opiniones" sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <SectionTitle title="Lo que dicen nuestros clientes" text="Historias dulces de quienes ya nos probaron." />
          <Grid container spacing={3}>
            {testimonials.map(({ name, text, rating }) => (
              <Grid key={name} size={{ xs: 12, md: 4 }}>
                <Card sx={{ height: '100%' }}>
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2, height: '100%' }}>
                    <Rating value={rating} precision={0.5} readOnly aria-label={`${rating} de 5 estrellas`} />
                    <Typography sx={{ flexGrow: 1 }}>“{text}”</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Avatar sx={{ bgcolor: 'primary.main' }} aria-hidden="true">
                        {name[0]}
                      </Avatar>
                      <Typography sx={{ fontWeight: 500 }}>{name}</Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Llamado final */}
      <Box component="section" sx={{ py: { xs: 6, md: 8 } }}>
        <Container maxWidth="md">
          <Box
            sx={{
              textAlign: 'center',
              color: '#FFFFFF',
              p: { xs: 4, md: 6 },
              borderRadius: 4,
              background: 'linear-gradient(135deg, #C2255C 0%, #9C1A47 100%)',
            }}
          >
            <Typography variant="h4" component="h2" gutterBottom>
              Tu primer pedido tiene sorpresa
            </Typography>
            <Typography sx={{ mb: 3, opacity: 0.95 }}>Crea tu cuenta gratis y empieza a endulzar tus días.</Typography>
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              size="large"
              sx={{ bgcolor: '#FFFFFF', color: 'primary.dark', '&:hover': { bgcolor: '#FFE3EC' } }}
            >
              Registrarme
            </Button>
          </Box>
        </Container>
      </Box>
    </main>
    <Footer />
  </>
)
export default Landing
