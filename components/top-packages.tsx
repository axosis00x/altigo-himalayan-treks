import Link from "next/link";

import PackageCard from "@/components/package-card";
import Scroller from "@/components/scroller";
import { Button } from "@/components/ui/button";
import { localePath, type Locale } from "@/lib/locale";
import type { TrekPackage } from "@/lib/packages";

const discountById: Record<string, number> = {
  "annapurna-circuit": 8,
  "annapurna-semi-circuit": 9,
  "everest-base-camp": 10,
  "everest-gokyo-cho-la": 12,
  "poon-hill": 8,
  "langtang-valley": 7,
  "upper-mustang": 11,
  "lower-dolpo-trek": 9,
  "nar-phu-valley-jomsom": 10,
  "sacred-valley-ruby-valley": 8,
};

const COPY = {
  en: { previous: "Previous packages", next: "Next packages", save: "Save", view: "View package" },
  es: { previous: "Anterior", next: "Siguiente", save: "Ahorra", view: "Ver paquete" },
  zh: { previous: "上一组", next: "下一组", save: "立省", view: "查看产品" },
};

export default function TopPackages({
  packages,
  locale,
}: {
  packages: TrekPackage[];
  locale: Locale;
}) {
  const copy = COPY[locale];

  return (
    <Scroller previousLabel={copy.previous} nextLabel={copy.next}>
      {packages.map((item) => (
        <PackageCard
          key={item.id}
          item={item}
          locale={locale}
          badge={`${copy.save} ${discountById[item.id] ?? 8}%`}
        >
          <Button asChild>
            <Link href={localePath(`/packages/${item.id}`, locale)}>{copy.view}</Link>
          </Button>
        </PackageCard>
      ))}
    </Scroller>
  );
}
