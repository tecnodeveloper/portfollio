import { ImageResponse } from "next/og";

import { MARK_DATA_URI } from "@/components/brand/mark-data-uri";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.position}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Generated at build time, so there is no static og.png to keep in sync.
 * A shared link is often the first impression, so it carries the same three
 * things the page opens with: the name, the claim, and the role.
 */
export default function OpenGraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					background: "#0e1116",
					padding: "80px",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: "20px",
						fontSize: 24,
						color: "#c9973f",
						letterSpacing: "0.2em",
						textTransform: "uppercase",
					}}
				>
					{/* eslint-disable-next-line @next/next/no-img-element */}
					<img src={MARK_DATA_URI} width={44} height={44} alt="" />
					{site.name}
				</div>

				<div
					style={{
						marginTop: 36,
						fontSize: 66,
						fontWeight: 600,
						color: "#e8edf2",
						letterSpacing: "-0.02em",
						lineHeight: 1.15,
						display: "flex",
						flexWrap: "wrap",
						maxWidth: 1000,
					}}
				>
					{site.hero.statementLead}&nbsp;
					<span style={{ color: "#c9973f" }}>{site.hero.statementAccent}</span>
					{site.hero.statementTail}
				</div>

				<div
					style={{
						marginTop: 44,
						height: 1,
						width: 240,
						background: "#5a4420",
					}}
				/>

				<div
					style={{
						marginTop: 28,
						fontSize: 30,
						color: "#919ba7",
					}}
				>
					{site.position}
				</div>

				<div style={{ marginTop: 44, fontSize: 24, color: "#6c7681" }}>
					{site.siteUrl.replace("https://", "")}
				</div>
			</div>
		),
		size,
	);
}
