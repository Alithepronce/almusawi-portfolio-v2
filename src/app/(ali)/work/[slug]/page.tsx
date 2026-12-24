import { meta } from '@/lib/meta';
import { projects } from '@/data/ali';
import { Case } from '@/components/ali/pages';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params, p = projects.find((x) => x.slug === slug)!;
  return meta(`/work/${slug}/`, `${p.name.ar} | أعمال علي موفق`, `${p.desc.ar}. ${p.answer.ar}`);
}

export default async function Page({ params }: Props) {
  return <Case slug={(await params).slug} />;
}
