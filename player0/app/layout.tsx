import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { Pad } from "./pad";
import { icpNumber, publicSecurityFiling, showcaseUrl } from "./site";
import "./style.css";

export const metadata: Metadata = {
	title: { default: "player0 · 游戏开发手记", template: "%s · player0" },
	description:
		"我是 player0，喜欢玩游戏，也喜欢做游戏。这里收录我的开发手记和可玩的网页技术小样。",
};

export default function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang="zh-CN">
			<body id="top">
				<a className="skip" href="#main">
					跳至正文
				</a>
				<header>
					<div className="wrap bar">
						<a className="logo" href="/">
							<Pad />
							player0
						</a>
						<nav aria-label="主导航">
							<a href="/">首页</a>
							<a href="/#notes">开发手记</a>
							<a href={showcaseUrl}>技术展示</a>
							<a href="/#about">关于我</a>
						</nav>
					</div>
				</header>
				<main id="main">{children}</main>
				<footer>
					<div className="wrap">
						<span>© player0 · 个人开发测试与技术分享，无商业用途。</span>
						<div className="filings">
							<a
								href="https://beian.miit.gov.cn/"
								target="_blank"
								rel="noopener noreferrer"
							>
								{icpNumber}
							</a>
							<a href={publicSecurityFiling.url} target="_blank" rel="noreferrer">
								<Image
									src="/public-security-filing-icon.png"
									width={18}
									height={20}
									alt=""
									unoptimized
								/>
								{publicSecurityFiling.label}
							</a>
						</div>
						<a href="#top">回到顶部 ↑</a>
					</div>
				</footer>
			</body>
		</html>
	);
}
