import { EquivoxTimelineProseList } from '@/features/equivox/components/v1/feature-page/EquivoxTimelineProseList';
import { EquivoxTimelineProseParagraph } from '@/features/equivox/components/v1/feature-page/EquivoxTimelineProseParagraph';

type V1FeatureSectionMessages = {
  paragraphs?: string[];
  list?: string[];
  lists?: string[][];
};

function Paragraphs({ texts }: { texts: string[] }) {
  return texts.map((text, i) => (
    <EquivoxTimelineProseParagraph key={i}>{text}</EquivoxTimelineProseParagraph>
  ));
}

function ListItems({ items }: { items: string[] }) {
  return (
    <EquivoxTimelineProseList>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </EquivoxTimelineProseList>
  );
}

export function buildV1FeatureSectionContent(section: V1FeatureSectionMessages) {
  const paragraphs = section.paragraphs ?? [];
  const list = section.list;
  const lists = section.lists;

  if (lists) {
    return (
      <>
        <Paragraphs texts={[paragraphs[0]]} />
        <Paragraphs texts={[paragraphs[1]]} />
        <ListItems items={lists[0]} />
        <Paragraphs texts={[paragraphs[2]]} />
        <ListItems items={lists[1]} />
      </>
    );
  }

  if (list && paragraphs.length === 1) {
    return (
      <>
        <Paragraphs texts={paragraphs} />
        <ListItems items={list} />
      </>
    );
  }

  if (list && paragraphs.length === 2) {
    return (
      <>
        <Paragraphs texts={[paragraphs[0]]} />
        <ListItems items={list} />
        <Paragraphs texts={[paragraphs[1]]} />
      </>
    );
  }

  if (list && paragraphs.length === 4) {
    return (
      <>
        <Paragraphs texts={[paragraphs[0]]} />
        <Paragraphs texts={[paragraphs[1]]} />
        <ListItems items={list} />
        <Paragraphs texts={[paragraphs[2], paragraphs[3]]} />
      </>
    );
  }

  return <Paragraphs texts={paragraphs} />;
}
