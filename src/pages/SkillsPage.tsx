import { JsonArray, JsonEntry, JsonObject, JsonStr } from "../components/JsonFormat";


export default function SkillsPage() {
    return (
        <JsonObject>
            <JsonEntry name="tech_skills">
                <JsonObject>
                    <JsonEntry name="languages">
                        <JsonArray>
                            <JsonStr>Python (Ml, Data science)</JsonStr>
                            <JsonStr>JavaScript/<span className="text-blue-400">TypeScript</span> (WebApplication)</JsonStr>
                            <JsonStr><span className="text-green-300">Mincraft Command</span></JsonStr>
                        </JsonArray>
                    </JsonEntry>
                    <JsonEntry name="backend_api">
                        <JsonArray>
                            <JsonStr><span className="text-pink-400">Bun</span></JsonStr>
                            <JsonStr>NodeJs</JsonStr>
                            <JsonStr>RESTful APIs</JsonStr>
                            <JsonStr><span className="text-sky-300">Fastify</span></JsonStr>
                            <JsonStr><span className="text-lime-400">Prisma</span></JsonStr>
                        </JsonArray>
                    </JsonEntry>
                    <JsonEntry name="frontend">
                        <JsonArray>
                            <JsonStr><span className="text-blue-400">React</span></JsonStr>
                            <JsonStr>VueJs</JsonStr>
                            <JsonStr>ViteJs</JsonStr>
                        </JsonArray>
                    </JsonEntry>
                    <JsonEntry name="devops_and_tools">
                        <JsonArray>
                            <JsonStr><span className="text-blue-400">Docker</span></JsonStr>
                            <JsonStr>Linux (Ubuntu)</JsonStr>
                            <JsonStr><span className="text-orange-400">Git</span></JsonStr>
                        </JsonArray>
                    </JsonEntry>
                    <JsonEntry name="security">
                        <JsonArray>
                            <JsonStr>Basic Penetration Testing & Vulnerability Analysis</JsonStr>
                        </JsonArray>
                    </JsonEntry>
                    <JsonEntry name="learning">
                        <JsonArray>
                            <JsonStr>Microservices & Multi-service integration</JsonStr>
                        </JsonArray>
                    </JsonEntry>
                </JsonObject>
            </JsonEntry>
        </JsonObject>
    )
}