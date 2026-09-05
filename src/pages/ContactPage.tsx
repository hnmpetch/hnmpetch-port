import { JsonAtrribute, JsonEntry, JsonObject, JsonStr } from "../components/JsonFormat";


export default function ContactPage() {
    return (
        <JsonObject>
            <JsonEntry name="email"><JsonStr>chaipat.phat2@gmail.com</JsonStr></JsonEntry>
            <JsonEntry name="line"><JsonAtrribute>https://line.me/ti/p/8dSVUEV5qO</JsonAtrribute></JsonEntry>
            <JsonEntry name="github"><JsonAtrribute>https://github.com/hnmpetch</JsonAtrribute></JsonEntry>
            <JsonEntry name="linktree"><JsonAtrribute>https://linktr.ee/hnmpetch</JsonAtrribute></JsonEntry>
            <JsonEntry name="website"><JsonAtrribute>https://www.hnmpetch.com</JsonAtrribute></JsonEntry>
            <JsonEntry name="linkIn"><JsonAtrribute>https://www.linkedin.com/in/hnmpetch/</JsonAtrribute></JsonEntry>
        </JsonObject>
    )
}