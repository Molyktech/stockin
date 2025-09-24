import { IconInnerShadowTop } from "@tabler/icons-react"
import Link from "next/link"


const Logo = () => {
    return (
        <Link href="/" className="flex items-center gap-2">
            <IconInnerShadowTop className="!size-5 text-orange-400" />
            <span className="text-base font-semibold">Stockin.</span>
        </Link>
    )
}

export default Logo