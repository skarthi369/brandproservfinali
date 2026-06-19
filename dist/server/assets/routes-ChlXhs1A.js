import { jsx } from "react/jsx-runtime";
//#region src/routes/index.tsx?tsr-split=component
function Index() {
	return /* @__PURE__ */ jsx("iframe", {
		src: "/brand.html",
		title: "BrandProServ",
		style: {
			position: "fixed",
			inset: 0,
			width: "100vw",
			height: "100dvh",
			border: 0,
			margin: 0,
			padding: 0,
			display: "block"
		}
	});
}
//#endregion
export { Index as component };
