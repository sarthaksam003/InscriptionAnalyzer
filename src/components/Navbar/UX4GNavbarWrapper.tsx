import { useEffect, useRef } from "react";
import UX4GNavbarContent from "./UX4GNavbarContent"; // same JSX as before
import "@/assets/css/ux4g.css";

export default function UX4GNavbarShadow() {
    const hostRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const host = hostRef.current;
        if (!host || host.shadowRoot) return;
        const shadow = host.attachShadow({ mode: "open" });

        const mount = document.createElement("div");
        shadow.appendChild(mount);

        // inject stylesheet only inside shadow root
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "/src/assets/css/ux4g.css";
        shadow.appendChild(link);

        // mount the navbar React subtree inside the shadow root
        import("react-dom").then(({ createRoot }) => {
            createRoot(mount).render(<UX4GNavbarContent />);
        });
    }, []);

    return <div ref={hostRef} />;
}
