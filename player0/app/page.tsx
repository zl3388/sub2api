import { Cat } from "./jump";
import { Pad } from "./pad";
import { showcaseUrl } from "./site";
import { Journal } from "./journal";

export default function Home() {
	return (
		<>
			<section className="hero" aria-label="个人主页">
				<div className="land">
					<Cat />
				</div>
				<div className="wrap opening">
					<div className="hello">HELLO, WORLD!</div>
					<h1>
						player0<span>.</span>
					</h1>
					<p>
						你好，我是 player0，喜欢玩游戏，也喜欢做游戏。
						<br />
						这里记录我的游戏开发实践与技术探索。
					</p>
					<div className="actions">
						<a className="primary" href={showcaseUrl}>
							<Pad />
							试玩技术小样
						</a>
						<a className="outline" href="#notes">
							阅读手记 <span aria-hidden="true">↓</span>
						</a>
					</div>
				</div>
			</section>
			<Journal />
			<section id="about" className="wrap about">
				<h2>关于我</h2>
				<p>
					我是
					player0，热爱游戏和软件开发。玩到一段舒服的跳跃时，我常常想知道，角色在空中多停一瞬，手感会有什么变化？
				</p>
				<p>
					我把这类问题做成可以操作的小实验，再写下实现思路和取舍。你可以先在
					<a href={showcaseUrl}>技术展示</a>里试玩《暮色一跃》，再回来读代码背后的故事。
				</p>
			</section>
		</>
	);
}
