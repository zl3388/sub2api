import { notFound } from "next/navigation";
import { notes, showcaseUrl } from "../../site";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }));
async function readNote({ params }: Props) {
	const { slug } = await params;
	return notes.find((n) => n.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
	const note = await readNote(props);
	return { title: note.title, description: note.intro };
}
export default async function Article(props: Props) {
	const note = await readNote(props);
	return (
		<article className="wrap prose">
			<a href="/#notes">← 返回开发手记</a>
			<h1>{note.title}</h1>
			<p className="lead">{note.intro}</p>
			<div className={`cover ${note.slug}`} aria-hidden="true">
				<i />
			</div>
			{note.sections.map((section) => (
				<section key={section[0]}>
					<h2>{section[0]}</h2>
					<p>{section[1]}</p>
					{section.length === 3 && (
						<pre>
							<code>{section[2]}</code>
						</pre>
					)}
				</section>
			))}
			<div className="actions">
				<a href={showcaseUrl}>试玩《暮色一跃》 →</a>
				<a href="/#notes">所有手记</a>
			</div>
		</article>
	);
}
