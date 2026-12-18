import React from "react";
import { createRoot } from "react-dom/client";
import { Chip, Select, TextArea, TextField } from "../../react";
import { Icon } from "../../icons";
import "../../css/tokens.css";
import "../../react/styles.css";
import "./preview.css";

function App() {
	const [theme, setTheme] = React.useState<"light" | "dark">("light");
	const [selected, setSelected] = React.useState(false);
	const [removed, setRemoved] = React.useState(false);
	const [selectValue, setSelectValue] = React.useState("");
	React.useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
	return <main className="preview-shell">
		<header className="preview-header"><div><p className="type-label-medium">DESIGN SYSTEM · REACT</p><h1 className="type-headline-large">Component preview</h1><p className="type-body-large">Check behavior, focus, and both color themes.</p></div><button className="preview-theme type-label-large" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>Switch to {theme === "light" ? "dark" : "light"} theme</button></header>
		<div className="preview-grid">
			<section className="preview-card"><h2 className="type-title-large">Select</h2><p className="type-body-medium">Try click, Enter, Space, arrow keys, and Escape.</p><Select label="Vehicle type" value={selectValue} options={[{ label: "City bus", value: "bus" }, { label: "Express coach", value: "coach" }, { label: "Accessible shuttle", value: "shuttle" }]} supporting-text="Choose the service for this trip." on-value-change={setSelectValue} name="vehicle-type" /><Select label="Invalid example" state="error" supporting-text="Choose a valid option to continue." options={[{ label: "Option one", value: "one" }, { label: "Option two", value: "two" }]} /><Select label="Disabled example" state="disabled" options={[{ label: "Unavailable", value: "no" }]} /></section>
			<section className="preview-card"><h2 className="type-title-large">Chips</h2><p className="type-body-medium">Tab between the chip and its independent remove button.</p><div className="preview-row"><Chip selected={selected} onClick={() => setSelected(!selected)} label="Accessible route" />{!removed ? <Chip label="Draft itinerary" icon-trailing={<Icon name="close" size="s" />} on-remove={() => setRemoved(true)} dismiss-label="Remove draft itinerary" /> : <span className="type-body-medium">Draft itinerary removed.</span>}</div></section>
			<section className="preview-card"><h2 className="type-title-large">Text fields</h2><TextField label="Route name" supporting-text="Visible helper text." /><TextField label="Route code" state="error" supporting-text="Enter a valid route code." /><TextArea label="Notes" rows={4} maxLength={120} counter supporting-text="Add trip details." defaultValue="Boarding at the central terminal." /></section>
		</div>
	</main>;
}

createRoot(document.getElementById("root")!).render(<App />);
