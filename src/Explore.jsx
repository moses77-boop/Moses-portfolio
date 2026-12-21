import { useEffect, useState } from "react";
import { project } from "./project.js";

export default function Explore() {
  const slides = project.filter((projects) => projects.image);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
}
