export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  audio: string;
  duration: number; // seconds, used only as a fallback before Howler reports the real value
}

/**
 * The collection.
 *
 * Replace `audio` and `cover` with your own files under /public/assets/audio
 * and /public/assets/images. Paths here are already wired to that structure —
 * drop your files in and the player picks them up with no code changes.
 */
export const tracks: Track[] = [
  {
    id: "01",
    title: "Home Is Where I'm With You",
    artist: "Elina & Amir",
    album: "Love",
    cover: "/assets/images/love.jpg",
    audio: "/assets/audio/Morning Light on the Water (1).mp3",
    duration: 214,
  },
    {
    id: "02",
    title: "برا ت ",
    artist: "",
    album: "",
    cover: "/assets/images/amber-room.jpg",
    audio: "/assets/audio/برا ت.mp3",
    duration: 176,
  },
  {
    id: "03",
    title: "Shol Kon",
    artist: "Behzad Leito  Sijal  Sepehr Khalse",
    album: "",
    cover: "/assets/images/amber-room.jpg",
    audio: "/assets/audio/Shol Kon - Behzad Leito  Sijal  Sepehr Khalse (320).mp3",
    duration: 198,
  },
  {
    id: "04",
    title: "Eleli",
    artist: "Catchy beatz",
    album: "",
    cover: "/assets/images/amber-room.jpg",
    audio: "/assets/audio/Catchybeatz - 05 ELELI (320).mp3",
    duration: 231,
  },
  {
    id: "05",
    title: "5 panel",
    artist: "Mersad",
    album: "",
    cover: "/assets/images/amber-room.jpg",
    audio: "/assets/audio/Mersad - 5 Panel.mp3",
    duration: 249,
  },
    {
    id: "06",
    title: "Naagofteh",
    artist: "Kankash",
    album: "",
    cover: "/assets/images/amber-room.jpg",
    audio: "/assets/audio/Kankash - Naagofteha 05.mp3",
    duration: 249,
  },
];
