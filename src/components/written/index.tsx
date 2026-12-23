import alphabet from "@/components/ink/alphabet.json";
import { layInk, type Alphabet } from "@/components/ink/ink";
import WrittenIn from "./WrittenIn";
import "./written.css";

/** Server part: writes the words "Your company" at build time, so the finished answer is in the page without any script. */
export default function WrittenInSection() {
  return <WrittenIn first={layInk("Your company", alphabet as unknown as Alphabet)} />;
}
