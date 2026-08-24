import { Link } from '@/i18n/navigation';
import { notFound } from 'next/navigation';
import { cardKitProjects } from '@/card-kit/manifest';
import { isCardKitDevEnabled } from '@/card-kit/dev/isCardKitDevEnabled';

export default function CardKitIndexPage() {
  if (!isCardKitDevEnabled()) notFound();

  return (
    <div className='min-h-screen bg-background px-6 py-10 text-foreground'>
      <div className='mx-auto max-w-3xl'>
        <p className='m-0 text-xs font-medium uppercase tracking-wide text-sky-400'>Development only</p>
        <h1 className='m-0 mt-2 text-3xl font-bold'>Card Kit</h1>
        <p className='mt-3 text-muted-foreground'>Preview portable 3D mock cards before wiring them into case-study pages.</p>

        <div className='mt-10 flex flex-col gap-8'>
          {cardKitProjects.map((project) => (
            <section key={project.id}>
              <h2 className='m-0 text-lg font-semibold'>{project.label}</h2>
              <p className='m-0 mt-1 text-sm text-muted-foreground'>
                theme: {project.theme} · {project.cards.filter((c) => c.kind === '3d').length} 3D ·{' '}
                {project.cards.filter((c) => c.kind === 'mini').length} mini
              </p>
              <ul className='mt-4 flex flex-col gap-2 p-0'>
                {project.cards.map((card) => (
                  <li key={card.id} className='list-none'>
                    <Link
                      className='inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-sky-400 transition hover:border-sky-500/40'
                      href={`/dev/card-kit/${project.id}/${card.id}`}>
                      <span>{card.label}</span>
                      <span className='rounded bg-muted px-1.5 py-0.5 text-xs text-muted-foreground'>{card.kind}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
