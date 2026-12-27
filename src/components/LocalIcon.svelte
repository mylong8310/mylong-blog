<script lang="ts">
    export let icon: string;
    let className = "";
    export { className as class };
    const lines: Record<string, string> = {
        "material-symbols:search": "M17 10.5a6.5 6.5 0 1 0-13 0 6.5 6.5 0 1 0 13 0M15.3 15.3 21 21",
        "material-symbols:wb-sunny-outline-rounded": "M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2M12 21v2M1 12h2M21 12h2M4 4l1.5 1.5M18.5 18.5 20 20M4 20l1.5-1.5M18.5 5.5 20 4",
        "material-symbols:dark-mode-outline-rounded": "M21 14A9.15 9.15 0 0 1 10 3 9.1 9.1 0 1 0 21 14Z",
        "material-symbols:radio-button-partial-outline": "M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0",
        "fa6-solid:chevron-right": "m8 4 8 8-8 8",
        "fa6-solid:arrow-rotate-left": "M3 4v6h6M3 10a9 9 0 1 1 2 8",
    };
</script>
<svg aria-hidden="true" class={className} width="1em" height="1em" viewBox="0 0 24 24" fill="none">
    <path d={lines[icon]} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
    {#if icon === "material-symbols:radio-button-partial-outline"}<path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/>{/if}
</svg>
