// Curated Japanese lexical relations; these are not Unicode character variants
// This variable will be consume by function addAltForms. See : kjwk-logic.js
// It will display in canvas as "異字 (different characters)" 
var altforms = {
	"陥": {
		"落": {
			"reason": "落ち入る (おちいる): other form of 陥る (to fall into)",
		}
	},
	"披": {
		"展": {
			"reason": "展く (ひらく): other form of 披く (to open; to unfold; to spread out)",
		}
	},
	"開": {
		"披": {
			"reason": "披く (ひらく, to open): similar to 開く (to open)",
		}
	},
	"少": {
		"寡": {
			"reason": "寡し (すこし): other form of 少し (a little)",
		}
	},
	"香": {
		"薫": {
			"reason": "薫り (かおり): other form of 香り (aroma, fragrance)",
		}
	},
	"歳": {
		"才": {
			"reason": "才: 書き換え for 歳 (years, age)",
		}
	},		
};

/*
 * Derived lookup helpers.
 * The curated `altforms` data above remains unchanged.
 * Reverse lookup is an index only; it does not assert that every relation
 * is perfectly symmetric in meaning or usage.
 */
(function (root) {
    var reverseIndex = Object.create(null);
    var relationCount = 0;

    Object.keys(altforms).forEach(function (character) {
        var related = altforms[character] || {};
        Object.keys(related).forEach(function (alternate) {
            var entry = related[alternate] || {};
            relationCount += 1;

            if (!reverseIndex[alternate]) {
                reverseIndex[alternate] = [];
            }
            reverseIndex[alternate].push({
                character: character,
                reason: entry.reason || ""
            });
        });
    });

    function getAltForms(character) {
        var result = {
            character: character,
            direct: [],
            reverse: []
        };

        var direct = altforms[character] || {};
        Object.keys(direct).forEach(function (alternate) {
            result.direct.push({
                character: alternate,
                reason: (direct[alternate] || {}).reason || ""
            });
        });

        (reverseIndex[character] || []).forEach(function (item) {
            result.reverse.push({
                character: item.character,
                reason: item.reason
            });
        });

        return result;
    }

    root.altforms_reverse_index = reverseIndex;
    root.getAltForms = getAltForms;
    root.altforms_stats = {
        sourceCharacterCount: Object.keys(altforms).length,
        relationCount: relationCount,
        reverseIndexedCharacterCount: Object.keys(reverseIndex).length
    };
})(typeof globalThis !== "undefined" ? globalThis : this);
