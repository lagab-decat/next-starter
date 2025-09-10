"use client"
import React, {useEffect} from 'react';
import {signIn} from "next-auth/react";

const Page = () => {
    useEffect(() => {
        console.log(window.location.search);
        const callbackUrl = window.location.search
            ? new URLSearchParams(window.location.search).get("redirect") || "/"
            : "/";
        signIn("fedid", { callbackUrl });
    }, []);
    return <p>Redirection en cours...</p>;
};

export default Page;