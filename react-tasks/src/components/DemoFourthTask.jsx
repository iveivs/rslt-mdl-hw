import { useViewportSize } from "../customHooks/useViewportSize";


export function DemoFourthTask() {
    const { height, width } = useViewportSize();

    return (
        <>
            Width: {width}, height: {height}
        </>
    );
}
