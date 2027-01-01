import { StyleSwitcher } from "@/components/style-switcher";
import { WaitlistFlow } from "@/components/waitlist-flow";
import { parseStyle } from "@/lib/styles";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ style?: string | string[] }>;
}) {
  const params = await searchParams;
  const style = parseStyle(params.style);

  return (
    <>
      <StyleSwitcher current={style} />
      <WaitlistFlow style={style} />
    </>
  );
}
