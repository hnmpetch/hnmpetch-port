import { JsonArray, JsonAtrribute, JsonEntry, JsonObject, JsonStr, RainbowText } from "../components/JsonFormat";




export default function ProjectPage(){
    return (
        <JsonObject>
            <JsonEntry name="projects">
                <JsonArray>
                    <JsonObject>
                        <JsonEntry name="name"><RainbowText>JongNa</RainbowText></JsonEntry>
                        <JsonEntry name="description"><JsonStr>Reserve room webapp.</JsonStr></JsonEntry>
                        <JsonEntry name="link"><JsonAtrribute>https://github.com/hnmpetch/jongna</JsonAtrribute></JsonEntry>
                        <JsonEntry name="tech_stack">
                            <JsonObject>
                                <JsonStr>Vite/React</JsonStr>
                                <JsonStr>Fastify</JsonStr>
                                <JsonStr>Prisma</JsonStr>
                                <JsonStr>Zod</JsonStr>
                                <JsonStr>Nginx</JsonStr>
                                <JsonStr>Docker</JsonStr>
                            </JsonObject>
                        </JsonEntry>
                    </JsonObject>
                    <JsonObject>
                        <JsonEntry name="name"><RainbowText>MimirRAG</RainbowText></JsonEntry>
                        <JsonEntry name="description"><JsonStr>AI tradding boty using tranformer and Vector database</JsonStr></JsonEntry>
                        <JsonEntry name="link"><span className="text-white">null</span></JsonEntry>
                        <JsonEntry name="tech_stack">
                            <JsonObject>
                                <JsonStr>Pytorch</JsonStr>
                                <JsonStr>Numpy</JsonStr>
                                <JsonStr>Pandas</JsonStr>
                                <JsonStr>Qdrant/HNSWlib</JsonStr>
                            </JsonObject>
                        </JsonEntry>
                    </JsonObject>
                </JsonArray>
            </JsonEntry>
            <JsonEntry name="more"><JsonAtrribute>https://github.com/hnmpetch</JsonAtrribute></JsonEntry>
        </JsonObject>
    )
}