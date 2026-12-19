'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Box,
    Container,
    Typography,
    Button,
    Card,
    CardContent,
    Skeleton,
} from '@mui/material';
import {
    ShoppingBasketOutlined,
    AccessTime,
    LocationOnOutlined,
    PhoneOutlined,
    ArrowForward,
} from '@mui/icons-material';
import { AdminPrice } from '../lib/types';
import { STORES, FOUNDED_YEAR } from '../lib/site';
import { BRAND } from '@/theme';
import PriceCard from './PriceCard';
import SectionHeading from './SectionHeading';
import StoreHeader from './StoreHeader';
import BackgroundVideo from './BackgroundVideo';
import Reveal from './Reveal';
import Faq from './Faq';
import { HolidayHoursBadge, HolidayHoursSection } from './HolidayHours';

const WHITE = '#ffffff';

const IDEAS = [
    {
        src: '/img/foto/skaldjur.webp',
        alt: 'Räkor, havskräftor, krabba, ostron och musslor på krossad is',
        title: 'Skaldjursplatå till festen',
        text: 'Räkor, krabba, havskräftor och musslor – berätta hur många ni blir så sätter vi ihop den.',
    },
    {
        src: '/img/foto/rakor.webp',
        alt: 'Nykokta räkor med skal på krossad is',
        title: 'Räkor till räkmackan',
        text: 'Nykokta räkor, med skal eller handskalade. Enkelt, och alltid lika gott.',
    },
    {
        src: '/img/foto/havskraftor.webp',
        alt: 'Färska havskräftor i rader på krossad is',
        title: 'Havskräftor',
        text: 'Västkustens finaste skaldjur – perfekta att grilla, koka eller servera kalla.',
    },
    {
        src: '/img/foto/lax.webp',
        alt: 'Laxsida och laxfiléer på krossad is',
        title: 'Lax till gravning',
        text: 'Fin laxfilé som blir hemmagjord gravad lax med hovmästarsås.',
    },
];

const HOME_FAQ = [
    {
        q: 'Var köper Knallefisk sin fisk?',
        a: 'Vi köper in fisk och skaldjur direkt på Göteborgs fiskauktion och kör dem själva till våra butiker i Borås och Skene, så att allt är så färskt som möjligt.',
    },
    {
        q: 'Vilka öppettider har fiskbutiken i Borås?',
        a: 'Knallefisk Borås på Ålgårdsvägen 3 har öppet tisdag–torsdag 10–18, fredag 10–19 och lördag 10–15. Söndag och måndag är stängt.',
    },
    {
        q: 'Vilka öppettider har fiskbutiken i Skene?',
        a: 'Knallefisk Skene på Håvengatan 3a har öppet torsdag 10–18, fredag 10–19 och lördag 10–15.',
    },
    {
        q: 'Kan jag beställa fisk och skaldjur i förväg?',
        a: 'Ja, beställ online eller ring butiken. Vi packar beställningen färsk till din hämtningsdag och du betalar när du hämtar.',
    },
    {
        q: 'Säljer ni skaldjur till fest och högtider?',
        a: 'Ja – räkor, krabba, hummer, havskräftor och musslor. Inför midsommar, kräftskiva och nyår rekommenderar vi att beställa i god tid.',
    },
];

const GALLERY = [
    { src: '/img/bild1.webp', alt: 'Färska laxsidor i fiskdisken' },
    { src: '/img/bild7.webp', alt: 'Räkmacka med handskalade räkor' },
    { src: '/img/bild8.webp', alt: 'Laxmacka med färsk lax' },
    { src: '/img/bild4.jpg', alt: 'Färsk fisk och laxfiléer i disken' },
    { src: '/img/bild5.webp', alt: 'Fisktallrik med dagens fångst' },
    { src: '/img/bild6.webp', alt: 'Hel färsk fisk på is' },
    { src: '/img/bild2.webp', alt: 'Räktallrik med färska räkor' },
    { src: '/img/bild3.webp', alt: 'Nykokt svensk krabba' },
];

