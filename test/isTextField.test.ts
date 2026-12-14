import { describe, expect, it } from "vitest";
import isTextField from "../React/Utils/isTextField";

describe("isTextField", () => {
	it("accepts input and textarea elements", () => {
		expect(isTextField(document.createElement("input"))).toBe(true);
		expect(isTextField(document.createElement("textarea"))).toBe(true);
	});

	it("rejects other elements and null", () => {
		expect(isTextField(document.createElement("div"))).toBe(false);
		expect(isTextField(document.createElement("button"))).toBe(false);
		expect(isTextField(null)).toBe(false);
	});

	it("recognises fields from another window (popout), where instanceof fails", () => {
		const frame = document.createElement("iframe");
		document.body.appendChild(frame);
		const popout = frame.contentDocument;
		if (popout === null) throw new Error("iframe has no document");
		const input = popout.createElement("input");
		const textarea = popout.createElement("textarea");

		expect(input instanceof HTMLInputElement).toBe(false);
		expect(isTextField(input)).toBe(true);
		expect(isTextField(textarea)).toBe(true);
	});
});
