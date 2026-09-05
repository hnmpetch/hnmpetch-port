import { JsonEntry, JsonObject, JsonStr, RainbowText } from "../components/JsonFormat";


export default function UserPage() {
    return (
        <JsonObject>
            <JsonEntry name="profile">
                <JsonObject>
                    <JsonEntry name="username"><RainbowText>Petch</RainbowText></JsonEntry>
                    <JsonEntry name="name"><RainbowText>Chaiyaphat Kheawchai</RainbowText></JsonEntry>
                    <JsonEntry name="age"><span className="text-white">null</span></JsonEntry>
                    <JsonEntry name="title"><JsonStr>2nd-year IT Vocational Certificate student</JsonStr></JsonEntry>
                    <JsonEntry name="location"><JsonStr>Phuket, Thailand</JsonStr></JsonEntry>
                    <JsonEntry name="bio"><JsonStr>I am deeply passionate about technology, software architecture, and programming. I am a daily Linux user with a strong interest in building efficient systems. started at 11 years old by creating datapacks for Minecraft, which sparked my love for logic and development. Since then, I have expanded my skills across various languages and frameworks.</JsonStr></JsonEntry>
                </JsonObject>
            </JsonEntry>
            <JsonEntry name="focus">
                <JsonObject>
                    <JsonStr>Backend Developement</JsonStr>
                    <JsonStr>Full Stack Development</JsonStr>
                    <JsonStr>AI Architect</JsonStr>
                </JsonObject>
            </JsonEntry>
        </JsonObject>
    )
}