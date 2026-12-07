export type MusicPlatform = 'spotify' | 'appleMusic' | 'youtube' | 'anghami' | 'deezer';

export interface ArchiveProject {
  id: string;
  title: string;
  image: string;
  category: string;
  duration: string;
  audioUrl: string | null;
  links: Record<MusicPlatform, string | null>;
}

/**
 * Edit the 13 project objects below directly.
 * - Keep each id unique.
 * - Upload covers to public/assets/, then use '/assets/your-cover.jpg'.
 * - Set category to SINGLE, EP, ALBUM, or your own label.
 * - Set duration to the track's actual running time, e.g. '3:24'.
 * - Upload audio to public/audio/, then set audioUrl to '/audio/your-track.mp3'.
 * - Paste each release's full https:// streaming URL into links.
 * - Leave unavailable audio and links as null (their controls stay disabled).
 * Starter titles and artwork below should be replaced with your official releases.
 */
export const soundArchiveProjects: ArchiveProject[] = [
  {
    id: 'project-01',
    title: 'FORSA',
    image: '/assets/p1.png',
    category: 'SINGLE',
    duration: '02:40',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/4mag2g98GcVC1cnWSSKhWd?si=c6db29da193f46de", appleMusic: "https://music.apple.com/us/song/forsa/6820064758", youtube: "https://youtu.be/J_tDjGZpP68", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1306116113%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1306116113%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1306116113%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1306116113%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1306116113%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1306116113%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1306116113%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCS9AkNCFIvByWBXfCI" },
  },
  {
    id: 'project-02',
    title: 'CHAPITRE 1',
    image: '/assets/p2.png',
    category: 'SINGLE',
    duration: '02:44',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/4tJhrbjoOvgOwmRI6DCdUU?si=d897c09e5adc4b19", appleMusic: "https://music.apple.com/us/song/chapitre-1/6812508423", youtube: "https://youtu.be/_lJeU311Cs8", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1301842551%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1301842551%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1301842551%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1301842551%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1301842551%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1301842551%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1301842551%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCSqciWwWxd9KjbiFNa" },
  },
  {
    id: 'project-03',
    title: 'La fête',
    image: '/assets/p3.png',
    category: 'SINGLE',
    duration: '02:58',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/6xyfqk0Nwig5wyzJPFpZPl?si=05940b24aeb64faf", appleMusic: "https://music.apple.com/us/song/la-f%C3%AAte/6805171639", youtube: "https://youtu.be/hGyAhYZ8_hY", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1297668321%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1297668321%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1297668321%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1297668321%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1297668321%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1297668321%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1297668321%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCSCh9jnPz7KSPduZjf" },
  },
  {
    id: 'project-04',
    title: 'PEPELI',
    image: '/assets/p4.png',
    category: 'EP',
    duration: '03:09',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/4w3eDk1Kw6ydwabhU5ucJx?si=33c028bbb3e5421d", appleMusic: "https://music.apple.com/us/song/pepeli/1893696895", youtube: "https://youtu.be/SKoeGs9f47E", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1271073455%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073455%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073455%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1271073455%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1271073455%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073455%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073455%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCSZDpJdk3uqpTt1ami" },
  },
  {
    id: 'project-05',
    title: 'ZEHRI',
    image: '/assets/p4.png',
    category: 'EP',
    duration: '02:22',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/0T60dZUKJGaVXq03Kq8tvX?si=4f720961f6b24f84", appleMusic: "https://music.apple.com/us/song/zehri/1893696896", youtube: "https://youtu.be/B7vBEqh-ccs", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1271073456%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073456%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073456%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1271073456%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1271073456%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073456%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073456%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCUjszhmNKytGKmsUYf" },
  },
  {
    id: 'project-06',
    title: 'TAYER',
    image: '/assets/p4.png',
    category: 'EP',
    duration: '03:43',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/7hVE8YXIGmusCz8v8f4QTl?si=b361fffaa3a64f17", appleMusic: "https://music.apple.com/us/song/tayer/1893696897", youtube: "https://youtu.be/SU-6BA4_7_Q", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1271073457%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073457%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073457%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1271073457%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1271073457%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073457%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073457%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCTfgWQKZ3Ci9R7M72F" },
  },
  {
    id: 'project-07',
    title: 'PAINLESS',
    image: '/assets/p4.png',
    category: 'EP',
    duration: '03:44',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/0ncAU17orvH2NIGJDJB19K?si=4c47724212244a87", appleMusic: "https://music.apple.com/us/song/painless/1893696898", youtube: "https://youtu.be/LX6f5SYvACM", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1271073458%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073458%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073458%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1271073458%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1271073458%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073458%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1271073458%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCTy08ephZwHAjyjss0" },
  },
  {
    id: 'project-08',
    title: 'BATAILLE V2',
    image: '/assets/p5.png',
    category: 'SINGLE',
    duration: '03:47',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/0SyeMghszmvjDdSu9DpJYl?si=d3ad8f65cfbd466c", appleMusic: "https://music.apple.com/us/song/bataille-v2/1832324692", youtube: "https://youtu.be/BloVazXxg80", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1225112762%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1225112762%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1225112762%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1225112762%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1225112762%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1225112762%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1225112762%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCVmo6GxyWS9llvq1WD" },
  },
  {
    id: 'project-09',
    title: 'BATAILLE',
    image: '/assets/p6.png',
    category: 'SINGLE',
    duration: '02:44',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/0GuaMtUK5Oqo0EmNQXxJcQ?si=b798c1167b5a4511", appleMusic: "https://music.apple.com/us/song/bataille/1818516647", youtube: "https://youtu.be/57OWRS12oEY", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1215641714%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215641714%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215641714%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1215641714%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1215641714%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215641714%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215641714%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCVFxdwHJwZM3JUa5SC" },
  },
  {
    id: 'project-10',
    title: 'A La VIE A LA MORT',
    image: '/assets/p7.png',
    category: 'SINGLE',
    duration: '02:46',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/54ZNPvxDj7xiDuCZ7R36nm?si=af9f09b97db34f49", appleMusic: "https://music.apple.com/us/song/a-la-vie-a-la-mort/1818016532", youtube: "https://youtu.be/YXfsUJs-v2Y", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1215335056%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215335056%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215335056%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1215335056%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1215335056%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215335056%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215335056%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCVXwYBTomvbokvAUAm" },
  },
  {
    id: 'project-11',
    title: 'LILI V1',
    image: '/assets/p8.png',
    category: 'SINGLE',
    duration: '03:02',
    audioUrl: null,
    links: { spotify: "https://open.spotify.com/track/7aCkDtYYtO8egVvfsKtrz5?si=b7982e7e922a4171", appleMusic: "https://music.apple.com/us/song/lili-v1/1818029800", youtube: "https://youtu.be/NpvXEQyYaCM", anghami: "https://anghami.app.link/?$deeplink_path=song%2F1215335102%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215335102%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215335102%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$ios_deeplink_path=song%2F1215335102%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$android_deeplink_path=song%2F1215335102%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$desktop_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215335102%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&$canonical_url=https%3A%2F%2Fplay.anghami.com%2Fsong%2F1215335102%3Famplitude_device_id%3D5db4b867-7e07-4a8a-8b65-6185220d15afR&~campaign_id=web", deezer: "https://link.deezer.com/s/35aCWcJHKG5OhIyG2ujwT" },
  }
];

// Resolves local public assets correctly when deployed under a subdirectory.
export function archiveAssetUrl(url: string): string {
  return url.startsWith('/') ? `${import.meta.env.BASE_URL}${url.slice(1)}` : url;
}

