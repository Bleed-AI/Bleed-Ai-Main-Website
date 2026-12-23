/** One line under the first button of a page: what pressing it gets you. */
export default function ButtonNote({ list }: { list?: boolean }) {
  return <p className="m-0 basis-full text-[15.5px] leading-[1.5] text-[#55555F]">{list ? "Outbound opens in small groups. Joining costs nothing, and we tell you when it's your turn." : "One finished piece, made for your company. No card."}</p>;
}
