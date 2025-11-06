import React from 'react';
import { Box, Typography, IconButton, Stack } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PinterestIcon from '@mui/icons-material/Pinterest';
import '../ComponentCSS/Footer.css';

const Footer = () => {
    return (
        <Box className="footer-container">
            <Typography variant="body2" color="text.secondary">
                Copyright © 1999-2020 Progressive Marketing Network. All Rights Reserved.
            </Typography>

            <Stack direction="row" spacing={1} className="social-icons">
                <IconButton className="social-icon">
                    <FacebookIcon />
                </IconButton>
                <IconButton className="social-icon social-icon-instagram">
                    <InstagramIcon />
                </IconButton>
                <IconButton className="social-icon social-icon-linkedin">
                    <LinkedInIcon />
                </IconButton>
                <IconButton className="social-icon social-icon-pinterest">
                    <PinterestIcon />
                </IconButton>
            </Stack>
        </Box>
    );
};

export default Footer;
