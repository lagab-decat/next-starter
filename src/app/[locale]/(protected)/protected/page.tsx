import React from 'react';
import {getServerSession} from "next-auth";
import {authOptions} from "@/app/api/auth/[...nextauth]/route";
import {externalAPI} from "@/lib/api";

const ProtectedPage = async () => {
    const session = await getServerSession(authOptions);

    externalAPI.setAuth(session?.user.accessToken);
    const result = await externalAPI.get(`https://rfidsuite2.decathlon.net/v2/user/${session?.user.id}/features/plain/`);
    console.log(result);

    return (
        <div>
            {session?.user?.name}
        </div>
    );
};

export default ProtectedPage;