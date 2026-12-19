'use client';

import { Box, Typography } from '@mui/material';
import { AdminPrice } from '@/lib/types';
import { BRAND } from '@/theme';

/**
 * The one price row used everywhere prices appear (startsida + prissida),
 * so the two can never drift apart visually.
 */
/**
 * Titles are typed by hand in the admin, some in ALL CAPS. Show those in
 * sentence case so the list reads consistently ("ARKÖ RÄKOR" -> "Arkö räkor").
 */
function displayTitle(title: string) {
    const trimmed = title.trim();
    const letters = trimmed.replace(/[^\p{L}]/gu, '');
    if (letters.length > 1 && letters === letters.toLocaleUpperCase('sv-SE')) {
        const lower = trimmed.toLocaleLowerCase('sv-SE');
        return lower.charAt(0).toLocaleUpperCase('sv-SE') + lower.slice(1);
    }
    return trimmed;
}

const THUMB = 64;

export default function PriceCard({ price }: { price: AdminPrice }) {
    const onSale = price.on_sale && price.sale_price;
    const unit = price.unit?.trim() || 'st';
    const title = displayTitle(price.title);

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                p: 1.5,
                backgroundColor: '#fff',
                border: `1px solid ${BRAND.border}`,
                borderRadius: 3,
            }}
        >
            {price.image ? (
                <Box
                    component="img"
                    src={price.image}
                    alt=""
                    loading="lazy"
                    sx={{
                        width: THUMB,
                        height: THUMB,
                        flexShrink: 0,
                        borderRadius: 2,
                        objectFit: 'cover',
                        display: 'block',
                    }}
                />
            ) : (
                // No photo uploaded: a quiet tile keeps the names lined up
                <Box
                    aria-hidden
                    sx={{
                        width: THUMB,
                        height: THUMB,
                        flexShrink: 0,
                        borderRadius: 2,
                        backgroundColor: BRAND.tealTint,
                    }}
                />
            )}

            <Typography
                component="h3"
                sx={{
                    flexGrow: 1,
                    minWidth: 0,
                    fontWeight: 600,
                    fontSize: '1rem',
                    lineHeight: 1.35,
                    color: BRAND.ink,
                }}
            >
                {title}
            </Typography>

            <Box sx={{ textAlign: 'right', flexShrink: 0 }}>
                <Typography
                    sx={{
                        fontFamily: 'var(--font-poppins), Poppins, sans-serif',
                        fontWeight: 700,
                        fontSize: '1.2rem',
                        lineHeight: 1.2,
                        color: onSale ? BRAND.coralDark : BRAND.tealDark,
                        whiteSpace: 'nowrap',
                    }}
                >
                    {onSale ? price.sale_price : price.price} kr
                    <Typography component="span" sx={{ fontSize: '0.85rem', fontWeight: 500, color: BRAND.muted }}>
                        /{unit}
                    </Typography>
                </Typography>
                {onSale && price.price?.trim() && (
                    <Typography
                        sx={{
                            textDecoration: 'line-through',
                            color: BRAND.muted,
                            fontSize: '0.82rem',
                            lineHeight: 1.3,
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {price.price.trim()} kr
                    </Typography>
                )}
            </Box>
        </Box>
    );
}
