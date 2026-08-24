import { notFound } from 'next/navigation';
import { CardKitPreview } from '@/card-kit/dev/CardKitPreview';
import { isCardKitDevEnabled } from '@/card-kit/dev/isCardKitDevEnabled';
import { getCardKitCard } from '@/card-kit/manifest';

type CardKitPreviewPageProps = {
  params: Promise<{ project: string; card: string }>;
};

export default async function CardKitPreviewPage({ params }: CardKitPreviewPageProps) {
  if (!isCardKitDevEnabled()) notFound();

  const { project, card } = await params;
  const entry = getCardKitCard(project, card);
  if (!entry) notFound();

  return <CardKitPreview card={entry} />;
}
