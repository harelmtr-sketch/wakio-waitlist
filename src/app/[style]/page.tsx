import { notFound } from "next/navigation";
import { StyleSwitcher } from "@/components/style-switcher";
import { WaitlistFlow } from "@/components/waitlist-flow";
import { parseStyle, STYLE_IDS } from "@/lib/styles";

export function generateStaticParams() {
  return STYLE_IDS.map((style) => ({ style }));
}

export default async function StylePage({
  params,
}: {
  params: Promise<{ style: string }>;
}) {
  const { style: raw } = await params;
  if (!STYLE_IDS.includes(raw as (typeof STYLE_IDS)[number])) notFound();
  const style = parseStyle(raw);

  return (
    <>
      <StyleSwitcher current={style} />
      <WaitlistFlow style={style} />
    </>
  );
}
