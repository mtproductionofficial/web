/**
 * MT Production — Hero Video Configuration
 *
 * Centralized mapping for the three hero background videos.
 * Stored in /public/videos/ as root-relative URLs.
 * Managed directly via files/code (no upload UI or backend dependencies).
 */

export interface HeroVideoSource {
  id: string;
  src: string;
  title?: string;
}

export const HERO_VIDEOS: HeroVideoSource[] = [
  { id: "video1", src: "./videos/video1.mp4", title: "Hero Reel 01" },
  { id: "video2", src: "./videos/video2.mp4", title: "Hero Reel 02" },
  { id: "video3", src: "./videos/video3.mp4", title: "Hero Reel 03" },
];
