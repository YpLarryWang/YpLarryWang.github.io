/**
 * Blog index tag filter. Default is chronological.
 * Clicking #tags in the picker (or a post) filters the list (OR, toggle).
 * Hash: #tag-slug or #tag-a+b
 */
(() => {
	function init() {
		const picker = document.querySelector(".blog-tag-picker");
		if (!picker) return;

		const chips = document.querySelectorAll(".blog-show-all, .blog-tag-filter");
		const showAll = picker.querySelector(".blog-show-all");
		const available = new Set(
			[...picker.querySelectorAll("[data-tag]")].map((chip) => chip.dataset.tag),
		);
		const years = [...document.querySelectorAll(".blog-year")];
		const entries = [...document.querySelectorAll(".blog-entry")];

		function parseHash() {
			const raw = (location.hash || "").replace(/^#/, "");
			if (raw.startsWith("tag-")) {
				const body = raw.slice(4);
				return body.split("+").filter((slug) => available.has(slug));
			}
			return [];
		}

		function writeHash(slugs) {
			const hash = slugs.length ? "#tag-" + slugs.join("+") : "";
			if ((location.hash || "") !== hash) {
				history.replaceState(null, "", hash ? hash : location.pathname + location.search);
			}
		}

		function apply(slugs) {
			const all = slugs.length === 0;
			chips.forEach((chip) => {
				const active = chip === showAll ? all : slugs.includes(chip.dataset.tag);
				chip.setAttribute("aria-pressed", String(active));
			});
			years.forEach((el) => {
				el.hidden = !all;
			});
			entries.forEach((entry) => {
				const tags = (entry.dataset.tags || "").split(/\s+/).filter(Boolean);
				const match = slugs.some((slug) => tags.includes(slug));
				entry.hidden = !all && !match;
				entry.classList.toggle("is-selected", match);
			});
			writeHash(slugs);
		}

		chips.forEach((chip) => {
			// Keep link destinations for sharing, but expose the in-page toggle state.
			chip.setAttribute("role", "button");
			chip.addEventListener("keydown", (event) => {
				if (event.key !== " ") return;
				event.preventDefault();
				if (!event.repeat) chip.click();
			});
			chip.addEventListener("click", (event) => {
				if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
				event.preventDefault();
				if (chip === showAll) return apply([]);
				const slug = chip.dataset.tag;
				let slugs = parseHash();
				if (slugs.includes(slug)) {
					slugs = slugs.filter((s) => s !== slug);
				} else {
					slugs = [...slugs, slug];
				}
				apply(slugs);
			});
		});

		window.addEventListener("hashchange", () => apply(parseHash()));
		apply(parseHash());
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", init);
	} else {
		init();
	}
})();
