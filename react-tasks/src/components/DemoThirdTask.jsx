import { useHover } from "../customHooks/useHover";


export function DemoThirdTask() {
    const { hovered, ref } = useHover();

    return (
        <div ref={ref}>
            {hovered ? "На меня навели мышку" : "Наведи мышкой на меня"}
        </div>
    );
}
