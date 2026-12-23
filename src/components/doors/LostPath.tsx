"use client";

import { useEffect, useState } from "react";

const HOST = "https://bleedaiacademy.com";
const LESSON = /opencv|tensorflow|mediapipe|dlib|python|cvfe|computer-vision|machine-learning|deep-learning|artificial-intelligence|detection|recogni|classif|landmark|contour|super-resolution|pose-|video-tutorial|course/i;

/** The link for people who came for an old tutorial. When the address looks like a lesson, it opens the same address on the Academy site. */
export default function LostPath() {
  const [path, setPath] = useState("");
  useEffect(() => {
    const p = window.location.pathname;
    if (LESSON.test(p) && /^\/[\w\-/]{3,160}$/.test(p) && !p.startsWith("//")) setPath(p);
  }, []);
  return <a href={path ? `${HOST}${path}` : `${HOST}/blogs/`} className="pp-link">{path ? "Open this tutorial on the Academy site" : "Go to the tutorials"}</a>;
}
