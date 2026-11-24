import Evening from "./Evening";
import { photoView } from "@/lib/site";

/**
 * The evening story's pictures and lines. The times are a storytelling device (the prompt asks for
 * moments with times); 8:32 is the time actually showing on the phone in that photo, and quiet hours
 * from 10 pm are from the Airbnb house rules.
 */
const MOMENTS = [
  ["6:30 pm", "evening-tv-ganga", "Back from the ghats. Feet up, the river on screen instead of in your ears."],
  ["7:10 pm", "evening-reading", "A candle, a book, the sofa to yourself."],
  ["7:45 pm", "evening-photo-book", "Flipping back through the day."],
  ["8:32 pm", "evening-phone", "Nowhere to be."],
  ["9:15 pm", "evening-tv-banaras", "A film about the city you walked all day."],
  ["9:50 pm", "evening-friends", "Everyone ends up on one bed anyway."],
  ["10:30 pm", "evening-bed-phone", "Lamp on. Quiet hours start at ten."],
];

export default function EveningSection() {
  const moments = MOMENTS.map(([time, id, line]) => ({ time, line, m: photoView(id) }));
  return <Evening moments={moments} />;
}
