type IconName = "left" | "right" | "search" | "delete-sign" | "up-right-arrow" | "down" | "refresh" | "globe";

export function Icon({ name }: { name: IconName }) {
  return <span aria-hidden="true" className="icon" style={{ maskImage: `url(/icons/${name}.png)` }} />;
}
