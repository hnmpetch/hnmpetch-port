import { JsonEntry, JsonObject, JsonStr } from "../components/JsonFormat";



export default function HomePage() {


    return (
        <JsonObject>
            <JsonEntry name="Hello"><JsonStr>World!</JsonStr></JsonEntry>
            
            <JsonEntry name="m1">
                <JsonStr>Hello! I'm Petch.</JsonStr>
            </JsonEntry>
            <JsonEntry name="m2">
                <JsonStr>Full-Stack & Systems Developer</JsonStr>
            </JsonEntry>
            <JsonEntry name="m3">
                <JsonStr>Crafting web applications, AI for Trading RAG systems, and AIoT solutions.</JsonStr>
            </JsonEntry>
            <JsonEntry name="tip">
                <JsonStr>Do you know? You can click in pages array!</JsonStr>
            </JsonEntry>
        </JsonObject>
    )
}