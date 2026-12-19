'use client';

import { useEffect, useState } from 'react';
import { Box, Card, Container, Typography } from '@mui/material';
import { ArrowForward, CelebrationOutlined } from '@mui/icons-material';
import { HOLIDAY_HOURS, STORES, Store, holidayDays, holidayHoursActive, stockholmDate } from '@/lib/site';
import { BRAND } from '@/theme';
import Reveal from './Reveal';

const HEADING_FONT = 'var(--font-poppins), Poppins, sans-serif';

/**
 * True while the holiday hours are current. Starts true so the prerendered
 * page shows them, then hides them after mount once the last date has passed.
 */
export function useHolidayHoursActive() {
    const [active, setActive] = useState(true);
    useEffect(() => setActive(holidayHoursActive()), []);
    return active;
}

/** Day-by-day list of one store's holiday hours, today highlighted. */
function HolidayDayList({ store }: { store: Store }) {
    const [today, setToday] = useState<string | null>(null);
    useEffect(() => setToday(stockholmDate()), []);

    return (
        <Box sx={{ borderRadius: 3, overflow: 'hidden', border: `1px solid ${BRAND.border}` }}>
            {holidayDays(store).map((day, index) => {
                const isToday = today === day.date;
                return (
                    <Box
                        key={day.date}
                        sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: 2,
                            px: 2,
                            py: 0.9,
                            backgroundColor: isToday ? BRAND.tealTint : index % 2 === 0 ? '#fff' : BRAND.sand,
                        }}
                    >
                        <Typography sx={{ fontSize: '0.92rem', fontWeight: isToday ? 700 : 500, color: BRAND.ink }}>
                            {day.label}
                            {day.note && (
                                <Typography component="span" sx={{ ml: 0.75, fontSize: '0.85rem', color: BRAND.coralDark, fontWeight: 600 }}>
                                    {day.note}
                                </Typography>
                            )}
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '0.92rem',
                                fontWeight: isToday ? 700 : 400,
                                color: day.hours ? BRAND.ink : BRAND.muted,
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {day.hours ?? 'Stängt'}
                        </Typography>
                    </Box>
                );
            })}
        </Box>
    );
}

/** Glassy announcement pill for the dark home hero, links down to the section. */
export function HolidayHoursBadge() {
    const active = useHolidayHoursActive();
    if (!active) return null;

    return (
        <Box
            component="a"
            href={`#${HOLIDAY_HOURS.anchor}`}
            sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                pl: 0.6,
                pr: 1.5,
                py: 0.6,
                mb: { xs: 2.5, md: 3 },
                borderRadius: 999,
                color: '#fff',
                textDecoration: 'none',
                fontSize: { xs: '0.85rem', md: '0.92rem' },
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(8px)',
                transition: 'background-color 0.2s ease',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.2)' },
                '&:hover .holiday-arrow': { transform: 'translateX(3px)' },
            }}
        >
            <Box
                component="span"
                sx={{
                    px: 1.25,
                    py: 0.3,
                    borderRadius: 999,
                    backgroundColor: BRAND.coral,
                    fontFamily: HEADING_FONT,
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                }}
            >
                God jul
            </Box>
            <span>
                Se våra <strong>julöppettider</strong>
            </span>
            <ArrowForward className="holiday-arrow" sx={{ fontSize: '1rem', transition: 'transform 0.2s ease' }} />
        </Box>
    );
}

/** Home-page section with both stores' holiday hours side by side. */
export function HolidayHoursSection() {
    const active = useHolidayHoursActive();
    if (!active) return null;

    return (
        <Box
            component="section"
            id={HOLIDAY_HOURS.anchor}
            aria-labelledby="holiday-hours-heading"
            sx={{ backgroundColor: BRAND.sand, pt: { xs: 5, md: 8 }, scrollMarginTop: { xs: 72, md: 88 } }}
        >
            <Container maxWidth="lg">
                <Reveal>
                    <Card sx={{ p: { xs: 3, sm: 4, md: 6 } }}>
                        <Typography variant="overline" sx={{ color: BRAND.coralDark, display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <CelebrationOutlined sx={{ fontSize: '1.1rem' }} />
                            God jul från Knallefisk
                        </Typography>
                        <Typography
                            id="holiday-hours-heading"
                            variant="h2"
                            component="h2"
                            sx={{ fontSize: { xs: '2rem', md: '2.6rem' }, mb: 1.5 }}
                        >
                            {HOLIDAY_HOURS.title}
                        </Typography>
                        <Typography sx={{ color: BRAND.muted, fontSize: { xs: '1rem', md: '1.05rem' }, mb: { xs: 3, md: 4 }, maxWidth: 620 }}>
                            Vi har extra öppet inför julen. Beställ gärna i förväg så står din fisk och dina
                            skaldjur packade och klara när du kommer.
                        </Typography>
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                                gap: { xs: 3, md: 5 },
                            }}
                        >
                            {STORES.map((store) => (
                                <Box key={store.id}>
                                    <Typography variant="h6" component="h3" sx={{ mb: 1.5 }}>
                                        {store.fullName}
                                    </Typography>
                                    <HolidayDayList store={store} />
                                </Box>
                            ))}
                        </Box>
                    </Card>
                </Reveal>
            </Container>
        </Box>
    );
}

/** Compact holiday-hours block to sit above a store's weekly table. */
export function HolidayHoursNotice({ store }: { store: Store }) {
    const active = useHolidayHoursActive();
    if (!active || !store.holidayHours) return null;

    return (
        <Box sx={{ mb: 2 }}>
            <Typography
                sx={{
                    mb: 1,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.75,
                    fontFamily: HEADING_FONT,
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    color: BRAND.coralDark,
                }}
            >
                <CelebrationOutlined sx={{ fontSize: '1.1rem' }} />
                {HOLIDAY_HOURS.title}
            </Typography>
            <HolidayDayList store={store} />
            <Typography sx={{ mt: 1.5, mb: -0.5, fontSize: '0.85rem', fontWeight: 600, color: BRAND.muted }}>
                Ordinarie öppettider
            </Typography>
        </Box>
    );
}
