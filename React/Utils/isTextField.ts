/**
 * True when `el` is an `<input>` or `<textarea>`.
 *
 * Checks the tag name rather than `instanceof`: an element from a popout
 * window belongs to that window's realm, so `instanceof HTMLInputElement`
 * fails there on Obsidian versions before 1.16. Node.instanceOf() would work,
 * but it is deprecated since 1.16.
 */
const isTextField = (
	el: Element | null
): el is HTMLInputElement | HTMLTextAreaElement =>
	el?.tagName === "INPUT" || el?.tagName === "TEXTAREA";

export default isTextField;
