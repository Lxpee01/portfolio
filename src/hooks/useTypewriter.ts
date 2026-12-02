import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../lib/motion";

export function useTypewriter(words: string[]) {
  const key = words.join("|");
  const [text, setText] = useState("");

  useEffect(() => {
    const list = key ? key.split("|") : [];
    if (list.length === 0) return;
    if (prefersReducedMotion()) {
      setText(list[0]);
      return;
    }

    let index = 0;
    let char = 0;
    let deleting = false;
    let timer = 0;

    const tick = () => {
      const word = list[index % list.length] ?? "";
      setText(word.slice(0, char));
      let delay = deleting ? 35 : 65;
      if (!deleting && char === word.length) {
        delay = 1400;
        deleting = true;
      } else if (deleting && char === 0) {
        deleting = false;
        index++;
        delay = 300;
      }
      char += deleting ? -1 : 1;
      timer = window.setTimeout(tick, delay);
    };

    char = 0;
    deleting = false;
    setText("");
    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, [key]);

  return text;
}
