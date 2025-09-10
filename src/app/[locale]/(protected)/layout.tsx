import {getServerSession} from "next-auth";
import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {redirect} from "next/navigation";
import {headers} from "next/headers";


export default async  function ProtectedLayout({
    children,
                                    }: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await getServerSession(authOptions);
    if (!session) {
        const headersList = await headers();
        const pathname = headersList.get("x-current-path") || "/";
        redirect(`/sign-in?redirect=${encodeURIComponent(pathname)}`);
    }

    return (
        <>
            {children}
        </>
    );
}
