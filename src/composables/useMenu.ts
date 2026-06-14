import { ref } from "vue";

// Shared open/closed state of the slide-out menu so other components (e.g. Hero) can react to it.
export const menuOpen = ref(false);
