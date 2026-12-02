import { Navbar } from "@/components/layout/Navbar";
import { Opening } from "@/components/chapters/Opening";
import { Engineering } from "@/components/chapters/Engineering";
import { Journey } from "@/components/chapters/Journey";
import { Toolkit } from "@/components/chapters/Toolkit";
import { Closing } from "@/components/chapters/Closing";

export default function Home() {
	return (
		<>
			<Navbar />
			<main id="main">
				<Opening />
				<Engineering />
				<Journey />
				<Toolkit />
			</main>
			{/* Closing is the <footer> landmark, so it sits outside <main>. */}
			<Closing />
		</>
	);
}
