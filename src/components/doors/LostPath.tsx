"use client";

import { useEffect, useState } from "react";

const HOST = "https://bleedaiacademy.com";
/** Old addresses that open on the Academy site under the same path. */
const MOVED = new Set([
  "contour-course",
  "courses",
  "computer-vision-crash-course-with-opencv-python",
  "computer-vision-cutting-edge-course",
  "computer-vision-with-python-by-bleed-ai",
  "what-is-computer-vision",
  "introduction-to-pose-detection-and-basic-pose-classification",
  "human-activity-recognition-using-tensorflow-cnn-lstm",
  "deep-learning-with-opencv-dnn-module-a-comprehensive-guide",
  "super-resolution-going-from-3x-to-8x-resolution-in-opencv",
  "facial-landmark-detection-with-mediapipe-creating-animated-snapchat-filters",
  "5-easy-effective-face-detection-algorithms-in-python",
  "training-a-custom-object-detector-with-tensorflow-and-using-it-with-opencv-dnn-module",
  "contour-detection-101-the-basics-pt1",
  "building-a-smart-intruder-detection-surveillance-system-with-opencv-and-your-phone",
]);

/** The link for people who came for an old tutorial: straight to the moved page when we know it, otherwise to the list. */
export default function LostPath() {
  const [slug, setSlug] = useState("");
  useEffect(() => {
    const s = window.location.pathname.replace(/^\/|\/$/g, "");
    if (MOVED.has(s)) setSlug(s);
  }, []);
  return <a href={slug ? `${HOST}/${slug}/` : `${HOST}/blogs/`} className="pp-link">{slug ? "Open this page on the Academy site" : "Go to the tutorials"}</a>;
}
