import { artistProfile } from '../data/artist';
import { artistBiography } from '../data/artistBiography';
import { siteConfig } from '../config/siteConfig';
import type { LanguageCode } from '../types';

export function downloadBiographyText(language: LanguageCode) {
  const isFr = language === 'fr';
  const content = [
    '====================================================',
    `${siteConfig.artistName} — ${isFr ? 'BIOGRAPHIE OFFICIELLE' : 'OFFICIAL BIOGRAPHY'}`,
    '====================================================',
    '',
    `${isFr ? 'Genre' : 'Genre'}: ${artistProfile.genre[language]}`,
    `${isFr ? 'Origine' : 'Origin'}: ${artistProfile.city[language]}`,
    `${isFr ? 'Statut' : 'Status'}: ${artistProfile.status[language]}`,
    '',
    artistBiography.name,
    artistBiography.subtitle[language],
    '',
    isFr ? 'DERRIÈRE LE SON.' : 'BEHIND THE SOUND.',
    '',
    ...artistBiography.intro.flatMap((paragraph) => [paragraph[language], '']),
    ...artistBiography.sections.flatMap((section) => [section.title[language], '', ...section.paragraphs.flatMap((paragraph) => [paragraph[language], ''])]),
    '',
    `"${artistProfile.artisticStatement.line1[language]} ${artistProfile.artisticStatement.line2[language]}"`,
    '',
    artistBiography.closing[language],
    '',
    artistBiography.attribution[language],
    '',
    `Contact: ${siteConfig.contact.email}`,
    `Booking: ${siteConfig.contact.bookingEmail}`,
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `MOUUNIR-Biography-${language.toUpperCase()}.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadWordmarkSvg() {
  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 160" fill="none">
  <rect width="640" height="160" fill="#090909"/>
  <text x="48" y="108" fill="#F4F1EB" font-family="Arial Narrow, Impact, sans-serif" font-weight="800" font-size="96" letter-spacing="14">MOUUNIR</text>
  <rect x="48" y="126" width="544" height="4" fill="#C92335"/>
</svg>`;
  const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'MOUUNIR-Wordmark-Official.svg';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
