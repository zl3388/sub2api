"use client";
import { useState } from "react";
import { notes } from "./site";

export function Journal() {
	const [filter, setFilter] = useState("全部");
	return (
		<section id="notes" className="wrap notes">
			<div className="heading">
				<h2>
					<svg
						width="28"
						height="28"
						aria-hidden="true"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					>
						<path d="M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3zM12 6v14" />
					</svg>
					开发手记
				</h2>
				<div className="tabs">
					{["全部", "游戏开发", "Web 技术"].map((f) => (
						<button
							key={f}
							type="button"
							aria-pressed={filter === f}
							onClick={() => setFilter(f)}
						>
							{f}
						</button>
					))}
				</div>
			</div>
			{notes
				.filter((n) => filter === "全部" || n.category === filter)
				.map((n) => (
					<a key={n.slug} href={`/notes/${n.slug}/`} className="entry">
						<span className={`cover ${n.slug}`} aria-hidden="true">
							<i />
						</span>
						<div>
							<span className="category">{n.category}</span>
							<h3>{n.title}</h3>
							<p>{n.intro}</p>
						</div>
						<span className="arrow" aria-hidden="true">
							↗
						</span>
					</a>
				))}
		</section>
	);
}
