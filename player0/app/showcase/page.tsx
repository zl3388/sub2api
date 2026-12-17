import { Game } from "../jump";
export const metadata = { title: "技术展示 · 暮色一跃" };
export default function Showcase() {
	return (
		<div className="wrap showcase">
			<a href="/">← 返回主页</a>
			<h1>技术展示</h1>
			<h2>
				暮色一跃 <span className="category">本站原创技术小样</span>
			</h2>
			<p>调节力度，让小猫跳到星星所在的平台。依次点亮三颗星就能通关。</p>
			<Game />
			<p>键盘操作时，用方向键调力度，按 Tab 移到跳跃按钮，再按空格或回车。</p>
			<div className="actions">
				<a href="/notes/jump/">读跳跃曲线手记 →</a>
				<a href="/notes/landing/">查看落地判定 →</a>
			</div>
		</div>
	);
}
