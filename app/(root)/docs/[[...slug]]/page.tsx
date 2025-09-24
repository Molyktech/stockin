//import { notFound } from 'next/navigation';
import React from 'react'

type Props = {}

const Docs = async ({ params }: { params: Promise<{ slug: string[] }> }) => {
    const { slug } = await params;
//   if (!slug) {
//     notFound();
//   }
    if (slug && slug.length > 1) {
        return (
            <h1>Viewing Docs for 
                <span className="flex items-center gap-2">{slug.map((s) => <span key={s}>{s}</span>)}</span>
            </h1>
        )
    }
    else if (slug && slug.length === 1) {
        return (
            <h1>Viewing Docs for featuring <span>{slug[0]}</span></h1>
        )
    }
    return (
        <div>Docs</div>
    )
}

export default Docs