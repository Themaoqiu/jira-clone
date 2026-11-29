import { cookies } from "next/headers";
import { AUTH_COOKIE } from "./constants";
import { Account, Client, Databases, Query } from "node-appwrite";
import { DATABASE_ID, MEMBERS_ID, WORKSPACES_ID } from "@/config";

export const getCurrent = async () => {
    try {
        const client = new Client()
            .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
            .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT!);

        const session = await cookies().get(AUTH_COOKIE);

        if (!session) return null;

        client.setSession(session.value);

        const account = new Account(client);
        const user = await account.get();

        return user;
    } catch {
        return null;
    }
}

export const getWorkspaces = async () => {
    try {
        const client = new Client()
            .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
            .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT!);

        const session = await cookies().get(AUTH_COOKIE);

        if (!session) return { documents: [], total: 0 };

        const account = new Account(client);
        const databases = new Databases(client);
        const user = await account.get();


        client.setSession(session.value);

        const members = await databases.listDocuments(
            DATABASE_ID,
            MEMBERS_ID,
            [Query.equal("userId", user.$id)]
        );

        if (members.total === 0) {
            return { documents: [], total: 0 }
        }

        const workspaceIds = members.documents.map((member) => member.workspaceId);

        const workspace = await databases.listDocuments(
            DATABASE_ID,
            WORKSPACES_ID,
            [
                Query.orderDesc("$createdAt"),
                Query.contains("$id", workspaceIds)
            ]
        );

        return workspace;
    } catch {
        return { documents: [], total: 0 };
    }
}