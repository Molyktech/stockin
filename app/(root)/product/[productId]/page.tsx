import { Metadata } from "next";

type Props = {
    params: Promise<{productId:string}>;
}


export const generateMetadata = async({
    params,
}:Props): Promise<Metadata>  => {
    const id = (await params).productId;
    return {
        title: `Product ${id}`
    }
}

const page = async({params}: Props) => {
    const {productId} = await params;
  return (
    <div>Details for {productId}</div>
  )
}

export default page