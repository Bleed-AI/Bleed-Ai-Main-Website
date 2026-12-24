/** One line under the first button of a page: what pressing it gets you. */
export default function ButtonNote({ list, soon }: { list?: boolean; soon?: boolean }) {
  const text = list ? (soon ? "This one isn't open yet. Join the list and we write to you when it is." : "Outbound opens in small groups. Joining costs nothing, and we tell you when it's your turn.")
    : soon ? "This one isn't open yet. Your free build can be any service that is." : "One finished piece, made for your company. No\u00a0card.";
  return <p className="m-0 basis-full text-[15.5px] leading-[1.5] text-[#55555F]">{text}</p>;
}
