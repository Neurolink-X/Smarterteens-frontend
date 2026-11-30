import {normalizeEvidence} from "./future-research-studio.mjs";
export function cloudExperimentInput(value){if(!Array.isArray(value)||value.length>8)throw RangeError("Invalid experiment records");const normalized=normalizeEvidence(value);if(normalized.length!==value.length)throw RangeError("Invalid or duplicate experiment");return normalized;}
