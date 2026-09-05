import { toast } from "react-toastify"
import { JsonArray, JsonEntry, JsonLink } from "./JsonFormat"


export default function NavBar() {


    return (
        <>
            <nav className="min-w-screen h-fit flex flex-row bg-[#303030] align-middle text-white gap-2 border-b border-white mb-2 text-sm">
                <p>Pretty-print</p>
                <input type="checkbox" checked onChange={() => {
                    toast.error("Sorry but this checkbox has no effect.", {
                        autoClose: 3000,
                        pauseOnFocusLoss: false,
                        theme: "colored"
                    })
                }} />
            </nav>
        </>
    )
}

export function NavJson() {
    return (
        <JsonEntry name="pages">
            <JsonArray>
                <JsonLink>/</JsonLink>
                <JsonLink>/profile</JsonLink>
                <JsonLink>/projects</JsonLink>
                <JsonLink>/skills</JsonLink>
                <JsonLink>/contact</JsonLink>
            </JsonArray>
        </JsonEntry>
    )
}