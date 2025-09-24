
import BreadCrumbs from "@/components/breadcrumbs";
const Layout = async ({ children }: { children: React.ReactNode }) => {
    return (
        <main className="min-h-screen ">

            <BreadCrumbs />
            <div className="container p-5">
                {children}
            </div>
        </main>
    )
}
export default Layout