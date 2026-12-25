import { OrnamentDivider } from '@/components/Ornaments';

export default function SectionHeading({
  kicker,
  title,
  sub,
  onDark = false,
  id,
}: {
  kicker: string;
  title: string;
  sub?: string;
  onDark?: boolean;
  id?: string;
}) {
  return (
    <div className={`section-heading${onDark ? ' section-heading--dark' : ''}`}>
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      <OrnamentDivider className="section-divider" />
      {sub ? <p className="section-sub">{sub}</p> : null}
    </div>
  );
}
