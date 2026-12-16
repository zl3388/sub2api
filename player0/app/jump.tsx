"use client";
import { useEffect, useRef, useState } from "react";

function useJump() {
	const [t, setTime] = useState(0);
	const frame = useRef(0);
	useEffect(() => () => cancelAnimationFrame(frame.current), []);
	function start(done: () => void) {
		if (frame.current) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			done();
			return;
		}
		setTime(0);
		const begin = performance.now();
		function tick(now: number) {
			const progress = Math.min(1, Math.max(0, (now - begin) / 680));
			setTime(progress);
			frame.current = progress < 1 ? requestAnimationFrame(tick) : 0;
			if (progress === 1) done();
		}
		frame.current = requestAnimationFrame(tick);
	}
	return { start, t, height: 4 * t * (1 - t) };
}

export function Cat() {
	const { height, start } = useJump();
	const [happy, setHappy] = useState(false);
	return (
		<button
			type="button"
			className="cat"
			aria-label="P0 让小猫跳跃"
			title="点击跳跃"
			style={{ bottom: `${23 + height * 20}%` }}
			onClick={() => {
				setHappy(false);
				start(() => setHappy(true));
			}}
		>
			<span aria-hidden="true">{happy ? "♥" : "P0"}</span>
		</button>
	);
}

const targets = [51, 69, 39];
export function Game() {
	const [power, setPower] = useState(3);
	const [level, setLevel] = useState(0);
	const [message, say] = useState("准备好了吗？");
	const [flying, setFlying] = useState(false);
	const [landed, setLanded] = useState(false);
	const { t, height, start } = useJump();
	const target = targets[level];
	const won = landed && level === targets.length - 1;
	function reset(next: number) {
		setLevel(next);
		setLanded(false);
		setPower(3);
		say(next === 0 ? "准备好了吗？" : "下一颗星在等你。");
	}
	function act() {
		if (flying) return;
		if (landed) return reset(won ? 0 : level + 1);
		setFlying(true);
		say("跳跃中…");
		start(() => {
			const gap = 15 + 6 * power - target;
			const success = Math.abs(gap) <= 7;
			setFlying(false);
			setLanded(success);
			say(
				success
					? level === targets.length - 1
						? "通关！三颗星都点亮了。"
						: "站稳了！点亮一颗星。"
					: gap < 0
						? "差一点，再加些力。"
						: "跳远了，试试减小力度。",
			);
		});
	}
	return (
		<div className="game">
			<div
				className="stage"
				role="img"
				aria-label={`小猫从 15% 处出发，目标平台中心在 ${target}%，每档力度前进 6%。`}
			>
				<strong>
					★ {level + Number(landed)} / {targets.length}
				</strong>
				<div className="platform" style={{ left: "15%" }} />
				<div className="platform" style={{ left: `${target}%` }}>
					{!landed && <b>★</b>}
				</div>
				<div
					className="cat"
					style={{
						left: `${15 + power * 6 * (flying ? t : Number(landed))}%`,
						bottom: `${24 + height * 43}%`,
					}}
				/>
			</div>
			<div className="controls">
				<label>
					力度 {power}
					<input
						type="range"
						min="1"
						max="10"
						value={power}
						disabled={flying || landed}
						onChange={(e) => setPower(Number(e.target.value))}
					/>
				</label>
				<button
					type="button"
					className="primary"
					aria-disabled={flying}
					onClick={act}
				>
					{won ? "再玩一次" : landed ? "下一关" : "跳跃"}
				</button>
				<button
					type="button"
					aria-disabled={flying}
					onClick={() => {
						if (!flying) reset(0);
					}}
				>
					重置
				</button>
			</div>
			<div role="status">{message}</div>
		</div>
	);
}
