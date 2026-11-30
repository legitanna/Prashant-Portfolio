import { Plate, plateCaption, type PlateKey } from '@/components/Diagrams';

const byCategory: Record<string, PlateKey> = {
  BI: 'report',
  'Power BI': 'report',
  'Power BI + SQL': 'sql',
  SQL: 'sql',
  'Excel Reporting': 'report',
  MIS: 'report',
  Inventory: 'stock',
  Systems: 'flow',
  'Google Sheets': 'report',
  'Google Workspace': 'flow',
  'Data Cleaning': 'report',
  'Trading MIS': 'stock',
  'Power Query': 'report',
};

export default function ArticleFigure({
  category,
  figure,
}: {
  category: string;
  figure?: string;
}) {
  const kind = (figure as PlateKey) || byCategory[category] || 'pipeline';

  return (
    <figure className="band border-y border-[#e4d9c4] py-9">
      <div className="wrap-narrow">
        <Plate kind={kind} className="h-auto w-full" />
        <figcaption className="mt-5 max-w-[70ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-[#8a8378]">
          {plateCaption(kind)}
        </figcaption>
      </div>
    </figure>
  );
}
