'use client';

import { Box, Typography } from '@mui/material';
import { BRAND } from '@/theme';

interface SectionHeadingProps {
    title: string;
    subtitle?: string;
}

/** Centered section opener (h2 + optional subtitle). */
export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
    return (
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
            <Typography variant="h2" component="h2" sx={{ fontSize: { xs: '1.75rem', md: '2.25rem' } }}>
                {title}
            </Typography>
            {subtitle && (
                <Typography
                    sx={{
                        color: BRAND.muted,
                        mt: 1.5,
                        fontSize: { xs: '1rem', md: '1.05rem' },
                        maxWidth: 560,
                        mx: 'auto',
                    }}
                >
                    {subtitle}
                </Typography>
            )}
        </Box>
    );
}
