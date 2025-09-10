import NextAuth, {NextAuthOptions} from "next-auth"


export const authOptions: NextAuthOptions = {
    secret: process.env.NEXT_AUTH_SECRET,
    providers: [
        {
            id: "fedid",
            name: "Fedid",
            type: "oauth",
            wellKnown: process.env.FED_URL,
            clientId: process.env.FED_CLIENT_ID,
            clientSecret:  process.env.FED_CLIENT_SECRET,
            authorization: {params: {scope: "openid email profile"}},
            idToken: true,
            checks: ["pkce", "state"],
            profile(profile){
                return {
                    id: profile.sub,
                    name: profile.displayName,
                    email: profile.mail,
                    image: profile?.picture
                }
            }
        }
    ],
    session: {
        strategy: 'jwt', // use JWT for session management

    },
    jwt: {
        maxAge: 60 * 60,
    },
    callbacks: {
        async signIn({user, account, profile, email, credentials}) {
            return true;
        },

        async jwt({token, account, user}) {
            if (account) {
                token.accessToken = account.access_token
            }
            return token;
        },
        async session({session, user, token}) {

            if (session.user) {
                session.user.id = token.sub;
                session.user.name = token.name;
                session.user.email = token.email;
                session.user.accessToken = token.accessToken as string;
            }
            return session
        }
    },
    pages: {
       signIn: '/sign-in',
    },
}
const handler = NextAuth(authOptions)
export {handler as GET, handler as POST}