import { SliderGallery } from "@/components/SliderGallery";
import type { SecondDress } from "@/types/secondDress";

const TITLE = "Second Dress";
const YEAR = 2026;
const LINK_LABEL = "Ver catálogo completo";
const LINK_HREF = "/second-dress";

type SecondDressHomeProps = {
  secondDresses: SecondDress[];
};

export const SecondDressHome = ({ secondDresses }: SecondDressHomeProps) => {
  if (secondDresses.length === 0) {
    return null;
  }

  return (
    <SliderGallery
      title={TITLE}
      year={YEAR}
      textLink={LINK_LABEL}
      link={LINK_HREF}
      items={secondDresses}
    />
  );
};