const Home = () => {
    const [featuredPrices, setFeaturedPrices] = useState<AdminPrice[]>([]);
    const [pricesLoading, setPricesLoading] = useState(true);

    useEffect(() => {
        const loadPrices = async () => {
            try {
                const response = await fetch('/api/admin/prices');
                if (response.ok) {
                    const adminPrices: AdminPrice[] = await response.json();
                    setFeaturedPrices(
                        adminPrices.filter((price) => price.is_visible !== false).slice(0, 6)
                    );
                }
            } catch (error) {
                console.error('Error loading prices from API:', error);
            } finally {
                setPricesLoading(false);
            }
        };

        loadPrices();
    }, []);

    const showPricesSection = pricesLoading || featuredPrices.length > 0;

    return (
        <Box>
            {/* ============ Hero ============ */}
            <Box
                sx={{
                    position: 'relative',
                    // Fill the viewport below the header (capped), but let the
                    // section grow with its content on small screens.
                    minHeight: {
                        xs: 'min(calc(100svh - 72px), 860px)',
                        md: 'min(calc(100svh - 78px), 860px)',
                    },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    backgroundColor: BRAND.inkDeep,
                }}
            >
                <BackgroundVideo src="/video/havet.mp4" poster="/img/havet_poster.jpg" />

                {/* Gradient overlay for contrast */}
                <Box
                    sx={{
                        position: 'absolute',
                        inset: 0,
                        background:
                            'linear-gradient(180deg, rgba(13, 40, 48, 0.55) 0%, rgba(13, 40, 48, 0.45) 45%, rgba(13, 40, 48, 0.72) 100%)',
                    }}
                />

                <Container
                    maxWidth="md"
                    sx={{
                        position: 'relative',
                        textAlign: 'center',
                        color: WHITE,
                        pt: { xs: 5, md: 8 },
                        pb: { xs: 10, md: 8 },
                        animation: 'fade-up 0.8s ease both',
                    }}
                >
                    <Box sx={{ mb: { xs: 3, md: 4 } }}>
                        <Image
                            src="/img/logo.svg"
                            alt="Knallefisk – Färska fisken över hela disken"
                            width={300}
                            height={190}
                            priority
                            style={{
                                width: 'min(52vw, 250px)',
                                height: 'auto',
                                filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.35))',
                            }}
                        />
                    </Box>

                    <HolidayHoursBadge />

                    <Typography
                        component="h1"
                        sx={{
                            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                            fontWeight: 700,
                            fontSize: { xs: '2rem', sm: '2.6rem', md: '3.4rem' },
                            lineHeight: 1.12,
                            letterSpacing: '-0.015em',
                            mb: 2,
                            textShadow: '0 2px 24px rgba(0, 0, 0, 0.35)',
                        }}
                    >
                        Färska fisken{' '}
                        <br />
                        över hela disken
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: { xs: '1rem', md: '1.2rem' },
                            fontWeight: 400,
                            lineHeight: 1.6,
                            maxWidth: 620,
                            mx: 'auto',
                            mb: { xs: 3.5, md: 4.5 },
                            color: 'rgba(255, 255, 255, 0.9)',
                        }}
                    >
                        Familjeägd fiskhandel sedan {FOUNDED_YEAR}. Fisk och skaldjur från
                        Göteborgs fiskauktion – till våra butiker i Borås och Skene.
                    </Typography>

                    <Box
                        sx={{
                            display: 'flex',
                            gap: 2,
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                        }}
                    >
                        <Button
                            component={Link}
                            href="/bestall_online"
                            variant="contained"
                            size="large"
                            startIcon={<ShoppingBasketOutlined />}
                        >
                            Beställ online
                        </Button>
                        <Button
                            component={Link}
                            href="/priser"
                            variant="outlined"
                            size="large"
                            sx={{
                                color: WHITE,
                                borderColor: 'rgba(255, 255, 255, 0.75)',
                                borderWidth: 2,
                                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                                '&:hover': {
                                    borderColor: WHITE,
                                    borderWidth: 2,
                                    backgroundColor: 'rgba(255, 255, 255, 0.16)',
                                },
                            }}
                        >
                            Se dagens priser
                        </Button>
                    </Box>

                </Container>

            </Box>

            {/* ============ Extra öppettider (seasonal hours) ============ */}
            <HolidayHoursSection />

            {/* ============ Featured prices ============ */}
            {showPricesSection && (
                <>
                    <Box sx={{ backgroundColor: WHITE, py: { xs: 7, md: 10 } }}>
                        <Container maxWidth="lg">
                            <SectionHeading
                                title="Dagens priser"
                                subtitle="Ett urval ur disken just nu – priserna uppdateras löpande av oss i butiken."
                            />

                            <Box
                                sx={{
                                    display: 'grid',
                                    gridTemplateColumns: {
                                        xs: '1fr',
                                        md: 'repeat(2, 1fr)',
                                    },
                                    gap: 1.5,
                                    maxWidth: 900,
                                    mx: 'auto',
                                }}
                            >
                                {pricesLoading
                                    ? Array.from({ length: 6 }).map((_, i) => (
                                          <Skeleton key={i} variant="rounded" height={88} />
                                      ))
                                    : featuredPrices.map((price) => (
                                          <PriceCard key={price.id} price={price} />
                                      ))}
                            </Box>

                            <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 5 } }}>
                                <Button
                                    component={Link}
                                    href="/priser"
                                    variant="outlined"
                                    size="large"
                                    endIcon={<ArrowForward />}
                                >
                                    Se alla priser
                                </Button>
                            </Box>
                        </Container>
                    </Box>
                </>
            )}

            {/* ============ Ideas (photo cards) ============ */}
            <Box sx={{ backgroundColor: WHITE, py: { xs: 7, md: 10 } }}>
                <Container maxWidth="lg">
                    <SectionHeading
                        title="Perfekt till helgen"
                        subtitle="Några favoriter som våra kunder kommer tillbaka för – beställ i förväg så står det klart."
                    />
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
                            gap: { xs: 2.5, md: 3 },
                        }}
                    >
                        {IDEAS.map((idea, index) => (
                            <Reveal key={idea.title} delay={index * 0.12}>
                                <Box
                                    component={Link}
                                    href="/bestall_online"
                                    sx={{
                                        position: 'relative',
                                        display: 'block',
                                        height: { xs: 300, md: 380 },
                                        borderRadius: 4,
                                        overflow: 'hidden',
                                        color: WHITE,
                                        textDecoration: 'none',
                                        boxShadow: '0 12px 32px rgba(23, 49, 58, 0.14)',
                                        '& img': { transition: 'transform 0.6s ease' },
                                        '&:hover img': { transform: 'scale(1.05)' },
                                        '&:hover .idea-cta': { gap: 1.25 },
                                    }}
                                >
                                    <Image
                                        src={idea.src}
                                        alt={idea.alt}
                                        fill
                                        sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                        style={{ objectFit: 'cover' }}
                                    />
                                    <Box
                                        sx={{
                                            position: 'absolute',
                                            inset: 0,
                                            display: 'flex',
                                            flexDirection: 'column',
                                            justifyContent: 'flex-end',
                                            p: { xs: 2.5, md: 3 },
                                            background:
                                                'linear-gradient(180deg, rgba(13, 40, 48, 0) 40%, rgba(13, 40, 48, 0.88) 100%)',
                                        }}
                                    >
                                        <Typography
                                            component="h3"
                                            sx={{
                                                fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                                                fontWeight: 700,
                                                fontSize: { xs: '1.25rem', md: '1.4rem' },
                                                mb: 0.75,
                                            }}
                                        >
                                            {idea.title}
                                        </Typography>
                                        <Typography sx={{ fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.9)', mb: 1.5 }}>
                                            {idea.text}
                                        </Typography>
                                        <Box
                                            className="idea-cta"
                                            sx={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                gap: 0.75,
                                                fontWeight: 600,
                                                fontSize: '0.9rem',
                                                transition: 'gap 0.2s ease',
                                            }}
                                        >
                                            Beställ <ArrowForward sx={{ fontSize: '1rem' }} />
                                        </Box>
                                    </Box>
                                </Box>
                            </Reveal>
                        ))}
                    </Box>
                </Container>
            </Box>

            {/* ============ About ============ */}
            <Box
                sx={{
                    backgroundColor: BRAND.sand,
                    py: { xs: 7, md: 11 },
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Container maxWidth="lg">
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                            gap: { xs: 5, md: 8 },
                            alignItems: 'center',
                        }}
                    >
                        <Box sx={{ position: 'relative' }}>
                            <Box
                                component="img"
                                src="/img/store_front.webp"
                                alt="Knallefisks butik i Skene med skylten Färska fisken över hela disken"
                                sx={{
                                    position: 'relative',
                                    width: '100%',
                                    height: 'auto',
                                    borderRadius: 4,
                                    display: 'block',
                                }}
                            />
                        </Box>

                        <Box>
                            <Typography variant="h2" component="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' }, mb: 2.5 }}>
                                Familjeägt sedan {FOUNDED_YEAR}
                            </Typography>
                            <Typography sx={{ color: BRAND.muted, fontSize: { xs: '1rem', md: '1.05rem' }, mb: 2 }}>
                                Knallefisk är en familjeägd fiskhandel som i två decennier har
                                försett Sjuhärad med färsk fisk och skaldjur. Vi handplockar varje
                                leverans från Göteborgs fiskauktion och står själva bakom disken.
                            </Typography>
                            <Typography sx={{ color: BRAND.muted, fontSize: { xs: '1rem', md: '1.05rem' }, mb: 3.5 }}>
                                Från dagsfärsk havsfisk till handskalade räkor och nykokta skaldjur –
                                hos oss får du alltid kvalitet, kunskap och ett vänligt bemötande.
                            </Typography>

                            <Button component={Link} href="/om_oss" variant="outlined" endIcon={<ArrowForward />}>
                                Läs mer om oss
                            </Button>
                        </Box>
                    </Box>
                </Container>
            </Box>

            {/* ============ Stores ============ */}
            <Box sx={{ backgroundColor: WHITE, py: { xs: 7, md: 10 } }}>
                <Container maxWidth="lg">
                    <SectionHeading
                        title="Våra butiker"
                        subtitle="Två butiker i Sjuhärad – samma färska fisk och samma familj bakom disken."
                    />

                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
                            gap: 3,
                        }}
                    >
                        {STORES.map((store) => (
                            <Card key={store.id} sx={{ display: 'flex', flexDirection: 'column' }}>
                                <StoreHeader title={`Knallefisk ${store.name}`} />
                                <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5, flexGrow: 1 }}>
                                    <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                                        <LocationOnOutlined sx={{ color: BRAND.teal, fontSize: '1.2rem', mt: 0.3 }} />
                                        <Typography sx={{ color: BRAND.ink }}>
                                            {store.streetAddress}, {store.postalCode} {store.city}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                                        <AccessTime sx={{ color: BRAND.teal, fontSize: '1.2rem', mt: 0.3 }} />
                                        <Typography sx={{ color: BRAND.ink }}>{store.hoursSummary}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
                                        <PhoneOutlined sx={{ color: BRAND.teal, fontSize: '1.2rem', mt: 0.3 }} />
                                        <Typography
                                            component="a"
                                            href={`tel:${store.phoneE164}`}
                                            sx={{
                                                color: BRAND.ink,
                                                textDecoration: 'none',
                                                '&:hover': { color: BRAND.tealDark },
                                            }}
                                        >
                                            {store.phone}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ mt: 'auto', pt: 1.5, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                                        <Button
                                            component="a"
                                            href={store.directionsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            variant="contained"
                                            size="small"
                                            sx={{ px: 2.5 }}
                                        >
                                            Vägbeskrivning
                                        </Button>
                                        <Button
                                            component={Link}
                                            href="/hitta_butik"
                                            variant="text"
                                            size="small"
                                            endIcon={<ArrowForward />}
                                            sx={{ color: BRAND.tealDark }}
                                        >
                                            Öppettider & karta
                                        </Button>
                                    </Box>
                                </CardContent>
                            </Card>
                        ))}
                    </Box>
                </Container>
            </Box>

            {/* ============ Gallery ============ */}
            <Box sx={{ backgroundColor: BRAND.sand, py: { xs: 7, md: 10 } }}>
                <Container maxWidth="lg">
                    <SectionHeading
                        title="Färskt varje dag"
                        subtitle="Ett smakprov på det vi dukar upp i disken – följ gärna med bakom kulisserna."
                    />

                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: 'repeat(2, 1fr)',
                                md: 'repeat(4, 1fr)',
                            },
                            gridAutoFlow: 'dense',
                            gap: { xs: 1.5, md: 2 },
                        }}
                    >
                        {GALLERY.map((image, index) => {
                            const featured = index === 0;
                            const wide = index === GALLERY.length - 1;
                            return (
                                <Box
                                    key={image.src}
                                    sx={{
                                        position: 'relative',
                                        aspectRatio: featured || wide ? { xs: '2 / 1', md: featured ? '1' : 'auto' } : '1',
                                        gridColumn: featured || wide ? 'span 2' : 'span 1',
                                        gridRow: { xs: 'span 1', md: featured ? 'span 2' : 'span 1' },
                                        borderRadius: 3,
                                        overflow: 'hidden',
                                        boxShadow: '0 4px 16px rgba(23, 49, 58, 0.08)',
                                        '&:hover img': { transform: 'scale(1.06)' },
                                    }}
                                >
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        sizes={
                                            featured || wide
                                                ? '(max-width: 900px) 100vw, 50vw'
                                                : '(max-width: 900px) 50vw, 25vw'
                                        }
                                        style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
                                    />
                                </Box>
                            );
                        })}
                    </Box>
                </Container>
            </Box>

            {/* ============ FAQ ============ */}
            <Box sx={{ backgroundColor: WHITE, py: { xs: 7, md: 10 } }}>
                <Container maxWidth="md">
                    <SectionHeading
                        title="Vanliga frågor"
                        subtitle="Det här undrar våra kunder oftast – fråga oss gärna i butiken också."
                    />
                    <Faq items={HOME_FAQ} />
                </Container>
            </Box>

        </Box>
    );
};

export default Home;
